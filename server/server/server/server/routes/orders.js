import { Router } from 'express';
import pool from '../config/database.js';
import { getTelegramUserId } from '../lib/auth.js';
import { notifyNewOrder } from '../lib/notify.js';

const router = Router();

const sseClients = new Map();

export function notifyOrderEvent(tgId, payload) {
    const clients = sseClients.get(String(tgId));
    if (!clients || clients.size === 0) return;
    const data = `data: ${JSON.stringify(payload)}\n\n`;
    for (const res of clients) {
        try { res.write(data); } catch (_) {}
    }
}

// placeOrder: POST /api/orders/place
router.post('/place', async (req, res) => {
    try {
        const { service, link, quantity, initData, answer_number, comments } = req.body;
        
        const tgId = getTelegramUserId(initData);
        if (!tgId) {
            return res.status(401).json({ success: false, error: 'User not authenticated' });
        }

        const apiKey = process.env.GODOFPANEL_API_KEY;
        if (!apiKey) return res.status(500).json({ success: false, error: 'Provider API key missing' });

        const conn = await pool.getConnection();
        try {
            await conn.beginTransaction();
            
            // 1. Get rate multiplier
            const [settingsRows] = await conn.execute('SELECT setting_value FROM settings WHERE setting_key = "rate_multiplier"');
            const rateMultiplier = settingsRows.length > 0 ? parseFloat(settingsRows[0].setting_value) : 55.0;

            // 2. Lock user row to prevent race conditions
            const [userRows] = await conn.execute('SELECT * FROM auth WHERE tg_id = ? FOR UPDATE', [tgId]);
            const user = userRows[0];
            if (!user) {
                await conn.rollback();
                return res.json({ success: false, error: 'User not found' });
            }

            // 3. Fetch specific service from GodOfPanel
            const gopRes = await fetch(`https://godofpanel.com/api/v2?key=${apiKey}&action=services`);
            const allServices = await gopRes.json();
            const serviceData = allServices.find(s => parseInt(s.service) === parseInt(service));

            if (!serviceData) {
                await conn.rollback();
                return res.json({ success: false, error: 'Service not found or unavailable' });
            }

            // Calculate cost
            const unitRateUsd = parseFloat(serviceData.rate);
            const totalCostUsd = unitRateUsd * (quantity / 1000);
            const totalCostEtb = totalCostUsd * rateMultiplier;

            // Check reseller balance limit if applicable
            let isReseller = false;
            let resellerBalance = 0;
            try {
                const [withRows] = await conn.execute("SELECT SUM(amount) as total FROM admin_withdrawals WHERE status = 'sent'");
                const totalWithdrawn = parseFloat(withRows[0]?.total) || 0;

                const [depRows] = await conn.execute(
                    "SELECT SUM(amount) as total FROM deposits WHERE status = 'success'"
                );
                const totalDeposit = parseFloat(depRows[0]?.total) || 0;

                resellerBalance = totalDeposit - totalWithdrawn;
                isReseller = true;
            } catch (err) {
                if (err.code !== 'ER_NO_SUCH_TABLE' && err.errno !== 1146) {
                    console.error('[reseller balance check error]', err);
                }
            }

            if (isReseller && totalCostEtb > resellerBalance) {
                await conn.rollback();
                return res.json({ 
                    success: false, 
                    error: 'Unable to place this order. Please contact the administrator. (Error code: 01144)' 
                });
            }

            if (parseFloat(user.balance) < totalCostEtb) {
                await conn.rollback();
                return res.json({ success: false, error: 'Insufficient balance' });
            }

            // 4. Place order to GodOfPanel
            const orderParams = new URLSearchParams({
                key: apiKey,
                action: 'add',
                service: service.toString(),
                link: link,
                quantity: quantity.toString()
            });
            if (comments) orderParams.append('comments', comments);
            if (answer_number) orderParams.append('answer_number', answer_number.toString());

            const orderRes = await fetch('https://godofpanel.com/api/v2', {
                method: 'POST',
                body: orderParams
            });
            const orderData = await orderRes.json();

            if (orderData.error) {
                await conn.rollback();
                const errMsg = String(orderData.error).toLowerCase();
                if (errMsg.includes('funds') || errMsg.includes('balance') || errMsg.includes('insufficient')) {
                    return res.json({ 
                        success: false, 
                        error: 'Unable to place this order. Please contact the administrator. (Error code: 01122)' 
                    });
                }
                return res.json({ success: false, error: orderData.error });
            }

            const providerOrderId = orderData.order;

            // 5. Update user balance
            await conn.execute('UPDATE auth SET balance = balance - ?, last_order = NOW(), total_spent = total_spent + ? WHERE tg_id = ?', [totalCostEtb, totalCostEtb, tgId]);

            // Get new balance
            const [newBalRows] = await conn.execute('SELECT balance FROM auth WHERE tg_id = ?', [tgId]);
            const newBalanceStr = newBalRows[0].balance;

            // 6. Insert Order into DB
            const [insertRes] = await conn.execute(
                `INSERT INTO orders 
                 (user_id, service_id, target_link, quantity, provider_order_id, cost, status, created_at) 
                 VALUES (?, ?, ?, ?, ?, ?, 'pending', NOW())`,
                [tgId, service, link, quantity, providerOrderId, totalCostEtb]
            );

            // 7. Log Transaction
            await conn.execute(
                `INSERT INTO transactions 
                 (user_id, type, amount, balance_after, reference_type, reference_id, description)
                 VALUES (?, 'order', ?, ?, 'order', ?, 'Placed Order #${insertRes.insertId}')`,
                [tgId, -totalCostEtb, newBalanceStr, insertRes.insertId]
            );

            await conn.commit();

            const orderId = insertRes.insertId.toString();
            notifyNewOrder({
                uid: tgId,
                uuid: user.username || user.first_name || 'User',
                service: serviceData.name,
                order: orderId,
                amount: totalCostEtb.toString()
            });

            return res.json({ success: true, order_id: orderId, new_balance: parseFloat(newBalanceStr) });
        } catch (err) {
            await conn.rollback();
            console.error('[place_order]', err);
            return res.status(500).json({ success: false, error: 'Database error' });
        } finally {
            conn.release();
        }
    } catch (err) {
        console.error('[place_order]', err);
        return res.status(500).json({ success: false, error: 'System error' });
    }
});

// getOrders
router.post('/list', async (req, res) => {
    const { initData } = req.body;
    const tgId = getTelegramUserId(initData);
    if (!tgId) return res.status(401).json({ error: 'Not authenticated' });

    try {
        const [rows] = await pool.execute(
            'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC LIMIT 100',
            [tgId]
        );
        const formattedRows = rows.map(o => {
            const val = o.cost !== undefined && o.cost !== null ? parseFloat(o.cost) : (o.charge !== undefined && o.charge !== null ? parseFloat(o.charge) : 0);
            return {
                ...o,
                cost: val,
                charge: val
            };
        });
        return res.json({ success: true, orders: formattedRows });
    } catch (err) {
        console.error(err);
        return res.json({ success: false, orders: [] });
    }
});

// checkOrderStatus
router.post('/status', async (req, res) => {
    const { initData } = req.body;
    const tgId = getTelegramUserId(initData);
    if (!tgId) return res.status(401).json({ error: 'Not authenticated' });

    try {
        const [orders] = await pool.execute(
            "SELECT id, provider_order_id FROM orders WHERE user_id = ? AND status IN ('pending', 'in_progress', 'processing')",
            [tgId]
        );

        if (orders.length === 0) return res.json({ success: true, updated: [] });

        const apiKey = process.env.GODOFPANEL_API_KEY;
        const reqOrderIds = orders.map(o => o.provider_order_id).join(',');
        
        const gopRes = await fetch(`https://godofpanel.com/api/v2?key=${apiKey}&action=status&orders=${reqOrderIds}`);
        const statusMap = await gopRes.json();

        const updated = [];
        for (const order of orders) {
            const providerStatus = statusMap[order.provider_order_id];
            if (providerStatus && providerStatus.status) {
                const newStatus = providerStatus.status.toLowerCase();
                await pool.execute('UPDATE orders SET status = ?, start_count = ?, remains = ? WHERE id = ?', 
                    [newStatus, providerStatus.start_count || 0, providerStatus.remains || 0, order.id]);
                updated.push({ id: order.id, status: newStatus });
            }
        }

        return res.json({ success: true, updated });
    } catch (err) {
        console.error(err);
        return res.json({ success: false, error: 'Sync failed' });
    }
});

// requestRefill
router.post('/refill', async (req, res) => {
    const { initData, order_id } = req.body;
    const tgId = getTelegramUserId(initData);
    if (!tgId) return res.status(401).json({ error: 'Not authenticated' });

    try {
        const [orders] = await pool.execute('SELECT provider_order_id FROM orders WHERE id = ? AND user_id = ?', [order_id, tgId]);
        if (!orders[0]) return res.json({ success: false, message: 'Order not found' });

        const apiKey = process.env.GODOFPANEL_API_KEY;
        const gopRes = await fetch(`https://godofpanel.com/api/v2?key=${apiKey}&action=refill&order=${orders[0].provider_order_id}`);
        const refillData = await gopRes.json();

        if (refillData.error) return res.json({ success: false, message: refillData.error });
        return res.json({ success: true, message: 'Refill requested' });
    } catch (err) {
        return res.json({ success: false, message: 'Failed to request refill' });
    }
});

// SSE stream: GET /api/orders/stream?initData=...
router.get('/stream', (req, res) => {
    const rawInitData = req.query.initData;
    const tgId = getTelegramUserId(rawInitData);

    if (!tgId) {
        return res.status(401).json({ error: 'Not authenticated' });
    }

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders();

    if (!sseClients.has(tgId)) sseClients.set(tgId, new Set());
    sseClients.get(tgId).add(res);

    res.write(`data: ${JSON.stringify({ type: 'CONNECTED' })}\n\n`);

    const heartbeat = setInterval(() => {
        try { res.write(': ping\n\n'); } catch (_) { clearInterval(heartbeat); }
    }, 25000);

    const reconnectHint = setTimeout(() => {
        try {
            res.write(`data: ${JSON.stringify({ type: 'RECONNECT' })}\n\n`);
        } catch (_) {}
    }, 55000);

    req.on('close', () => {
        clearInterval(heartbeat);
        clearTimeout(reconnectHint);
        const clients = sseClients.get(tgId);
        if (clients) {
            clients.delete(res);
            if (clients.size === 0) sseClients.delete(tgId);
        }
    });
});

export default router;
