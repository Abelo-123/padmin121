/**
 * Admin Routes — Paxyo Admin Panel Backend
 *
 * Provides JWT-like token auth and CRUD endpoints for:
 * - Dashboard statistics
 * - User management (list, balance, role)
 * - Order history (all users)
 * - Deposit history (all users)
 * - Settings management
 */
import { Router } from 'express';
import pool from '../config/database.js';

const router = Router();

// ─── Dashboard ──────────────────────────────────────────────────
router.get('/dashboard', async (req, res) => {
    try {
        const [[{ totalUsers }]] = await pool.execute('SELECT COUNT(*) as totalUsers FROM auth');
        const [[{ totalOrders }]] = await pool.execute('SELECT COUNT(*) as totalOrders FROM orders');
        const [[{ totalDeposits }]] = await pool.execute("SELECT COUNT(*) as totalDeposits FROM deposits WHERE status IN ('completed', 'success')");
        const [[{ totalRevenue }]] = await pool.execute("SELECT COALESCE(SUM(amount), 0) as totalRevenue FROM deposits WHERE status IN ('completed', 'success')");

        const [recentOrders] = await pool.execute(`
            SELECT o.*, a.username, a.first_name 
            FROM orders o 
            LEFT JOIN auth a ON o.user_id = a.tg_id 
            ORDER BY o.created_at DESC LIMIT 10
        `);

        const [rawRecentDeposits] = await pool.execute(`
            SELECT d.*, 
                   MAX(a.username) as username, 
                   MAX(a.first_name) as first_name 
            FROM deposits d 
            LEFT JOIN auth a ON CAST(d.user_id AS CHAR) = CAST(a.tg_id AS CHAR) 
            WHERE (d.bot_id LIKE '%8958935808%' OR d.bot_id = '' OR d.bot_id IS NULL)
            GROUP BY d.id 
            ORDER BY d.created_at DESC, d.id DESC LIMIT 10
        `);

        const recentDeposits = rawRecentDeposits.map(dep => ({
            ...dep,
            id: Number(dep.id),
            amount: parseFloat(dep.amount) || 0,
            user_id: String(dep.user_id)
        }));

        return res.json({
            totalUsers: Number(totalUsers),
            totalOrders: Number(totalOrders),
            totalDeposits: Number(totalDeposits),
            totalRevenue: Number(totalRevenue),
            recentOrders,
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

        let whereClause = 'WHERE 1=1';
        let params = [];

        if (search) {
            whereClause += ' AND (o.user_id LIKE ? OR a.username LIKE ? OR a.first_name LIKE ? OR o.target_link LIKE ?)';
            const s = `%${search}%`;
            params.push(s, s, s, s);
        }

        if (status) {
            whereClause += ' AND o.status = ?';
            params.push(status);
        }

        const [[{ total }]] = await pool.execute(
            `SELECT COUNT(DISTINCT o.id) as total FROM orders o LEFT JOIN auth a ON CAST(o.user_id AS CHAR) = CAST(a.tg_id AS CHAR) ${whereClause}`, params
        );

        const [orders] = await pool.execute(
            `SELECT o.*, 
                    MAX(a.username) as username, 
                    MAX(a.first_name) as first_name 
             FROM orders o 
             LEFT JOIN auth a ON CAST(o.user_id AS CHAR) = CAST(a.tg_id AS CHAR) 
             ${whereClause} 
             GROUP BY o.id 
             ORDER BY o.created_at DESC, o.id DESC LIMIT ? OFFSET ?`,
            [...params, String(limit), String(offset)]
        );

        return res.json({ orders, total: Number(total) });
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

        let whereClause = "WHERE (d.bot_id LIKE '%8958935808%' OR d.bot_id = '' OR d.bot_id IS NULL)";
        let params = [];

        if (search) {
            whereClause += ' AND (d.user_id LIKE ? OR a.username LIKE ? OR a.first_name LIKE ? OR d.tx_ref LIKE ?)';
            const s = `%${search}%`;
            params.push(s, s, s, s);
        }

        if (status) {
            if (status === 'completed' || status === 'success') {
                whereClause += " AND d.status IN ('completed', 'success')";
            } else if (status === 'failed' || status === 'cancelled' || status === 'canceled') {
                whereClause += " AND d.status IN ('failed', 'cancelled', 'canceled', 'expired')";
            } else {
                whereClause += ' AND d.status = ?';
                params.push(status);
            }
        }

        const [[{ total }]] = await pool.execute(
            `SELECT COUNT(DISTINCT d.id) as total FROM deposits d LEFT JOIN auth a ON CAST(d.user_id AS CHAR) = CAST(a.tg_id AS CHAR) ${whereClause}`, params
        );

        const [deposits] = await pool.execute(
            `SELECT d.*, 
                    MAX(a.username) as username, 
                    MAX(a.first_name) as first_name 
             FROM deposits d 
             LEFT JOIN auth a ON CAST(d.user_id AS CHAR) = CAST(a.tg_id AS CHAR) 
             ${whereClause} 
             GROUP BY d.id 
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

// ─── Settings ───────────────────────────────────────────────────
router.get('/settings', async (req, res) => {
    try {
        const botId = process.env.BOT_ID || (process.env.BOT_TOKEN ? process.env.BOT_TOKEN.split(':')[0] : '8958935808');
        const [rows] = await pool.execute(
            'SELECT setting_key, setting_value FROM settings WHERE bot_id = ? OR bot_id = "" OR bot_id IS NULL ORDER BY (CASE WHEN bot_id = ? THEN 1 ELSE 2 END)',
            [botId, botId]
        );
        const settings = {};
        rows.forEach(r => { settings[r.setting_key] = r.setting_value; });

        return res.json({
            rate_multiplier: settings.rate_multiplier || '55',
            min_rate_multiplier: settings.min_rate_multiplier || '55',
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

        const botId = process.env.BOT_ID || (process.env.BOT_TOKEN ? process.env.BOT_TOKEN.split(':')[0] : '8958935808');

        // Upsert: INSERT ... ON DUPLICATE KEY UPDATE with bot_id
        await pool.execute(
            'INSERT INTO settings (setting_key, bot_id, setting_value) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
            [key, botId, value, value]
        );

        return res.json({ success: true });
    } catch (err) {
        console.error('[admin/settings]', err);
        return res.status(500).json({ error: 'Failed to update setting', details: err.message });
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
            SELECT w.*, a.username, a.first_name, a.last_name 
            FROM withdrawals w 
            LEFT JOIN auth a ON w.user_id = a.tg_id 
            ORDER BY w.created_at DESC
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

export default router;
