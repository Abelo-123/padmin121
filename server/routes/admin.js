/**
 * Admin Routes — Paxyo Admin Panel Backend
 *
 * Provides JWT-like token auth and CRUD endpoints for:
 * - Dashboard statistics
 * - Usder management (list, balance, role)
 * - Order history (all users)
 * - Deposit history (all users)
 * - Settings management
 */
import { Router } from 'express';
import pool from '../config/database.js';
import { getBotIdFromRequest } from '../lib/bot.js';
import { notifyDeposit } from '../lib/notify.js';

const router = Router();

function getJoadminApiKey() {
    return (process.env.JOADMIN_API_KEY || process.env.GODOFPANEL_API_KEY || '7aed775ad8b88b50a1706db2f35c5eaf').trim();
}

// Middleware to check admin password auth
router.use((req, res, next) => {
    // Public: login, reseller min-multiplier, list-balances, withdrawal requests, and diagnostic route
    if (req.path === '/login' || req.path === '/reseller/min-multiplier' || req.path === '/reseller/withdrawal-request' || req.path === '/reseller/withdrawal-requests' || req.path === '/reseller/list-balances' || req.path === '/test-requests' || req.path === '/reseller/deposit/public-status' || req.path === '/reseller/withdrawal/confirm') {
        return next();
    }

    // Allow valid ecosystem API keys
    const apiKey = (req.headers['x-api-key'] || req.query.key || req.query.api_key || req.body?.api_key || '').toString().trim();
    const validApiKeys = ['7aed775ad8b88b50a1706db2f35c5eaf', '5874c72077ceb857da2ac6ed48816055', '1ab105b132d1426faf94ad6e4eb64e35'];
    if (apiKey && validApiKeys.includes(apiKey)) {
        return next();
    }

    const authHeader = req.headers.authorization || '';
    const adminPass = process.env.ADMIN_PASSWORD || 'paxyo2026';

    let providedPass = '';
    const match = authHeader.match(/Bearer\s+(.*)$/i);
    if (match) {
        providedPass = match[1];
        if (providedPass.includes(':')) {
            const parts = providedPass.split(':');
            if (parts.length >= 4) {
                // Format: username:password:botToken:botId
                providedPass = parts[1];
            } else if (parts.length === 2) {
                // Format: username:password
                providedPass = parts[1];
            }
        }
    }

    if (!providedPass || providedPass !== adminPass) {
        return res.status(401).json({ error: 'Unauthorized' });
    }
    next();
});

// Diagnostic endpoint
router.get('/test-requests', async (req, res) => {
    try {
        const [rows] = await pool.execute('SELECT * FROM reseller_withdrawal_requests ORDER BY id DESC');
        return res.json({ success: true, count: rows.length, data: rows });
    } catch (e) {
        return res.json({ success: false, error: e.message });
    }
});

// Login endpoint
router.post('/login', (req, res) => {
    const { password } = req.body;
    const adminPass = process.env.ADMIN_PASSWORD || 'paxyo2026';
    if (password === adminPass) {
        return res.json({ success: true, token: adminPass });
    } else {
        return res.status(401).json({ success: false, error: 'Invalid password' });
    }
});


// ─── Dashboard ──────────────────────────────────────────────────
router.get('/dashboard', async (req, res) => {
    try {
        const botId = getBotIdFromRequest(req);
        const depositWhere = botId ? " WHERE (d.bot_id = ? OR d.bot_id = '' OR d.bot_id IS NULL)" : '';
        const params = botId ? [botId] : [];

        const [[{ totalUsers }]] = await pool.execute('SELECT COUNT(*) as totalUsers FROM auth');
        const [[{ totalOrders }]] = await pool.execute('SELECT COUNT(*) as totalOrders FROM orders');
        const [[{ totalDeposits }]] = await pool.execute(`SELECT COUNT(*) as totalDeposits FROM deposits WHERE status IN ('completed', 'success')${botId ? " AND (bot_id = ? OR bot_id = '' OR bot_id IS NULL)" : ''}`, params);
        const [[{ totalRevenue }]] = await pool.execute(`SELECT COALESCE(SUM(amount), 0) as totalRevenue FROM deposits WHERE status IN ('completed', 'success')${botId ? " AND (bot_id = ? OR bot_id = '' OR bot_id IS NULL)" : ''}`, params);

        const [recentOrders] = await pool.execute(`
            SELECT o.*, 
                   a.username as username, 
                   a.first_name as first_name 
            FROM orders o 
            LEFT JOIN auth a ON CAST(o.user_id AS CHAR) = CAST(a.tg_id AS CHAR) 
            ORDER BY o.created_at DESC, o.id DESC LIMIT 10
        `);

        const [rawRecentDeposits] = await pool.execute(`
            SELECT d.*, 
                   a.username as username, 
                   a.first_name as first_name 
            FROM deposits d 
            LEFT JOIN auth a ON CAST(d.user_id AS CHAR) = CAST(a.tg_id AS CHAR) 
            ORDER BY d.created_at DESC, d.id DESC LIMIT 10
        `, params);

        const recentDeposits = rawRecentDeposits.map(dep => ({
            ...dep,
            id: Number(dep.id),
            amount: parseFloat(dep.amount) || 0,
            user_id: String(dep.user_id)
        }));

        const formattedRecentOrders = recentOrders.map(o => {
            const val = o.cost !== undefined && o.cost !== null ? parseFloat(o.cost) : (o.charge !== undefined && o.charge !== null ? parseFloat(o.charge) : 0);
            return {
                ...o,
                cost: val,
                charge: val
            };
        });

        return res.json({
            totalUsers: Number(totalUsers),
            totalOrders: Number(totalOrders),
            totalDeposits: Number(totalDeposits),
            totalRevenue: Number(totalRevenue),
            recentOrders: formattedRecentOrders,
            recentDeposits,
        });
    } catch (err) {
        console.error('[admin/dashboard]', err);
        return res.status(500).json({ error: 'Failed to load dashboard' });
    }
});

// ─── Users ──────────────────────────────────────────────────────
router.get('/users', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const search = req.query.search || '';
        const sortBy = req.query.sortBy || 'last_login';
        const sortOrder = req.query.sortOrder || 'desc';
        const offset = (page - 1) * limit;

        let whereClause = '';
        let params = [];
        const conditions = [];

        if (search) {
            conditions.push('(tg_id LIKE ? OR username LIKE ? OR first_name LIKE ? OR last_name LIKE ?)');
            const s = `%${search}%`;
            params.push(s, s, s, s);
        }

        const username = req.query.username || '';
        if (username) {
            conditions.push('(username LIKE ? OR first_name LIKE ? OR last_name LIKE ? OR tg_id LIKE ?)');
            const u = `%${username}%`;
            params.push(u, u, u, u);
        }

        if (conditions.length > 0) {
            whereClause = 'WHERE ' + conditions.join(' AND ');
        }

        const validSortColumns = {
            recent_registration: 'created_at',
            big_balance: 'balance',
            total_spent: 'total_spent',
            recent_active: 'last_login',
            last_deposit: 'last_deposit',
            last_order: 'last_order',
        };
        const sortColumn = validSortColumns[sortBy] || 'last_login';
        const orderDir = sortOrder === 'asc' ? 'ASC' : 'DESC';

        const [[{ total }]] = await pool.execute(
            `SELECT COUNT(*) as total FROM auth ${whereClause}`, params
        );

        const [users] = await pool.execute(
            `SELECT * FROM auth ${whereClause} ORDER BY ${sortColumn} ${orderDir} LIMIT ? OFFSET ?`,
            [...params, String(limit), String(offset)]
        );

        return res.json({ users, total: Number(total) });
    } catch (err) {
        console.error('[admin/users]', err);
        return res.status(500).json({ error: 'Failed to load users' });
    }
});

router.post('/users/balance', async (req, res) => {
    try {
        const { tg_id, amount, mode = 'adjust' } = req.body;
        if (!tg_id || amount === undefined) {
            return res.status(400).json({ error: 'tg_id and amount are required' });
        }

        const numAmount = parseFloat(amount);
        if (isNaN(numAmount)) {
            return res.status(400).json({ error: 'Invalid amount' });
        }

        const [[existingUser]] = await pool.execute('SELECT balance FROM auth WHERE tg_id = ?', [tg_id]);
        if (!existingUser) {
            return res.status(404).json({ error: 'User not found' });
        }

        const currentBal = parseFloat(existingUser.balance) || 0;
        let newBal = 0;
        let diff = 0;
        let desc = 'Admin balance adjustment';

        if (mode === 'set') {
            newBal = numAmount;
            diff = newBal - currentBal;
            desc = `Admin set balance directly to ${newBal.toFixed(2)} ETB`;
            await pool.execute('UPDATE auth SET balance = ? WHERE tg_id = ?', [newBal, tg_id]);
        } else {
            diff = numAmount;
            await pool.execute('UPDATE auth SET balance = balance + ? WHERE tg_id = ?', [diff, tg_id]);
            const [[updatedUser]] = await pool.execute('SELECT balance FROM auth WHERE tg_id = ?', [tg_id]);
            newBal = parseFloat(updatedUser.balance) || 0;
            desc = diff >= 0 ? `Admin added ${diff.toFixed(2)} ETB` : `Admin deducted ${Math.abs(diff).toFixed(2)} ETB`;
        }

        // Log the transaction
        const txType = diff >= 0 ? 'bonus' : 'refund';
        await pool.execute(
            `INSERT INTO transactions (user_id, type, amount, balance_after, reference_type, description, created_at)
             VALUES (?, ?, ?, ?, 'admin', ?, NOW())`,
            [tg_id, txType, diff, newBal, desc]
        );

        return res.json({ success: true, newBalance: newBal });
    } catch (err) {
        console.error('[admin/users/balance]', err);
        return res.status(500).json({ error: 'Failed to update balance' });
    }
});

router.post('/users/role', async (req, res) => {
    try {
        const { tg_id, role } = req.body;
        if (!tg_id || !role) {
            return res.status(400).json({ error: 'tg_id and role are required' });
        }

        await pool.execute('UPDATE auth SET role = ? WHERE tg_id = ?', [role, tg_id]);
        return res.json({ success: true });
    } catch (err) {
        console.error('[admin/users/role]', err);
        return res.status(500).json({ error: 'Failed to update role' });
    }
});

// ─── Alerts / Messaging ─────────────────────────────────────────
router.post('/alerts', async (req, res) => {
    try {
        const { target, title, message, type = 'info' } = req.body;

        if (!title || !message || !target) {
            return res.status(400).json({ error: 'target, title, and message are required' });
        }

        if (target === 'all') {
            // Broadcast to every user
            await pool.execute(
                `INSERT INTO alerts (user_id, title, message, type)
                 SELECT tg_id, ?, ?, ? FROM auth`,
                [title, message, type]
            );
        } else {
            // Send to a specific user by tg_id
            await pool.execute(
                'INSERT INTO alerts (user_id, title, message, type) VALUES (?, ?, ?, ?)',
                [target, title, message, type]
            );
        }

        return res.json({ success: true });
    } catch (err) {
        console.error('[admin/alerts]', err);
        return res.status(500).json({ error: 'Failed to send alert' });
    }
});

// ─── Orders ─────────────────────────────────────────────────────
router.get('/orders', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const search = req.query.search || '';
        const status = req.query.status || '';
        const offset = (page - 1) * limit;

        let conditions = [];
        let params = [];

        if (search) {
            conditions.push('(o.user_id LIKE ? OR a.username LIKE ? OR a.first_name LIKE ? OR o.target_link LIKE ?)');
            const s = `%${search}%`;
            params.push(s, s, s, s);
        }

        if (status) {
            conditions.push('o.status = ?');
            params.push(status);
        }

        const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

        const [[{ total }]] = await pool.execute(
            `SELECT COUNT(DISTINCT o.id) as total FROM orders o LEFT JOIN auth a ON CAST(o.user_id AS CHAR) = CAST(a.tg_id AS CHAR) ${whereClause}`, params
        );

        const [orders] = await pool.execute(
            `SELECT o.*, 
                    a.username as username, 
                    a.first_name as first_name 
             FROM orders o 
             LEFT JOIN auth a ON CAST(o.user_id AS CHAR) = CAST(a.tg_id AS CHAR) 
             ${whereClause} 
             ORDER BY o.created_at DESC, o.id DESC LIMIT ? OFFSET ?`,
            [...params, String(limit), String(offset)]
        );

        const formattedOrders = orders.map(o => {
            const val = o.cost !== undefined && o.cost !== null ? parseFloat(o.cost) : (o.charge !== undefined && o.charge !== null ? parseFloat(o.charge) : 0);
            return {
                ...o,
                id: Number(o.id),
                quantity: Number(o.quantity),
                service_id: Number(o.service_id),
                user_id: String(o.user_id),
                cost: val,
                charge: val
            };
        });

        return res.json({ orders: formattedOrders, total: Number(total) });
    } catch (err) {
        console.error('[admin/orders]', err);
        return res.status(500).json({ error: 'Failed to load orders' });
    }
});

// ─── Deposits ───────────────────────────────────────────────────
router.get('/deposits', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const search = req.query.search || '';
        const status = req.query.status || '';
        const offset = (page - 1) * limit;
        const botId = getBotIdFromRequest(req);

        let conditions = [];
        let params = [];

        if (botId) {
            whereConditions.push("(d.bot_id = ? OR d.bot_id = '' OR d.bot_id IS NULL)");
            params.push(botId);
        }

        if (search) {
            conditions.push('(d.user_id LIKE ? OR a.username LIKE ? OR a.first_name LIKE ? OR d.tx_ref LIKE ?)');
            const s = `%${search}%`;
            params.push(s, s, s, s);
        }

        if (status) {
            if (status === 'completed' || status === 'success') {
                conditions.push("d.status IN ('completed', 'success')");
            } else if (status === 'failed' || status === 'cancelled' || status === 'canceled') {
                conditions.push("d.status IN ('failed', 'cancelled', 'canceled', 'expired')");
            } else {
                conditions.push('d.status = ?');
                params.push(status);
            }
        }

        const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

        const [[{ total }]] = await pool.execute(
            `SELECT COUNT(DISTINCT d.id) as total FROM deposits d LEFT JOIN auth a ON CAST(d.user_id AS CHAR) = CAST(a.tg_id AS CHAR) ${whereClause}`, params
        );

        const [deposits] = await pool.execute(
            `SELECT d.*, 
                    a.username as username, 
                    a.first_name as first_name 
             FROM deposits d 
             LEFT JOIN auth a ON CAST(d.user_id AS CHAR) = CAST(a.tg_id AS CHAR) 
             ${whereClause} 
             ORDER BY d.created_at DESC, d.id DESC LIMIT ? OFFSET ?`,
            [...params, String(limit), String(offset)]
        );

        const formattedDeposits = deposits.map(dep => ({
            ...dep,
            id: Number(dep.id),
            amount: parseFloat(dep.amount) || 0,
            user_id: String(dep.user_id)
        }));

        return res.json({ deposits: formattedDeposits, total: Number(total) });
    } catch (err) {
        console.error('[admin/deposits]', err);
        return res.status(500).json({ error: 'Failed to load deposits' });
    }
});

router.post('/deposits/status', async (req, res) => {
    const conn = await pool.getConnection();
    try {
        const { deposit_id, status, update_balance = false } = req.body;
        if (!deposit_id || !status) {
            conn.release();
            return res.status(400).json({ error: 'deposit_id and status are required' });
        }

        const validStatuses = ['completed', 'success', 'pending', 'failed', 'expired', 'cancelled'];
        if (!validStatuses.includes(status)) {
            conn.release();
            return res.status(400).json({ error: `Invalid status. Must be one of: ${validStatuses.join(', ')}` });
        }

        await conn.beginTransaction();

        const [rows] = await conn.execute('SELECT * FROM deposits WHERE id = ? FOR UPDATE', [deposit_id]);
        const deposit = rows[0];

        if (!deposit) {
            await conn.rollback();
            conn.release();
            return res.status(404).json({ error: 'Deposit not found' });
        }

        const oldStatus = deposit.status;
        const depositAmount = parseFloat(deposit.amount) || 0;
        const userId = String(deposit.user_id);
        const isNewSuccess = status === 'completed' || status === 'success';
        const isOldSuccess = oldStatus === 'completed' || oldStatus === 'success';

        // Update deposit status and completed_at timestamp
        if (isNewSuccess && !deposit.completed_at) {
            await conn.execute(
                'UPDATE deposits SET status = ?, completed_at = NOW() WHERE id = ?',
                [status, deposit_id]
            );
        } else {
            await conn.execute(
                'UPDATE deposits SET status = ? WHERE id = ?',
                [status, deposit_id]
            );
        }

        let newBalance = null;

        if (update_balance) {
            if (isNewSuccess && !isOldSuccess) {
                // Transitioning to success: Credit user balance
                await conn.execute(
                    'UPDATE auth SET balance = balance + ?, last_deposit = NOW() WHERE tg_id = ?',
                    [depositAmount, userId]
                );
                const [[u]] = await conn.execute('SELECT balance FROM auth WHERE tg_id = ?', [userId]);
                newBalance = parseFloat(u?.balance || 0);

                await conn.execute(
                    `INSERT INTO transactions (user_id, type, amount, balance_after, reference_type, reference_id, description, created_at)
                     VALUES (?, 'deposit', ?, ?, 'deposit', ?, ?, NOW())`,
                    [userId, depositAmount, newBalance, deposit_id, `Admin approved deposit #${deposit_id} (${status})`]
                );

                await conn.execute(
                    `INSERT INTO alerts (user_id, title, message, type)
                     VALUES (?, 'Deposit Confirmed', ?, 'success')`,
                    [userId, `Your deposit of ${depositAmount.toFixed(2)} ETB has been manually confirmed and credited to your balance!`]
                );
            } else if (!isNewSuccess && isOldSuccess) {
                // Transitioning from success to non-success: Deduct user balance
                await conn.execute(
                    'UPDATE auth SET balance = GREATEST(0, balance - ?) WHERE tg_id = ?',
                    [depositAmount, userId]
                );
                const [[u]] = await conn.execute('SELECT balance FROM auth WHERE tg_id = ?', [userId]);
                newBalance = parseFloat(u?.balance || 0);

                await conn.execute(
                    `INSERT INTO transactions (user_id, type, amount, balance_after, reference_type, reference_id, description, created_at)
                     VALUES (?, 'refund', ?, ?, 'deposit', ?, ?, NOW())`,
                    [userId, -depositAmount, newBalance, deposit_id, `Admin changed deposit #${deposit_id} status from ${oldStatus} to ${status}`]
                );
            }
        }

        await conn.commit();
        conn.release();

        if (update_balance && isNewSuccess && !isOldSuccess) {
            try {
                notifyDeposit({
                    uid: userId,
                    amount: depositAmount.toString(),
                    uuid: 'AdminManual'
                });
            } catch (notifyErr) {
                console.error('[admin/deposits/status] notifyDeposit error:', notifyErr);
            }
        }

        return res.json({
            success: true,
            old_status: oldStatus,
            new_status: status,
            new_balance: newBalance,
            message: `Deposit #${deposit_id} status updated to '${status}'`
        });
    } catch (err) {
        try { await conn.rollback(); } catch {}
        conn.release();
        console.error('[admin/deposits/status]', err);
        return res.status(500).json({ error: 'Failed to update deposit status: ' + err.message });
    }
});

// ─── Resolve Deposit (Manual Complete / Fail) ─────────────────────
router.post('/deposits/resolve', async (req, res) => {
    const { deposit_id, action } = req.body;

    if (!deposit_id || !['completed', 'failed'].includes(action)) {
        return res.status(400).json({ error: 'Missing deposit_id or valid action (completed | failed)' });
    }

    const conn = await pool.getConnection();

    try {
        await conn.beginTransaction();

        const [deposits] = await conn.execute(
            'SELECT * FROM deposits WHERE id = ? FOR UPDATE',
            [deposit_id]
        );
        const deposit = deposits[0];

        if (!deposit) {
            await conn.rollback();
            conn.release();
            return res.status(404).json({ error: 'Deposit not found' });
        }

        if (deposit.status === 'success' || deposit.status === 'completed') {
            await conn.rollback();
            conn.release();
            return res.status(400).json({ error: 'Deposit is already marked as completed' });
        }

        if (deposit.status === 'failed' && action === 'failed') {
            await conn.rollback();
            conn.release();
            return res.status(400).json({ error: 'Deposit is already marked as failed' });
        }

        if (action === 'completed') {
            const amount = parseFloat(deposit.amount) || 0;
            const userId = String(deposit.user_id);

            await conn.execute(
                "UPDATE deposits SET status = 'completed', completed_at = NOW() WHERE id = ?",
                [deposit.id]
            );

            await conn.execute(
                'UPDATE auth SET balance = balance + ?, last_deposit = NOW() WHERE tg_id = ?',
                [amount, userId]
            );

            const [balRows] = await conn.execute(
                'SELECT balance FROM auth WHERE tg_id = ?',
                [userId]
            );
            const newBalance = parseFloat(balRows[0]?.balance) || 0;

            await conn.execute(
                `INSERT INTO transactions (user_id, type, amount, balance_after, reference_type, reference_id, description, created_at)
                 VALUES (?, 'deposit', ?, ?, 'admin_manual', ?, 'Manual admin deposit confirmation', NOW())`,
                [userId, amount, newBalance, deposit.id]
            );

            await conn.execute(
                `INSERT INTO alerts (user_id, title, message, type)
                 VALUES (?, 'Deposit Confirmed', ?, 'success')`,
                [userId, `Your deposit of ${amount.toFixed(2)} ETB has been manually confirmed and credited to your balance!`]
            );

            await conn.commit();
            conn.release();

            try {
                notifyDeposit({
                    uid: userId,
                    amount: amount.toString(),
                    uuid: 'AdminManual'
                });
            } catch (notifyErr) {
                console.error('[deposits/resolve] notifyDeposit error:', notifyErr);
            }

            return res.json({
                success: true,
                status: 'completed',
                new_balance: newBalance,
                message: `Deposit #${deposit.id} marked as completed and ${amount.toFixed(2)} ETB credited.`
            });
        } else if (action === 'failed') {
            await conn.execute(
                "UPDATE deposits SET status = 'failed' WHERE id = ?",
                [deposit.id]
            );

            await conn.commit();
            conn.release();

            return res.json({
                success: true,
                status: 'failed',
                message: `Deposit #${deposit.id} marked as failed.`
            });
        }
    } catch (err) {
        try { await conn.rollback(); } catch {}
        conn.release();
        console.error('[admin/deposits/resolve]', err);
        return res.status(500).json({ error: 'Failed to resolve deposit: ' + err.message });
    }
});

// ─── Settings ───────────────────────────────────────────────────
router.get('/reseller/min-multiplier', async (req, res) => {
    try {
        const [rows] = await pool.execute("SELECT setting_key, setting_value FROM settings WHERE setting_key IN ('rate_multiplier', 'min_rate_multiplier')");
        let rateMult = '55.0';
        let minMult = '55.0';
        rows.forEach(r => {
            if (r.setting_key === 'rate_multiplier') rateMult = r.setting_value;
            if (r.setting_key === 'min_rate_multiplier') minMult = r.setting_value;
        });

        let finalMult = 55.0;
        const numMin = minMult !== null ? parseFloat(minMult) : 0;
        const numRate = rateMult !== null ? parseFloat(rateMult) : 0;

        if (numMin > 0 && numRate > 0) {
            finalMult = Math.min(numMin, numRate);
        } else if (numMin > 0) {
            finalMult = numMin;
        } else if (numRate > 0) {
            finalMult = numRate;
        }

        return res.json({
            success: true,
            rate_multiplier: rateMult || '55.0',
            min_rate_multiplier: minMult || '55.0',
            joadmin_multiplier: finalMult
        });
    } catch (err) {
        console.error('[admin/reseller/min-multiplier]', err);
        return res.status(500).json({ error: 'Failed to fetch min multiplier', details: err.message });
    }
});

// ─── Reseller Withdrawal Request Management ────────────────────────────

// POST /reseller/withdrawal-request — Called BY primora to register withdrawal request
// Protected by API key (no admin token needed)
router.post('/reseller/withdrawal-request', async (req, res) => {
    try {
        const apiKey = getJoadminApiKey();
        const providedKey = (req.headers['x-api-key'] || req.body?.api_key || req.query?.api_key || '').toString().trim();
        const validApiKeys = ['1ab105b132d1426faf94ad6e4eb64e35', '7aed775ad8b88b50a1706db2f35c5eaf', '5874c72077ceb857da2ac6ed48816055'];
        if (providedKey && !validApiKeys.includes(providedKey) && apiKey && providedKey !== apiKey) {
            console.error('[admin/reseller/withdrawal-request] Auth failed. Provided:', providedKey, 'Expected:', apiKey);
            return res.status(401).json({ error: 'Unauthorized: Invalid API Key' });
        }

        const { reseller_id, local_id, amount, bank_name, account_number, account_name, callback_url } = req.body;

        if (!reseller_id || !amount || !bank_name || !account_number) {
            return res.status(400).json({ error: 'reseller_id, amount, bank_name, account_number are required' });
        }

        // Deduplication check: return existing ID if already inserted
        if (local_id) {
            const [existing] = await pool.execute(
                'SELECT id FROM reseller_withdrawal_requests WHERE reseller_id = ? AND local_id = ? LIMIT 1',
                [reseller_id, local_id]
            );
            if (existing.length > 0) {
                return res.json({ success: true, request_id: existing[0].id, duplicate: true });
            }
        }

        const [result] = await pool.execute(
            `INSERT INTO reseller_withdrawal_requests 
             (reseller_id, local_id, amount, bank_name, account_number, account_name, callback_url, status, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', NOW())`,
            [reseller_id, local_id || null, parseFloat(amount), bank_name, account_number, account_name || '', callback_url || '']
        );

        // Deduct local reseller total deposit setting if set
        try {
            const settingKey = `reseller_total_deposit_${reseller_id}`;
            const [sRows] = await pool.execute('SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1', [settingKey]);
            if (sRows.length > 0 && sRows[0].setting_value !== null) {
                const currentDep = parseFloat(sRows[0].setting_value) || 0;
                const newDep = Math.max(0, currentDep - parseFloat(amount)).toFixed(2);
                await pool.execute('UPDATE settings SET setting_value = ? WHERE setting_key = ?', [newDep, settingKey]);
            }
        } catch (sErr) {
            console.error('[withdrawal-request] Setting update error:', sErr.message);
        }

        console.log(`[reseller/withdrawal-request] Saved request #${result.insertId} from reseller '${reseller_id}' (${amount} ETB)`);
        return res.json({ success: true, request_id: result.insertId });
    } catch (err) {
        console.error('[admin/reseller/withdrawal-request POST]', err);
        return res.status(500).json({ error: 'Failed to save withdrawal request: ' + err.message });
    }
});

// GET /reseller/withdrawal-requests — List all reseller withdrawal requests with pull-sync
router.get('/reseller/withdrawal-requests', async (req, res) => {
    try {
        // Active Pull-Sync: Query primora's withdrawal history to pull any pending requests missing in joadmin DB
        try {
            const primoraUrl = process.env.PRIMORE_SERVER_URL || 'https://primore-admin-server.onrender.com';
            const syncApiKey = process.env.PRIMORE_API_KEY || process.env.GODOFPANEL_API_KEY || '7aed775ad8b88b50a1706db2f35c5eaf';
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 30000);
            const pRes = await fetch(`${primoraUrl}/api/admin/reseller/withdrawal-history?key=${syncApiKey}`, {
                headers: { 'x-api-key': syncApiKey },
                signal: controller.signal
            });
            clearTimeout(timeoutId);

            if (pRes.ok) {
                const pData = await pRes.json();
                if (pData.success && Array.isArray(pData.withdrawals)) {
                    for (const w of pData.withdrawals) {
                        if (w.status === 'pending' || w.status === 'sent') {
                            const [existing] = await pool.execute(
                                'SELECT id FROM reseller_withdrawal_requests WHERE reseller_id = ? AND local_id = ? LIMIT 1',
                                ['primore', w.id]
                            );
                            if (existing.length === 0) {
                                await pool.execute(
                                    `INSERT INTO reseller_withdrawal_requests 
                                     (reseller_id, local_id, amount, bank_name, account_number, account_name, callback_url, status, created_at)
                                     VALUES ('primore', ?, ?, ?, ?, ?, ?, ?, ?)`,
                                    [
                                        w.id,
                                        parseFloat(w.amount),
                                        w.bank_name || 'Bank',
                                        w.account_number || '0000',
                                        w.account_name || '',
                                        `${primoraUrl}/api/admin/reseller/withdrawal/callback`,
                                        w.status || 'pending',
                                        w.created_at ? new Date(w.created_at) : new Date()
                                    ]
                                );
                                try {
                                    const settingKey = 'reseller_total_deposit_primore';
                                    const [sRows] = await pool.execute('SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1', [settingKey]);
                                    if (sRows.length > 0 && sRows[0].setting_value !== null) {
                                        const currentDep = parseFloat(sRows[0].setting_value) || 0;
                                        const newDep = Math.max(0, currentDep - parseFloat(w.amount)).toFixed(2);
                                        await pool.execute('UPDATE settings SET setting_value = ? WHERE setting_key = ?', [newDep, settingKey]);
                                    }
                                } catch (sErr) {}
                                console.log(`[reseller/withdrawal-requests GET] Auto pull-synced withdrawal #${w.id} (${w.amount} ETB) from Primora`);
                            }
                        }
                    }
                }
            }
        } catch (syncErr) {
            console.error('[reseller/withdrawal-requests GET] Pull-sync notice:', syncErr.message);
        }

        const [rows] = await pool.execute(
            'SELECT * FROM reseller_withdrawal_requests ORDER BY created_at DESC'
        );
        return res.json({ success: true, requests: rows });
    } catch (err) {
        console.error('[admin/reseller/withdrawal-requests GET]', err);
        return res.status(500).json({ error: 'Failed to load withdrawal requests' });
    }
});

// POST /reseller/withdrawal-request/mark-sent — Joadmin marks a request as sent
router.post('/reseller/withdrawal-request/mark-sent', async (req, res) => {
    try {
        const { id } = req.body;
        if (!id) return res.status(400).json({ error: 'id is required' });

        const [rows] = await pool.execute(
            'SELECT * FROM reseller_withdrawal_requests WHERE id = ?',
            [id]
        );
        const request = rows[0];
        if (!request) {
            return res.status(404).json({ error: 'Request not found' });
        }
        if (request.status === 'sent') {
            return res.json({ success: true, message: 'Already marked as sent' });
        }

        await pool.execute(
            "UPDATE reseller_withdrawal_requests SET status = 'sent', sent_at = NOW() WHERE id = ?",
            [id]
        );

        // Notify primora via callback
        if (request.callback_url) {
            try {
                const apiKey = getJoadminApiKey();
                const cbRes = await fetch(request.callback_url, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'x-api-key': apiKey,
                    },
                    body: JSON.stringify({
                        local_id: request.local_id,
                        joadmin_request_id: request.id,
                        reseller_id: request.reseller_id,
                        amount: request.amount,
                    }),
                });
                console.log(`[reseller/withdrawal-request/mark-sent] Callback to ${request.callback_url} HTTP ${cbRes.status}`);
            } catch (e) {
                console.error('[reseller/withdrawal-request/mark-sent] Callback failed:', e.message);
            }
        }

        return res.json({ success: true, message: 'Marked as sent and reseller notified' });
    } catch (err) {
        console.error('[admin/reseller/withdrawal-request/mark-sent]', err);
        return res.status(500).json({ error: 'Failed to mark as sent' });
    }
});

// GET /reseller/deposit/public-status — Called by Joadmin to query reseller's total deposits and balance
router.get('/reseller/deposit/public-status', async (req, res) => {
    try {
        const apiKey = getJoadminApiKey();
        const providedKey = (req.query.key || req.headers['x-api-key'] || '').trim();
        const validApiKeys = ['1ab105b132d1426faf94ad6e4eb64e35', '7aed775ad8b88b50a1706db2f35c5eaf', '5874c72077ceb857da2ac6ed48816055'];
        if (providedKey && !validApiKeys.includes(providedKey) && apiKey && providedKey !== apiKey) {
            return res.status(401).json({ error: 'Unauthorized: Invalid API Key' });
        }

        const botId = getBotIdFromRequest(req);

        // Calculate total deposit
        const [depRows] = await pool.execute(
            "SELECT SUM(amount) as total FROM deposits WHERE status = 'success'"
        );
        const totalDeposit = parseFloat(depRows[0]?.total) || 0;

        // Calculate total withdrawn
        let totalWithdrawn = 0;
        try {
            const [withRows] = await pool.execute("SELECT SUM(amount) as total FROM admin_withdrawals WHERE status = 'sent'");
            totalWithdrawn = parseFloat(withRows[0]?.total) || 0;
        } catch (err) {
            // Ignore if table does not exist
        }

        const resellerBalance = totalDeposit - totalWithdrawn;

        return res.json({
            success: true,
            reseller_balance: resellerBalance,
            total_deposit: totalDeposit
        });
    } catch (err) {
        console.error('[reseller/deposit/public-status]', err);
        return res.status(500).json({ error: 'Internal server error: ' + err.message });
    }
});

// POST /reseller/withdrawal/confirm — Called by Joadmin callback to confirm withdrawal processed
router.post('/reseller/withdrawal/confirm', async (req, res) => {
    try {
        const apiKey = getJoadminApiKey();
        const providedKey = (req.headers['x-api-key'] || req.body?.api_key || req.query?.api_key || '').trim();
        const validApiKeys = ['1ab105b132d1426faf94ad6e4eb64e35', '7aed775ad8b88b50a1706db2f35c5eaf', '5874c72077ceb857da2ac6ed48816055'];
        if (providedKey && !validApiKeys.includes(providedKey) && apiKey && providedKey !== apiKey) {
            return res.status(401).json({ error: 'Unauthorized: Invalid API Key' });
        }

        const { local_id, joadmin_request_id } = req.body;
        if (!local_id) {
            return res.status(400).json({ error: 'local_id is required' });
        }

        try {
            const [result] = await pool.execute(
                "UPDATE admin_withdrawals SET status = 'sent', joadmin_request_id = ? WHERE id = ?",
                [joadmin_request_id || null, local_id]
            );
            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'Withdrawal request not found' });
            }
            console.log(`[reseller/withdrawal/confirm] Updated withdrawal request #${local_id} status to 'sent' (Joadmin ID: ${joadmin_request_id})`);
            return res.json({ success: true, message: 'Withdrawal confirmed' });
        } catch (err) {
            if (err.code === 'ER_NO_SUCH_TABLE' || err.errno === 1146) {
                return res.status(404).json({ error: 'admin_withdrawals table not found' });
            }
            throw err;
        }
    } catch (err) {
        console.error('[reseller/withdrawal/confirm]', err);
        return res.status(500).json({ error: 'Internal server error: ' + err.message });
    }
});

// GET /reseller/list-balances — Query each reseller's public-status
// ─── Reseller Status Cache & Rate-Limit Cooldown ─────────────────────
const RESELLER_CACHE_TTL_MS = 60_000;          // 60 seconds fresh cache
const RESELLER_STALE_TTL_MS = 24 * 60 * 60_000; // 24 hours stale fallback
const RESELLER_FETCH_TIMEOUT_MS = 8_000;       // 8 seconds timeout
const RESELLER_429_BACKOFF_MS = 60_000;        // 60 seconds after 429
const RESELLER_ERROR_BACKOFF_MS = 15_000;      // 15 seconds after timeout/network error

let listBalancesCache = null;
let listBalancesCacheTime = 0;

const resellerBackoffUntil = new Map();
const resellerInflight = new Map();

// Ensure reseller_status_cache table exists in DB
(async function ensureResellerCacheTable() {
    try {
        await pool.execute(`
            CREATE TABLE IF NOT EXISTS reseller_status_cache (
                reseller_id VARCHAR(100) PRIMARY KEY,
                payload TEXT NOT NULL,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
        `);
    } catch (err) {
        console.error('[reseller-cache] DB table init warning:', err.message);
    }
})();

async function getResellerCacheFromDb(resellerId) {
    try {
        const [rows] = await pool.execute(
            'SELECT payload FROM reseller_status_cache WHERE reseller_id = ? LIMIT 1',
            [resellerId]
        );
        if (!rows || rows.length === 0) return null;
        const payload = rows[0].payload;
        if (!payload) return null;
        return typeof payload === 'string' ? JSON.parse(payload) : payload;
    } catch (err) {
        console.error('[reseller-cache] Failed to read cache from DB:', err.message);
        return null;
    }
}

async function saveResellerCacheToDb(resellerId, payload) {
    try {
        const json = JSON.stringify(payload);
        await pool.execute(
            `INSERT INTO reseller_status_cache (reseller_id, payload)
             VALUES (?, ?)
             ON DUPLICATE KEY UPDATE payload = VALUES(payload)`,
            [resellerId, json]
        );
    } catch (err) {
        console.error('[reseller-cache] Failed to save cache to DB:', err.message);
    }
}

function buildFallbackResellerResult({
  reseller,
  localBalance,
  localTotalDeposit,
  memoryCachedReseller,
  dbCachedReseller,
  reason,
  errorCode
}) {
  const fallbackBalance = localBalance !== undefined
    ? localBalance
    : (memoryCachedReseller?.reseller_balance ?? dbCachedReseller?.reseller_balance ?? 0);
  const fallbackTotalDeposit = localTotalDeposit !== undefined
    ? localTotalDeposit
    : (memoryCachedReseller?.total_deposit ?? dbCachedReseller?.total_deposit ?? 0);
  const lastSuccessAt = memoryCachedReseller?.last_success_at ?? dbCachedReseller?.last_success_at ?? null;

  return {
    id: reseller.id,
    name: reseller.name,
    reseller_balance: fallbackBalance,
    total_deposit: fallbackTotalDeposit,
    online: true,
    health: 'degraded',
    source: (localBalance !== undefined || localTotalDeposit !== undefined)
      ? 'local'
      : (memoryCachedReseller || dbCachedReseller ? 'cache' : 'fallback'),
    notice: reason,
    error_code: errorCode,
    last_success_at: lastSuccessAt,
    fetched_at: new Date().toISOString()
  };
}

async function fetchResellerStatus(reseller, localSettings) {
  const now = Date.now();
  const localBalance = localSettings[`reseller_balance_${reseller.id}`] !== undefined
    ? parseFloat(localSettings[`reseller_balance_${reseller.id}`])
    : undefined;
  const localTotalDeposit = localSettings[`reseller_total_deposit_${reseller.id}`] !== undefined
    ? parseFloat(localSettings[`reseller_total_deposit_${reseller.id}`])
    : undefined;

  const memoryCachedReseller = listBalancesCache?.resellers?.find(item => item.id === reseller.id) || null;
  const dbCachedReseller = await getResellerCacheFromDb(reseller.id);

  const backoffUntil = resellerBackoffUntil.get(reseller.id) || 0;
  if (now < backoffUntil) {
    return buildFallbackResellerResult({
      reseller,
      localBalance,
      localTotalDeposit,
      memoryCachedReseller,
      dbCachedReseller,
      reason: 'Rate limit cooldown',
      errorCode: 'BACKOFF_ACTIVE'
    });
  }

  if (resellerInflight.has(reseller.id)) {
    return resellerInflight.get(reseller.id);
  }

  const requestPromise = (async () => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), RESELLER_FETCH_TIMEOUT_MS);

    try {
      const response = await fetch(
        `${reseller.url}/api/admin/reseller/deposit/public-status?key=${reseller.apiKey}`,
        {
          headers: {
            'x-api-key': reseller.apiKey,
            'Accept': 'application/json'
          },
          signal: controller.signal
        }
      );
      clearTimeout(timeoutId);

      if (response.ok) {
        const data = await response.json();
        const result = {
          id: reseller.id,
          name: reseller.name,
          reseller_balance: localBalance !== undefined
            ? localBalance
            : Number(data.reseller_balance || 0),
          total_deposit: localTotalDeposit !== undefined
            ? localTotalDeposit
            : Number(data.total_deposit || 0),
          online: true,
          health: 'online',
          source: 'live',
          notice: null,
          error_code: null,
          last_success_at: new Date().toISOString(),
          fetched_at: new Date().toISOString()
        };
        resellerBackoffUntil.delete(reseller.id);
        await saveResellerCacheToDb(reseller.id, result);
        return result;
      }

      if (response.status === 429) {
        resellerBackoffUntil.set(reseller.id, Date.now() + RESELLER_429_BACKOFF_MS);
        const fallbackResult = buildFallbackResellerResult({
          reseller,
          localBalance,
          localTotalDeposit,
          memoryCachedReseller,
          dbCachedReseller,
          reason: 'HTTP 429',
          errorCode: 'HTTP_429'
        });
        await saveResellerCacheToDb(reseller.id, fallbackResult);
        return fallbackResult;
      }

      if (response.status >= 500) {
        resellerBackoffUntil.set(reseller.id, Date.now() + RESELLER_ERROR_BACKOFF_MS);
      }
      
      const fallbackResult = buildFallbackResellerResult({
        reseller,
        localBalance,
        localTotalDeposit,
        memoryCachedReseller,
        dbCachedReseller,
        reason: `HTTP ${response.status}`,
        errorCode: `HTTP_${response.status}`
      });
      await saveResellerCacheToDb(reseller.id, fallbackResult);
      return fallbackResult;

    } catch (err) {
      clearTimeout(timeoutId);
      const isTimeout = err.name === 'AbortError';
      resellerBackoffUntil.set(reseller.id, Date.now() + RESELLER_ERROR_BACKOFF_MS);
      
      const fallbackResult = buildFallbackResellerResult({
        reseller,
        localBalance,
        localTotalDeposit,
        memoryCachedReseller,
        dbCachedReseller,
        reason: isTimeout ? 'Timeout' : 'Network error',
        errorCode: isTimeout ? 'TIMEOUT' : 'NETWORK_ERROR'
      });
      await saveResellerCacheToDb(reseller.id, fallbackResult);
      return fallbackResult;
    } finally {
      resellerInflight.delete(reseller.id);
    }
  })();

  resellerInflight.set(reseller.id, requestPromise);
  return requestPromise;
}

router.get('/reseller/list-balances', async (req, res) => {
  const parsedCacheTtl = parseInt(process.env.RESELLER_CACHE_TTL || '0', 10);
  const CACHE_TTL = Number.isFinite(parsedCacheTtl) ? parsedCacheTtl : 0;

  const parsedRateLimitBackoff = parseInt(process.env.RESELLER_RATE_LIMIT_BACKOFF || '300', 10);
  const RATE_LIMIT_BACKOFF = Number.isFinite(parsedRateLimitBackoff) ? parsedRateLimitBackoff : 300;

  const PRIMARY_RESELLER_ID = String(process.env.RESELLER_ID || 'primore').trim().toLowerCase() || 'primore';
  const PRIMORE_BEARER_TOKEN = process.env.PRIMORE_BEARER_TOKEN || 'primora2026';

  const normalizeAmount = (value) => {
    const parsed = parseFloat(value);
    return Number.isFinite(parsed) ? Number(parsed.toFixed(2)) : 0;
  };

  const resellers = [
    {
      id: PRIMARY_RESELLER_ID,
      name: 'Primora Admin',
      url: process.env.PRIMORE_SERVER_URL || 'https://primore-admin-server.onrender.com',
      statusUrl: process.env.PRIMORE_STATUS_URL || 'https://promre-back.onrender.com/api/admin/reseller/status',
      apiKey: process.env.PRIMORE_API_KEY || process.env.GODOFPANEL_API_KEY || ''
    }
  ];

  let localSettings = {};

  try {
    const [rows] = await pool.execute(
      "SELECT setting_key, setting_value FROM settings WHERE setting_key LIKE 'reseller_%' OR setting_key = 'total_deposit'"
    );

    rows.forEach((row) => {
      localSettings[row.setting_key] = row.setting_value;
    });
  } catch (e) {}

  const results = [];

  for (const reseller of resellers) {
    const cacheKeyBalance = `reseller_balance_${reseller.id}`;
    const cacheKeyDeposit = `reseller_total_deposit_${reseller.id}`;
    const cacheKeyTs = `reseller_cache_ts_${reseller.id}`;

    let rawCachedBalance = localSettings[cacheKeyBalance];

    if (
      rawCachedBalance === undefined &&
      reseller.id === PRIMARY_RESELLER_ID &&
      localSettings['reseller_balance_primore'] !== undefined
    ) {
      rawCachedBalance = localSettings['reseller_balance_primore'];
    }

    if (rawCachedBalance === undefined && localSettings['reseller_balance'] !== undefined) {
      rawCachedBalance = localSettings['reseller_balance'];
    }

    let rawCachedDeposit = localSettings[cacheKeyDeposit];

    if (
      rawCachedDeposit === undefined &&
      reseller.id === PRIMARY_RESELLER_ID &&
      localSettings['reseller_total_deposit_primore'] !== undefined
    ) {
      rawCachedDeposit = localSettings['reseller_total_deposit_primore'];
    }

    if (rawCachedDeposit === undefined && localSettings['total_deposit'] !== undefined) {
      rawCachedDeposit = localSettings['total_deposit'];
    }

    if (rawCachedDeposit === undefined && localSettings['reseller_total_deposit'] !== undefined) {
      rawCachedDeposit = localSettings['reseller_total_deposit'];
    }

    const rawCachedTs = localSettings[cacheKeyTs];

    const parsedCachedBalance = rawCachedBalance !== undefined ? parseFloat(rawCachedBalance) : NaN;
    const parsedCachedDeposit = rawCachedDeposit !== undefined ? parseFloat(rawCachedDeposit) : NaN;
    const parsedCachedTs = rawCachedTs !== undefined ? parseInt(rawCachedTs, 10) : 0;

    const cachedBalance = Number.isFinite(parsedCachedBalance) ? parsedCachedBalance : undefined;
    const cachedDeposit = Number.isFinite(parsedCachedDeposit) ? parsedCachedDeposit : undefined;
    const cachedTs = Number.isFinite(parsedCachedTs) ? parsedCachedTs : 0;

    const nowSec = Math.floor(Date.now() / 1000);
    const backoffActive = cachedTs > nowSec;
    const cacheValid =
      CACHE_TTL > 0 &&
      !backoffActive &&
      cachedBalance !== undefined &&
      (nowSec - cachedTs) < CACHE_TTL;

    if (backoffActive) {
      const balanceValue = normalizeAmount(cachedBalance);
      const depositValue = normalizeAmount(cachedDeposit);

      results.push({
        id: reseller.id,
        name: reseller.name,
        reseller_balance: balanceValue,
        total_deposit: depositValue,
        reseller_balance_primore: balanceValue,
        reseller_total_deposit_primore: depositValue,
        online: cachedBalance !== undefined,
        notice: cachedBalance !== undefined
          ? 'Rate Limited (Using Cached Balance)'
          : 'Rate Limited (Backoff)',
        health: 'degraded'
      });

      continue;
    }

    if (cacheValid) {
      const balanceValue = normalizeAmount(cachedBalance);
      const depositValue = normalizeAmount(cachedDeposit);

      results.push({
        id: reseller.id,
        name: reseller.name,
        reseller_balance: balanceValue,
        total_deposit: depositValue,
        reseller_balance_primore: balanceValue,
        reseller_total_deposit_primore: depositValue,
        online: true,
        notice: 'Cached'
      });

      continue;
    }

    let fetchSuccess = false;
    let fetchedBalance = cachedBalance !== undefined ? cachedBalance : 0;
    let fetchedDeposit = cachedDeposit !== undefined ? cachedDeposit : 0;
    let errorMsg = '';

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000);

      const liveUrl = reseller.statusUrl || `${reseller.url}/api/admin/reseller/status`;
      const requestUrl = new URL(liveUrl);

      const headers = {
        'Authorization': `Bearer ${PRIMORE_BEARER_TOKEN}`
      };

      if (reseller.apiKey) {
        headers['x-api-key'] = reseller.apiKey;
      }

      const r = await fetch(requestUrl.toString(), {
        headers,
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (r.ok) {
        const data = await r.json();

        if (!data || data.success === false) {
          errorMsg = data && data.error ? String(data.error) : 'Remote reseller status failed';
        } else {
          const remoteBalance = data.reseller_balance_primore !== undefined
            ? data.reseller_balance_primore
            : (data.reseller_balance !== undefined
              ? data.reseller_balance
              : data.balance);

          const remoteDeposit = data.total_deposit !== undefined
            ? data.total_deposit
            : (data.reseller_total_deposit_primore !== undefined
              ? data.reseller_total_deposit_primore
              : data.deposit);

          let remoteBalanceFound = false;
          let remoteDepositFound = false;

          if (remoteBalance !== undefined && remoteBalance !== null) {
            const parsedRemoteBalance = parseFloat(remoteBalance);

            if (Number.isFinite(parsedRemoteBalance)) {
              fetchedBalance = parsedRemoteBalance;
              remoteBalanceFound = true;
            }
          }

          if (remoteDeposit !== undefined && remoteDeposit !== null) {
            const parsedRemoteDeposit = parseFloat(remoteDeposit);

            if (Number.isFinite(parsedRemoteDeposit)) {
              fetchedDeposit = parsedRemoteDeposit;
              remoteDepositFound = true;
            }
          }

          if (!Number.isFinite(fetchedBalance)) {
            fetchedBalance = cachedBalance !== undefined ? cachedBalance : 0;
          }

          if (!Number.isFinite(fetchedDeposit)) {
            fetchedDeposit = cachedDeposit !== undefined ? cachedDeposit : 0;
          }

          if (!remoteBalanceFound && !remoteDepositFound) {
            errorMsg = 'Remote reseller status returned no valid amounts';
          } else {
            fetchSuccess = true;

            try {
              const balanceToStore = Number.isFinite(fetchedBalance)
                ? fetchedBalance.toFixed(2)
                : '0.00';

              const depositToStore = Number.isFinite(fetchedDeposit)
                ? fetchedDeposit.toFixed(2)
                : '0.00';

              const rowsToSave = [];

              if (remoteBalanceFound || cachedBalance !== undefined) {
                rowsToSave.push([cacheKeyBalance, balanceToStore]);
              }

              if (remoteDepositFound || cachedDeposit !== undefined) {
                rowsToSave.push([cacheKeyDeposit, depositToStore]);
              }

              if (reseller.id === PRIMARY_RESELLER_ID && (remoteDepositFound || cachedDeposit !== undefined)) {
                rowsToSave.push(['total_deposit', depositToStore]);
              }

              if (rowsToSave.length > 0) {
                rowsToSave.push([cacheKeyTs, String(nowSec)]);

                const placeholders = rowsToSave.map(() => '(?, ?)').join(', ');
                const params = rowsToSave.flat();

                await pool.execute(
                  `INSERT INTO settings (setting_key, setting_value)
                   VALUES ${placeholders}
                   ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
                  params
                );
              }
            } catch (e) {}
          }
        }
      } else {
        errorMsg = `HTTP ${r.status}`;

        if (r.status === 429) {
          const backoffTs = nowSec + RATE_LIMIT_BACKOFF;

          try {
            await pool.execute(
              `INSERT INTO settings (setting_key, setting_value)
               VALUES (?, ?)
               ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
              [cacheKeyTs, String(backoffTs)]
            );
          } catch (e) {}
        }
      }
    } catch (e) {
      errorMsg = e.name === 'AbortError' ? 'Timeout' : e.message;
    }

    const hasFallback = cachedBalance !== undefined || cachedDeposit !== undefined;

    if (fetchSuccess) {
      const balanceValue = normalizeAmount(fetchedBalance);
      const depositValue = normalizeAmount(fetchedDeposit);

      results.push({
        id: reseller.id,
        name: reseller.name,
        reseller_balance: balanceValue,
        total_deposit: depositValue,
        reseller_balance_primore: balanceValue,
        reseller_total_deposit_primore: depositValue,
        online: true,
        notice: 'Live'
      });
    } else if (hasFallback) {
      const balanceValue = normalizeAmount(cachedBalance);
      const depositValue = normalizeAmount(cachedDeposit);

      results.push({
        id: reseller.id,
        name: reseller.name,
        reseller_balance: balanceValue,
        total_deposit: depositValue,
        reseller_balance_primore: balanceValue,
        reseller_total_deposit_primore: depositValue,
        online: cachedBalance !== undefined,
        notice: errorMsg === 'HTTP 429'
          ? 'Rate Limited (Using Cached Balance)'
          : (errorMsg ? `Degraded (Cached: ${errorMsg})` : 'Degraded (Cached)'),
        health: 'degraded'
      });
    } else if (errorMsg === 'HTTP 429') {
      results.push({
        id: reseller.id,
        name: reseller.name,
        reseller_balance: 0,
        total_deposit: 0,
        reseller_balance_primore: 0,
        reseller_total_deposit_primore: 0,
        online: false,
        notice: 'Rate Limited (Backoff)',
        health: 'degraded'
      });
    } else {
      results.push({
        id: reseller.id,
        name: reseller.name,
        reseller_balance: 0,
        total_deposit: 0,
        reseller_balance_primore: 0,
        reseller_total_deposit_primore: 0,
        online: false,
        error: errorMsg || 'Could not connect to panel'
      });
    }
  }

  return res.json({
    success: true,
    resellers: results
  });
});



router.post('/reseller/sync-balances', async (req, res) => {
  try {
    const authHeader = String(req.headers['authorization'] || '');
    const expectedHeader = `Bearer ${process.env.ADMIN_PASSWORD || 'paxyo2026'}`;

    if (authHeader !== expectedHeader) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const body = req.body || {};
    const resellerId = String(process.env.RESELLER_ID || 'primore').trim().toLowerCase() || 'primore';

    const parsedBalance = parseFloat(body.reseller_balance);
    const parsedDeposit = parseFloat(body.total_deposit);

    if (!Number.isFinite(parsedBalance) && !Number.isFinite(parsedDeposit)) {
      return res.status(400).json({ error: 'No valid amounts provided' });
    }

    const nowSec = Math.floor(Date.now() / 1000);
    const rowsToSave = [];

    if (Number.isFinite(parsedBalance)) {
      const balanceValue = parsedBalance.toFixed(2);
      rowsToSave.push([`reseller_balance_${resellerId}`, balanceValue]);
      rowsToSave.push(['reseller_balance_primore', balanceValue]);
    }

    if (Number.isFinite(parsedDeposit)) {
      const depositValue = parsedDeposit.toFixed(2);
      rowsToSave.push([`reseller_total_deposit_${resellerId}`, depositValue]);
      rowsToSave.push(['reseller_total_deposit_primore', depositValue]);
      rowsToSave.push(['total_deposit', depositValue]);
    }

    rowsToSave.push([`reseller_cache_ts_${resellerId}`, String(nowSec)]);

    const placeholders = rowsToSave.map(() => '(?, ?)').join(', ');
    const params = rowsToSave.flat();

    await pool.execute(
      `INSERT INTO settings (setting_key, setting_value)
       VALUES ${placeholders}
       ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
      params
    );

    return res.json({ success: true });
  } catch (err) {
    console.error('[reseller/sync-balances]', err);
    return res.status(500).json({ error: 'Failed to sync reseller balances: ' + err.message });
  }
});

router.post('/reseller/update-balances', async (req, res) => {
    try {
      const { reseller_id, reseller_balance, total_deposit } = req.body;

      if (!reseller_id) {
        return res.status(400).json({ error: 'reseller_id is required' });
      }

      const parsedBalance = parseFloat(reseller_balance);
      const parsedDeposit = parseFloat(total_deposit);
      const balNum = Number.isFinite(parsedBalance) ? parsedBalance : 0;
      const depNum = Number.isFinite(parsedDeposit) ? parsedDeposit : 0;
      const nowSec = Math.floor(Date.now() / 1000);
      const balanceValue = balNum.toFixed(2);
      const depositValue = depNum.toFixed(2);

      const rowsToSave = [
        [`reseller_balance_${reseller_id}`, balanceValue],
        [`reseller_total_deposit_${reseller_id}`, depositValue],
        ['total_deposit', depositValue],
        [`reseller_cache_ts_${reseller_id}`, String(nowSec)]
      ];

      const placeholders = rowsToSave.map(() => '(?, ?)').join(', ');
      const params = rowsToSave.flat();

      await pool.execute(
        `INSERT INTO settings (setting_key, setting_value)
         VALUES ${placeholders}
         ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
        params
      );

      const primoraSync = { success: false, error: '' };

      try {
        const settingsUrl = process.env.PRIMORE_SETTINGS_URL || 'https://promre-back.onrender.com/api/admin/settings';
        const bearerToken = process.env.PRIMORE_BEARER_TOKEN || 'primora2026';

        const pushSetting = async (key, value) => {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 15000);

          const r = await fetch(settingsUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${bearerToken}`
            },
            body: JSON.stringify({ key, value }),
            signal: controller.signal
          });

          clearTimeout(timeoutId);

          if (!r.ok) {
            throw new Error(`HTTP ${r.status}`);
          }

          const data = await r.json().catch(() => ({}));

          if (data && data.success === false) {
            throw new Error(data.error || 'Primora settings update failed');
          }
        };

        await pushSetting('reseller_balance_primore', balanceValue);
        await pushSetting('total_deposit', depositValue);

        primoraSync.success = true;
      } catch (syncErr) {
        primoraSync.error = syncErr.message;
        console.error('[reseller/update-balances] Primora sync failed:', syncErr.message);
      }

      return res.json({
        success: true,
        message: 'Reseller amounts updated successfully',
        reseller_balance: balNum,
        total_deposit: depNum,
        primora_sync: primoraSync
      });
    } catch (err) {
      console.error('[reseller/update-balances]', err);
      return res.status(500).json({ error: 'Failed to update reseller balance: ' + err.message });
    }
});


router.get('/settings', async (req, res) => {
    try {
        const [rows] = await pool.execute('SELECT setting_key, setting_value FROM settings');
        const settings = {};
        rows.forEach(r => { settings[r.setting_key] = r.setting_value; });

        return res.json({
            rate_multiplier: settings.rate_multiplier || '55',
            min_rate_multiplier: settings.min_rate_multiplier || settings.rate_multiplier || '55',
            discount_percent: settings.discount_percent || '0',
            holiday_name: settings.holiday_name || '',
            maintenance_mode: settings.maintenance_mode || '0',
            user_can_order: settings.user_can_order || '1',
            marquee_text: settings.marquee_text || '',
            top_services_ids: settings.top_services_ids || '',
        });
    } catch (err) {
        console.error('[admin/settings]', err);
        return res.status(500).json({ error: 'Failed to load settings' });
    }
});

router.post('/settings', async (req, res) => {
    try {
        const { key, value } = req.body;
        if (!key) return res.status(400).json({ error: 'key is required' });

        const valStr = value !== undefined && value !== null ? String(value) : '';

        // Update existing rows for this setting_key across bot_ids
        const [updateRes] = await pool.execute(
            'UPDATE settings SET setting_value = ? WHERE setting_key = ?',
            [valStr, key]
        );

        if (key === 'rate_multiplier' || key === 'min_rate_multiplier') {
            await pool.execute(
                "UPDATE settings SET setting_value = ? WHERE setting_key IN ('rate_multiplier', 'min_rate_multiplier')",
                [valStr]
            );
            await pool.execute(
                "INSERT INTO settings (setting_key, setting_value) VALUES ('rate_multiplier', ?) ON DUPLICATE KEY UPDATE setting_value = ?",
                [valStr, valStr]
            );
            await pool.execute(
                "INSERT INTO settings (setting_key, setting_value) VALUES ('min_rate_multiplier', ?) ON DUPLICATE KEY UPDATE setting_value = ?",
                [valStr, valStr]
            );
        }

        // If no existing row was updated, insert row
        if (updateRes.affectedRows === 0) {
            await pool.execute(
                "INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?",
                [key, valStr, valStr]
            );
        }

        return res.json({ success: true });
    } catch (err) {
        console.error('[admin/settings POST]', err);
        return res.status(500).json({ error: 'Failed to update setting: ' + err.message });
    }
});

// ─── Holidays & Calendar ──────────────────────────────────────────
router.get('/holidays', async (req, res) => {
    try {
        const [rows] = await pool.execute(
            'SELECT * FROM holidays ORDER BY start_date ASC, id DESC'
        );
        return res.json({ success: true, holidays: rows });
    } catch (err) {
        console.error('[admin/holidays GET]', err);
        return res.status(500).json({ error: 'Failed to load holidays' });
    }
});

router.post('/holidays', async (req, res) => {
    try {
        const { id, name, discount_percent, status = 'inactive', start_date, end_date, category = 'custom', is_recurring = 1, description = '' } = req.body;
        if (!name || discount_percent === undefined) {
            return res.status(400).json({ error: 'name and discount_percent are required' });
        }

        const disc = parseInt(discount_percent, 10) || 0;
        const recurring = is_recurring ? 1 : 0;

        if (id) {
            await pool.execute(
                `UPDATE holidays 
                 SET name = ?, discount_percent = ?, status = ?, start_date = ?, end_date = ?, category = ?, is_recurring = ?, description = ? 
                 WHERE id = ?`,
                [name, disc, status, start_date || null, end_date || null, category, recurring, description, id]
            );
        } else {
            await pool.execute(
                `INSERT INTO holidays (name, discount_percent, status, start_date, end_date, category, is_recurring, description) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                [name, disc, status, start_date || null, end_date || null, category, recurring, description]
            );
        }

        // If status is active, sync settings table so user pricing updates immediately
        if (status === 'active') {
            await pool.execute(
                'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
                ['discount_percent', String(disc), String(disc)]
            );
            await pool.execute(
                'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
                ['holiday_name', name, name]
            );
        }

        return res.json({ success: true });
    } catch (err) {
        console.error('[admin/holidays POST]', err);
        return res.status(500).json({ error: 'Failed to save holiday: ' + err.message });
    }
});

router.delete('/holidays/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await pool.execute('DELETE FROM holidays WHERE id = ?', [id]);
        return res.json({ success: true });
    } catch (err) {
        console.error('[admin/holidays DELETE]', err);
        return res.status(500).json({ error: 'Failed to delete holiday' });
    }
});

router.post('/holidays/:id/toggle', async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await pool.execute('SELECT * FROM holidays WHERE id = ?', [id]);
        if (!rows.length) return res.status(404).json({ error: 'Holiday not found' });

        const holiday = rows[0];
        const newStatus = holiday.status === 'active' ? 'inactive' : 'active';

        await pool.execute('UPDATE holidays SET status = ? WHERE id = ?', [newStatus, id]);

        if (newStatus === 'active') {
            await pool.execute(
                'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
                ['discount_percent', String(holiday.discount_percent), String(holiday.discount_percent)]
            );
            await pool.execute(
                'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
                ['holiday_name', holiday.name, holiday.name]
            );
        } else {
            // Revert discount in settings if turning off active holiday
            await pool.execute(
                'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
                ['discount_percent', '0', '0']
            );
            await pool.execute(
                'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
                ['holiday_name', '', '']
            );
        }

        return res.json({ success: true, status: newStatus });
    } catch (err) {
        console.error('[admin/holidays toggle]', err);
        return res.status(500).json({ error: 'Failed to toggle holiday status' });
    }
});

router.post('/holidays/seed-presets', async (req, res) => {
    try {
        const presets = [
            // Ethiopian Holidays
            { name: "Enkutatash (Ethiopian New Year 🌼)", discount_percent: 15, category: 'ethiopian', start_date: '2026-09-11', end_date: '2026-09-13', description: "Ethiopian New Year Celebration Promo" },
            { name: "Meskel (Finding of True Cross ✝️)", discount_percent: 15, category: 'ethiopian', start_date: '2026-09-27', end_date: '2026-09-28', description: "Meskel Festival Discount" },
            { name: "Ethiopian Christmas (Gena 🎄)", discount_percent: 20, category: 'ethiopian', start_date: '2027-01-07', end_date: '2027-01-08', description: "Gena Holiday Super Special" },
            { name: "Timket (Epiphany 🌊)", discount_percent: 15, category: 'ethiopian', start_date: '2027-01-19', end_date: '2027-01-20', description: "Timket Celebration Discount" },
            { name: "Adwa Victory Day ⚔️", discount_percent: 10, category: 'ethiopian', start_date: '2027-03-02', end_date: '2027-03-02', description: "Adwa Victory Commemoration" },
            { name: "Fasika (Ethiopian Easter 🐣)", discount_percent: 15, category: 'ethiopian', start_date: '2027-05-02', end_date: '2027-05-03', description: "Fasika Easter Discount" },
            { name: "Eid al-Fitr 🌙", discount_percent: 15, category: 'ethiopian', start_date: '2027-03-10', end_date: '2027-03-11', description: "Eid Mubarak Discount" },
            // International Holidays
            { name: "Global New Year 🎆", discount_percent: 15, category: 'international', start_date: '2027-01-01', end_date: '2027-01-02', description: "Happy New Year Celebration" },
            { name: "Valentine's Day Sale 💕", discount_percent: 15, category: 'international', start_date: '2027-02-14', end_date: '2027-02-15', description: "Valentine's Special Promo" },
            { name: "International Women's Day 💐", discount_percent: 10, category: 'international', start_date: '2027-03-08', end_date: '2027-03-08', description: "Women's Day Special" },
            { name: "Halloween Spooktacular 🎃", discount_percent: 15, category: 'international', start_date: '2026-10-31', end_date: '2026-11-01', description: "Halloween Discount Event" },
            { name: "Black Friday Super Sale 🏷️", discount_percent: 25, category: 'international', start_date: '2026-11-27', end_date: '2026-11-30', description: "Biggest Discount of the Year!" },
            { name: "Christmas Sale 🎁", discount_percent: 20, category: 'international', start_date: '2026-12-24', end_date: '2026-12-26', description: "Merry Christmas Special Promo" }
        ];

        let count = 0;
        for (const item of presets) {
            const [existing] = await pool.execute('SELECT id FROM holidays WHERE name = ?', [item.name]);
            if (existing.length === 0) {
                await pool.execute(
                    `INSERT INTO holidays (name, discount_percent, status, start_date, end_date, category, is_recurring, description) 
                     VALUES (?, ?, 'inactive', ?, ?, ?, 1, ?)`,
                    [item.name, item.discount_percent, item.start_date, item.end_date, item.category, item.description]
                );
                count++;
            }
        }

        return res.json({ success: true, added: count, message: `Successfully seeded ${count} holiday presets!` });
    } catch (err) {
        console.error('[admin/holidays seed-presets]', err);
        return res.status(500).json({ error: 'Failed to seed presets: ' + err.message });
    }
});

// ─── Service Custom Pricing ────────────────────────────────────────
router.get('/services/custom', async (req, res) => {
    try {
        const [rows] = await pool.execute('SELECT * FROM service_custom ORDER BY updated_at DESC');
        return res.json(rows);
    } catch (err) {
        console.error('[admin/services/custom]', err);
        return res.status(500).json({ error: 'Failed to load custom pricing' });
    }
});

router.post('/services/custom', async (req, res) => {
    try {
        console.log('[services/custom POST] Received req.body:', JSON.stringify(req.body));
        const { service_id, custom_rate, profit_margin, is_enabled, custom_description } = req.body;
        if (!service_id) return res.status(400).json({ error: 'service_id is required' });

        const desc = custom_description !== undefined ? custom_description : null;

        await pool.execute(
            `INSERT INTO service_custom (service_id, custom_rate, profit_margin, is_enabled, custom_description) 
             VALUES (?, ?, ?, ?, ?) 
             ON DUPLICATE KEY UPDATE 
             custom_rate = COALESCE(?, custom_rate),
             profit_margin = COALESCE(?, profit_margin),
             is_enabled = COALESCE(?, is_enabled),
             custom_description = ?`,
            [service_id, custom_rate, profit_margin, is_enabled, desc, custom_rate, profit_margin, is_enabled, desc]
        );

        return res.json({ success: true });
    } catch (err) {
        console.error('[admin/services/custom]', err);
        return res.status(500).json({ error: 'Failed to update custom pricing' });
    }
});

router.delete('/services/custom/:serviceId', async (req, res) => {
    try {
        const { serviceId } = req.params;
        await pool.execute('DELETE FROM service_custom WHERE service_id = ?', [serviceId]);
        return res.json({ success: true });
    } catch (err) {
        console.error('[admin/services/custom]', err);
        return res.status(500).json({ error: 'Failed to delete custom pricing' });
    }
});

// ─── Service Activity Log ───────────────────────────────────────────
router.get('/services/activity', async (req, res) => {
    try {
        const [rows] = await pool.execute(
            `SELECT sc.*, a.username, a.first_name 
             FROM service_custom sc 
             LEFT JOIN auth a ON sc.updated_by = a.tg_id
             ORDER BY sc.updated_at DESC LIMIT 20`
        );
        return res.json(rows);
    } catch (err) {
        console.error('[admin/services/activity]', err);
        return res.status(500).json({ error: 'Failed to load activity' });
    }
});

// ─── Disabled Services ────────────────────────────────────────────────
router.get('/services/disabled', async (req, res) => {
    try {
        const [rows] = await pool.execute(
            'SELECT * FROM service_custom WHERE is_enabled = FALSE ORDER BY updated_at DESC'
        );
        return res.json(rows);
    } catch (err) {
        console.error('[admin/services/disabled]', err);
        return res.status(500).json({ error: 'Failed to load disabled services' });
    }
});

// ─── Support Chat ────────────────────────────────────────────────
router.get('/chat/sessions', async (req, res) => {
    let conn;
    try {
        conn = await pool.getConnection();
        const [sessions] = await conn.execute(`
            SELECT c.user_id, a.username, a.first_name, MAX(c.created_at) as last_message_at
            FROM chat_messages c
            LEFT JOIN auth a ON c.user_id = a.tg_id
            GROUP BY c.user_id, a.username, a.first_name
            ORDER BY last_message_at DESC
        `);
        return res.json(sessions);
    } catch (err) {
        console.error('[admin/chat/sessions] Error:', err.message);
        return res.status(500).json({ error: err.message });
    } finally {
        if (conn) conn.release();
    }
});

router.get('/chat/:user_id', async (req, res) => {
    try {
        const { user_id } = req.params;
        const [messages] = await pool.execute(
            'SELECT * FROM chat_messages WHERE user_id = ? ORDER BY created_at ASC',
            [user_id]
        );
        return res.json(messages);
    } catch (err) {
        console.error('[admin/chat/messages]', err);
        return res.status(500).json({ error: 'Failed to load messages' });
    }
});

router.post('/chat/:user_id', async (req, res) => {
    try {
        const { user_id } = req.params;
        const { message } = req.body;
        if (!message) return res.status(400).json({ error: 'message is required' });

        await pool.execute(
            'INSERT INTO chat_messages (user_id, message, is_admin, created_at) VALUES (?, ?, 1, NOW())',
            [user_id, message]
        );

        await pool.execute(
            'INSERT INTO alerts (user_id, title, message, type) VALUES (?, ?, ?, ?)',
            [user_id, 'New Message', 'You have a new message from support', 'chat']
        );

        return res.json({ success: true });
    } catch (err) {
        console.error('[admin/chat/send]', err);
        return res.status(500).json({ error: 'Failed to send message' });
    }
});

// ─── Withdrawals ─────────────────────────────────────────────────
router.get('/withdrawals', async (req, res) => {
    try {
        const [rows] = await pool.execute(`
            SELECT w.*, 
                   a.username as username, 
                   a.first_name as first_name, 
                   a.last_name as last_name 
            FROM withdrawals w 
            LEFT JOIN auth a ON CAST(w.user_id AS CHAR) = CAST(a.tg_id AS CHAR) 
            ORDER BY w.created_at DESC, w.id DESC
        `);
        return res.json({ success: true, withdrawals: rows });
    } catch (err) {
        console.error('[admin/withdrawals]', err);
        return res.status(500).json({ error: 'Failed to load withdrawals' });
    }
});

router.post('/withdrawals/approve', async (req, res) => {
    try {
        const { id } = req.body;
        if (!id) {
            return res.status(400).json({ error: 'Missing withdrawal ID' });
        }

        const conn = await pool.getConnection();
        try {
            await conn.beginTransaction();

            const [withdrawals] = await conn.execute('SELECT * FROM withdrawals WHERE id = ? FOR UPDATE', [id]);
            const w = withdrawals[0];

            if (!w) {
                await conn.rollback();
                conn.release();
                return res.status(404).json({ error: 'Withdrawal request not found' });
            }

            if (w.status === 'done') {
                await conn.rollback();
                conn.release();
                return res.status(400).json({ error: 'Withdrawal is already completed' });
            }

            // Update status to done
            await conn.execute('UPDATE withdrawals SET status = \'done\' WHERE id = ?', [id]);

            // Notify user
            await conn.execute(
                'INSERT INTO alerts (user_id, title, message, type) VALUES (?, ?, ?, \'success\')',
                [w.user_id, 'Withdrawal Done', `Your withdrawal request of ${parseFloat(w.amount).toFixed(2)} ETB has been marked as DONE and transferred to your bank account!`, 'success']
            );

            await conn.commit();
            conn.release();

            return res.json({ success: true });
        } catch (err) {
            await conn.rollback();
            conn.release();
            throw err;
        }
    } catch (err) {
        console.error('[admin/withdrawals/approve]', err);
        return res.status(500).json({ error: 'Failed to approve withdrawal' });
    }
});

// ─── ROUTE: /admin/finance-stats (GET) ───────────────────────────
router.get('/finance-stats', async (req, res) => {
    try {
        // 1. Revenues (completed deposits)
        const [[{ totalRevenue }]] = await pool.execute("SELECT COALESCE(SUM(amount), 0) as totalRevenue FROM deposits WHERE status IN ('completed', 'success')");
        const [[{ todayRevenue }]] = await pool.execute("SELECT COALESCE(SUM(amount), 0) as todayRevenue FROM deposits WHERE status IN ('completed', 'success') AND created_at >= CURDATE()");
        const [[{ weeklyRevenue }]] = await pool.execute("SELECT COALESCE(SUM(amount), 0) as weeklyRevenue FROM deposits WHERE status IN ('completed', 'success') AND created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)");
        const [[{ monthlyRevenue }]] = await pool.execute("SELECT COALESCE(SUM(amount), 0) as monthlyRevenue FROM deposits WHERE status IN ('completed', 'success') AND created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)");

        // Previous week's revenue (for growth %)
        const [[{ prevWeeklyRevenue }]] = await pool.execute(
            "SELECT COALESCE(SUM(amount), 0) as prevWeeklyRevenue FROM deposits WHERE status IN ('completed', 'success') AND created_at >= DATE_SUB(NOW(), INTERVAL 14 DAY) AND created_at < DATE_SUB(NOW(), INTERVAL 7 DAY)"
        );

        // 2. Withdrawals
        const [[{ totalWithdrawn }]] = await pool.execute("SELECT COALESCE(SUM(amount), 0) as totalWithdrawn FROM withdrawals WHERE status = 'done'");
        const [[{ todayWithdrawals }]] = await pool.execute("SELECT COALESCE(SUM(amount), 0) as todayWithdrawals FROM withdrawals WHERE status = 'done' AND created_at >= CURDATE()");
        const [[{ weeklyWithdrawals }]] = await pool.execute("SELECT COALESCE(SUM(amount), 0) as weeklyWithdrawals FROM withdrawals WHERE status = 'done' AND created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)");
        const [[{ monthlyWithdrawals }]] = await pool.execute("SELECT COALESCE(SUM(amount), 0) as monthlyWithdrawals FROM withdrawals WHERE status = 'done' AND created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)");
        const [[{ pendingWithdrawals }]] = await pool.execute("SELECT COALESCE(SUM(amount), 0) as pendingWithdrawals FROM withdrawals WHERE status = 'pending'");
        const [[{ totalWithdrawalsCount }]] = await pool.execute("SELECT COUNT(*) as totalWithdrawalsCount FROM withdrawals");
        const [[{ totalWithdrawalsSum }]] = await pool.execute("SELECT COALESCE(SUM(amount), 0) as totalWithdrawalsSum FROM withdrawals");

        // 3. Wallet / Withdrawable Balance
        const [[{ withdrawableBalance }]] = await pool.execute("SELECT COALESCE(SUM(balance), 0) as withdrawableBalance FROM auth");

        // 4. Paying Users
        const [[{ totalPayingUsers }]] = await pool.execute("SELECT COUNT(DISTINCT user_id) as totalPayingUsers FROM deposits WHERE status IN ('completed', 'success')");

        // 5. Provider Costs (estimate based on profit margin / custom rates)
        const [orders] = await pool.execute(`
            SELECT o.*, sc.profit_margin, sc.custom_rate 
            FROM orders o 
            LEFT JOIN service_custom sc ON o.service_id = sc.service_id
        `);

        let providerCosts = 0;
        orders.forEach(o => {
            const costVal = o.cost !== undefined && o.cost !== null ? o.cost : o.charge;
            const cost = costVal ? parseFloat(costVal) : 0;
            if (cost <= 0) return;

            const margin = o.profit_margin ? parseFloat(o.profit_margin) : 0;
            const customRate = o.custom_rate ? parseFloat(o.custom_rate) : null;

            if (margin > 0) {
                providerCosts += cost / (1 + margin / 100);
            } else if (customRate !== null && customRate > 0) {
                providerCosts += cost * 0.80; // default 20% margin for custom rates
            } else {
                providerCosts += cost / 1.15; // default 15% markup
            }
        });

        // 6. Growth calculation
        const thisWeek = parseFloat(weeklyRevenue);
        const prevWeek = parseFloat(prevWeeklyRevenue);
        let revenueGrowth = 0;
        if (prevWeek > 0) {
            revenueGrowth = ((thisWeek - prevWeek) / prevWeek) * 100;
        } else if (thisWeek > 0) {
            revenueGrowth = 100;
        }

        return res.json({
            success: true,
            totalRevenue: parseFloat(totalRevenue),
            todayRevenue: parseFloat(todayRevenue),
            weeklyRevenue: parseFloat(weeklyRevenue),
            monthlyRevenue: parseFloat(monthlyRevenue),
            totalWithdrawn: parseFloat(totalWithdrawn),
            todayWithdrawals: parseFloat(todayWithdrawals),
            weeklyWithdrawals: parseFloat(weeklyWithdrawals),
            monthlyWithdrawals: parseFloat(monthlyWithdrawals),
            withdrawableBalance: parseFloat(withdrawableBalance),
            pendingWithdrawals: parseFloat(pendingWithdrawals),
            totalWithdrawals: parseFloat(totalWithdrawalsSum),
            totalWithdrawalsCount: parseInt(totalWithdrawalsCount),
            totalPayingUsers: parseInt(totalPayingUsers),
            providerCosts: parseFloat(providerCosts.toFixed(2)),
            revenueGrowth: parseFloat(revenueGrowth.toFixed(1))
        });
    } catch (err) {
        console.error('[admin/finance-stats]', err);
        return res.status(500).json({ error: 'Failed to load finance stats' });
    }
});

// Helper to send Telegram message
async function sendTelegram(tgId, message, imageUrl) {
    const token = process.env.BOT_TOKEN || '8958935808:AAHIKPlmSFX5YhSMvIQuTUba9QC6QUes5xk';
    if (!token) {
        throw new Error('BOT_TOKEN is not configured');
    }

    const replyMarkup = {
        inline_keyboard: [
            [
                {
                    text: 'Open App 🎵',
                    web_app: {
                        url: 'https://musical-caramel-cae47e.netlify.app/'
                    }
                }
            ]
        ]
    };

    let url;
    let body;
    if (imageUrl) {
        url = `https://api.telegram.org/bot${token}/sendPhoto`;
        body = {
            chat_id: String(tgId),
            photo: imageUrl,
            parse_mode: 'HTML',
            reply_markup: replyMarkup
        };
        if (message) {
            body.caption = message;
        }
    } else {
        url = `https://api.telegram.org/bot${token}/sendMessage`;
        body = {
            chat_id: String(tgId),
            text: message || '',
            parse_mode: 'HTML',
            reply_markup: replyMarkup
        };
    }


    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    });

    if (!response.ok) {
        const errText = await response.text();
        throw new Error(`Telegram API Error: ${response.status} - ${errText}`);
    }

    const resJson = await response.json();
    if (!resJson.ok) {
        throw new Error(`Telegram API Error: ${resJson.description || 'Unknown error'}`);
    }

    return resJson;
}

// ─── Send Telegram Route ──────────────────────────────────────────
router.post('/send-telegram', async (req, res) => {
    try {
        const { target, message, imageUrl } = req.body;

        if (!message && !imageUrl) {
            return res.status(400).json({ error: 'Either message or imageUrl is required' });
        }

        if (!target) {
            return res.status(400).json({ error: 'Target is required' });
        }

        if (target === 'all') {
            // Broadcast to all unique users (grouped by tg_id to avoid sending duplicates)
            const [users] = await pool.execute(
                `SELECT tg_id, MAX(first_name) as first_name, MAX(username) as username FROM auth WHERE tg_id IS NOT NULL AND tg_id != '' GROUP BY tg_id`
            );

            const results = [];

            // Loop through users and send message
            for (const user of users) {
                const personalizedText = message || '';
                const firstName = user.first_name || 'User';
                const username = user.username ? `@${user.username}` : '';
                const displayName = `${firstName} ${username}`.trim() || `User ${user.tg_id}`;

                const finalMsg = personalizedText
                    .replace(/{name}/gi, firstName)
                    .replace(/{first_name}/gi, firstName);

                try {
                    await sendTelegram(user.tg_id, finalMsg, imageUrl);
                    results.push({
                        tg_id: user.tg_id,
                        name: displayName,
                        status: 'success'
                    });
                } catch (err) {
                    console.error(`Failed to send Telegram message to ${user.tg_id}:`, err.message);
                    results.push({
                        tg_id: user.tg_id,
                        name: displayName,
                        status: 'failed',
                        error: err.message
                    });
                }
            }

            return res.json({ success: true, results });
        } else {
            // Send to a single user
            // Get user's first name for personalization if target is a tg_id
            let personalizedText = message || '';
            try {
                const [rows] = await pool.execute('SELECT first_name FROM auth WHERE tg_id = ? LIMIT 1', [target]);
                if (rows.length > 0) {
                    const firstName = rows[0].first_name || 'User';
                    personalizedText = personalizedText
                        .replace(/{name}/gi, firstName)
                        .replace(/{first_name}/gi, firstName);
                }
            } catch (dbErr) {
                console.error('Failed to fetch user for personalization:', dbErr.message);
            }

            const tgRes = await sendTelegram(target, personalizedText, imageUrl);

            const [result] = await pool.execute(
                "INSERT INTO broadcasts (message, image_url, btn_text, btn_url, created_at) VALUES (?, ?, 'Open App 🎵', 'https://paxyoo.onrender.com/', NOW())",
                [message || '', imageUrl || null]
            );
            const broadcastId = result.insertId;

            if (tgRes && tgRes.ok && tgRes.result && tgRes.result.message_id) {
                await pool.execute(
                    'INSERT INTO broadcast_messages (broadcast_id, tg_id, telegram_message_id, status, error_message, created_at) VALUES (?, ?, ?, ?, ?, NOW())',
                    [broadcastId, target, tgRes.result.message_id, 'sent', null]
                );
            }

            return res.json({ success: true });
        }
    } catch (err) {
        console.error('[admin/send-telegram]', err);
        return res.status(500).json({ error: err.message || 'Failed to send Telegram message' });
    }
});

// Helper to send broadcast Telegram message
async function sendBroadcastMessage(tgId, message, imageUrl, btnText = 'Open App 🎵', btnUrl = 'https://paxyoo.onrender.com/') {
    const token = process.env.BOT_TOKEN || '8958935808:AAHIKPlmSFX5YhSMvIQuTUba9QC6QUes5xk';
    if (!token) {
        throw new Error('BOT_TOKEN is not configured');
    }

    const replyMarkup = {
        inline_keyboard: [
            [
                {
                    text: btnText || 'Open App 🎵',
                    web_app: {
                        url: btnUrl || 'https://paxyoo.onrender.com/'
                    }
                }
            ]
        ]
    };

    let url;
    let body;
    if (imageUrl) {
        url = `https://api.telegram.org/bot${token}/sendPhoto`;
        body = {
            chat_id: String(tgId),
            photo: imageUrl,
            parse_mode: 'HTML',
            reply_markup: replyMarkup
        };
        if (message) {
            body.caption = message;
        }
    } else {
        url = `https://api.telegram.org/bot${token}/sendMessage`;
        body = {
            chat_id: String(tgId),
            text: message || '',
            parse_mode: 'HTML',
            reply_markup: replyMarkup
        };
    }

    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    });

    if (!response.ok) {
        const errText = await response.text();
        throw new Error(`Telegram API Error: ${response.status} - ${errText}`);
    }

    const resJson = await response.json();
    if (!resJson.ok) {
        throw new Error(`Telegram API Error: ${resJson.description || 'Unknown error'}`);
    }

    return resJson;
}

// Helper to edit Telegram message
async function editTelegramMessage(tgId, messageId, newMessage, imageUrl, btnText = 'Open App 🎵', btnUrl = 'https://paxyoo.onrender.com/') {
    const token = process.env.BOT_TOKEN || '8958935808:AAHIKPlmSFX5YhSMvIQuTUba9QC6QUes5xk';
    if (!token) {
        throw new Error('BOT_TOKEN is not configured');
    }

    const replyMarkup = {
        inline_keyboard: [
            [
                {
                    text: btnText || 'Open App 🎵',
                    web_app: {
                        url: btnUrl || 'https://paxyoo.onrender.com/'
                    }
                }
            ]
        ]
    };

    let url;
    let body;
    if (imageUrl) {
        url = `https://api.telegram.org/bot${token}/editMessageCaption`;
        body = {
            chat_id: String(tgId),
            message_id: Number(messageId),
            caption: newMessage,
            parse_mode: 'HTML',
            reply_markup: replyMarkup
        };
    } else {
        url = `https://api.telegram.org/bot${token}/editMessageText`;
        body = {
            chat_id: String(tgId),
            message_id: Number(messageId),
            text: newMessage,
            parse_mode: 'HTML',
            reply_markup: replyMarkup
        };
    }

    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    });

    if (!response.ok) {
        const errText = await response.text();
        throw new Error(`Telegram API Error: ${response.status} - ${errText}`);
    }

    const resJson = await response.json();
    if (!resJson.ok) {
        throw new Error(`Telegram API Error: ${resJson.description || 'Unknown error'}`);
    }

    return resJson;
}

// Helper to delete Telegram message
async function deleteTelegramMessage(tgId, messageId) {
    const token = process.env.BOT_TOKEN || '8958935808:AAHIKPlmSFX5YhSMvIQuTUba9QC6QUes5xk';
    if (!token) {
        throw new Error('BOT_TOKEN is not configured');
    }

    const url = `https://api.telegram.org/bot${token}/deleteMessage`;
    const body = {
        chat_id: String(tgId),
        message_id: Number(messageId)
    };

    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    });

    return await response.json();
}

// Route to get broadcasts list
router.get('/broadcasts', async (req, res) => {
    try {
        const [rows] = await pool.execute(`
            SELECT b.*, 
                   (SELECT COUNT(*) FROM broadcast_messages bm WHERE bm.broadcast_id = b.id AND bm.status = 'sent') as sent_count,
                   (SELECT COUNT(*) FROM broadcast_messages bm WHERE bm.broadcast_id = b.id AND bm.status = 'failed') as failed_count
            FROM broadcasts b
            ORDER BY b.created_at DESC
        `);
        return res.json(rows);
    } catch (err) {
        console.error('[admin/broadcasts GET]', err);
        return res.status(500).json({ error: 'Failed to load broadcasts' });
    }
});

// Route to create a broadcast
router.post('/broadcasts', async (req, res) => {
    try {
        const { message, imageUrl, btnText, btnUrl } = req.body;
        if (!message && !imageUrl) {
            return res.status(400).json({ error: 'Either message or imageUrl is required' });
        }

        const bText = btnText || 'Open App 🎵';
        const bUrl = btnUrl || 'https://paxyoo.onrender.com/';

        const [result] = await pool.execute(
            'INSERT INTO broadcasts (message, image_url, btn_text, btn_url, created_at) VALUES (?, ?, ?, ?, NOW())',
            [message || '', imageUrl || null, bText, bUrl]
        );
        const broadcastId = result.insertId;

        // Group by tg_id so we send exactly ONE message per unique Telegram user
        const [users] = await pool.execute(
            `SELECT tg_id, MAX(first_name) as first_name FROM auth WHERE tg_id IS NOT NULL AND tg_id != '' GROUP BY tg_id`
        );

        // Return instant HTTP 200 response to admin panel (avoids gateway timeout)
        res.json({
            success: true,
            broadcast_id: broadcastId,
            total_target_users: users.length,
            message: 'Broadcast initiated successfully'
        });

        // Background asynchronous sender loop
        (async () => {
            for (const user of users) {
                let personalizedText = message || '';
                const firstName = user.first_name || 'User';
                personalizedText = personalizedText
                    .replace(/{name}/gi, firstName)
                    .replace(/{first_name}/gi, firstName);

                try {
                    const tgRes = await sendBroadcastMessage(user.tg_id, personalizedText, imageUrl, bText, bUrl);
                    if (tgRes && tgRes.ok && tgRes.result && tgRes.result.message_id) {
                        const msgId = tgRes.result.message_id;
                        await pool.execute(
                            'INSERT INTO broadcast_messages (broadcast_id, tg_id, telegram_message_id, status, error_message, created_at) VALUES (?, ?, ?, ?, ?, NOW())',
                            [broadcastId, user.tg_id, msgId, 'sent', null]
                        );
                    } else {
                        await pool.execute(
                            'INSERT INTO broadcast_messages (broadcast_id, tg_id, telegram_message_id, status, error_message, created_at) VALUES (?, ?, ?, ?, ?, NOW())',
                            [broadcastId, user.tg_id, 0, 'failed', 'Invalid Telegram response']
                        );
                    }
                } catch (err) {
                    await pool.execute(
                        'INSERT INTO broadcast_messages (broadcast_id, tg_id, telegram_message_id, status, error_message, created_at) VALUES (?, ?, ?, ?, ?, NOW())',
                        [broadcastId, user.tg_id, 0, 'failed', err.message]
                    );
                }
            }
        })().catch(err => console.error('[broadcast background task error]', err));

    } catch (err) {
        console.error('[admin/broadcasts POST]', err);
        return res.status(500).json({ error: 'Failed to create broadcast: ' + err.message });
    }
});

// Route to edit a broadcast
router.put('/broadcasts/:id', async (req, res) => {
    try {
        const broadcastId = req.params.id;
        const { message, imageUrl, btnText, btnUrl } = req.body;

        const bText = btnText || 'Open App 🎵';
        const bUrl = btnUrl || 'https://musical-caramel-cae47e.netlify.app/';

        await pool.execute(
            'UPDATE broadcasts SET message = ?, image_url = ?, btn_text = ?, btn_url = ? WHERE id = ?',
            [message || '', imageUrl || null, bText, bUrl, broadcastId]
        );

        const [messages] = await pool.execute(
            "SELECT tg_id, telegram_message_id, custom_message FROM broadcast_messages WHERE broadcast_id = ? AND status = 'sent'",
            [broadcastId]
        );

        let updatedCount = 0;
        let failedCount = 0;

        for (const msg of messages) {
            try {
                const [uRows] = await pool.execute('SELECT first_name FROM auth WHERE tg_id = ? LIMIT 1', [msg.tg_id]);
                const firstName = uRows.length > 0 ? (uRows[0].first_name || 'User') : 'User';

                const textToEdit = msg.custom_message || message || '';

                const personalizedText = textToEdit
                    .replace(/{name}/gi, firstName)
                    .replace(/{first_name}/gi, firstName);

                await editTelegramMessage(msg.tg_id, msg.telegram_message_id, personalizedText, imageUrl, bText, bUrl);
                updatedCount++;
            } catch (err) {
                failedCount++;
            }
        }

        return res.json({
            success: true,
            updated_count: updatedCount,
            failed_count: failedCount
        });
    } catch (err) {
        console.error('[admin/broadcasts PUT]', err);
        return res.status(500).json({ error: 'Failed to update broadcast' });
    }
});

// Route to delete a broadcast
router.delete('/broadcasts/:id', async (req, res) => {
    try {
        const broadcastId = req.params.id;

        const [messages] = await pool.execute(
            "SELECT tg_id, telegram_message_id FROM broadcast_messages WHERE broadcast_id = ? AND status = 'sent'",
            [broadcastId]
        );

        let deletedCount = 0;
        let failedCount = 0;

        for (const msg of messages) {
            try {
                await deleteTelegramMessage(msg.tg_id, msg.telegram_message_id);
                deletedCount++;
            } catch (err) {
                failedCount++;
            }
        }

        await pool.execute('DELETE FROM broadcasts WHERE id = ?', [broadcastId]);

        return res.json({
            success: true,
            deleted_count: deletedCount,
            failed_count: failedCount
        });
    } catch (err) {
        console.error('[admin/broadcasts DELETE]', err);
        return res.status(500).json({ error: 'Failed to delete broadcast' });
    }
});

// Route to list messages sent for a specific broadcast
router.get('/broadcasts/:id/messages', async (req, res) => {
    try {
        const broadcastId = req.params.id;
        const [rows] = await pool.execute(`
            SELECT bm.*, 
                   MAX(a.first_name) as first_name, 
                   MAX(a.username) as username 
            FROM broadcast_messages bm
            LEFT JOIN auth a ON CAST(bm.tg_id AS CHAR) = CAST(a.tg_id AS CHAR)
            WHERE bm.broadcast_id = ?
            GROUP BY bm.id
            ORDER BY bm.created_at ASC, bm.id ASC
        `, [broadcastId]);
        return res.json(rows);
    } catch (err) {
        console.error('[admin/broadcasts/:id/messages GET]', err);
        return res.status(500).json({ error: 'Failed to load broadcast messages: ' + err.message });
    }
});

// Route to update a specific sent message
router.put('/broadcasts/messages/:msg_id', async (req, res) => {
    try {
        const msgId = req.params.msg_id;
        const { message, imageUrl } = req.body;

        const [records] = await pool.execute(`
            SELECT bm.*, b.btn_text, b.btn_url 
            FROM broadcast_messages bm
            JOIN broadcasts b ON bm.broadcast_id = b.id
            WHERE bm.id = ? AND bm.status = 'sent'
        `, [msgId]);
        const msgRecord = records[0];

        if (!msgRecord) {
            return res.status(404).json({ error: 'Sent message record not found or already failed' });
        }

        await editTelegramMessage(
            msgRecord.tg_id,
            msgRecord.telegram_message_id,
            message,
            imageUrl,
            msgRecord.btn_text,
            msgRecord.btn_url
        );

        await pool.execute('UPDATE broadcast_messages SET custom_message = ? WHERE id = ?', [message, msgId]);

        return res.json({ success: true });
    } catch (err) {
        console.error('[admin/broadcasts/messages/:msg_id PUT]', err);
        return res.status(500).json({ error: 'Failed to update user message' });
    }
});

// Route to delete a specific sent message
router.delete('/broadcasts/messages/:msg_id', async (req, res) => {
    try {
        const msgId = req.params.msg_id;

        const [records] = await pool.execute(
            "SELECT tg_id, telegram_message_id FROM broadcast_messages WHERE id = ? AND status = 'sent'",
            [msgId]
        );
        const msgRecord = records[0];

        if (msgRecord) {
            await deleteTelegramMessage(msgRecord.tg_id, msgRecord.telegram_message_id);
        }

        await pool.execute('DELETE FROM broadcast_messages WHERE id = ?', [msgId]);

        return res.json({ success: true });
    } catch (err) {
        console.error('[admin/broadcasts/messages/:msg_id DELETE]', err);
        return res.status(500).json({ error: 'Failed to delete user message' });
    }
});

export default router;
