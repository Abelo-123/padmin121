import pool from './config/database.js';

async function check() {
    console.log('Testing queries directly using pool in server config:');
    try {
        console.log('\n--- 1. Testing Dashboard Queries ---');
        const [[{ totalUsers }]] = await pool.execute('SELECT COUNT(*) as totalUsers FROM auth');
        console.log('  totalUsers:', totalUsers);

        const [[{ totalOrders }]] = await pool.execute('SELECT COUNT(*) as totalOrders FROM orders');
        console.log('  totalOrders:', totalOrders);

        const [[{ totalDeposits }]] = await pool.execute("SELECT COUNT(*) as totalDeposits FROM deposits WHERE status IN ('completed', 'success')");
        console.log('  totalDeposits:', totalDeposits);

        const [[{ totalRevenue }]] = await pool.execute("SELECT COALESCE(SUM(amount), 0) as totalRevenue FROM deposits WHERE status IN ('completed', 'success')");
        console.log('  totalRevenue:', totalRevenue);

        console.log('  Testing Dashboard JOIN orders:');
        const [recentOrders] = await pool.execute(`
            SELECT o.*, 
                   a.username as username, 
                   a.first_name as first_name 
            FROM orders o 
            LEFT JOIN auth a ON CAST(o.user_id AS CHAR) = CAST(a.tg_id AS CHAR) 
            ORDER BY o.created_at DESC, o.id DESC LIMIT 10
        `);
        console.log('  recentOrders count:', recentOrders.length);

        console.log('  Testing Dashboard JOIN deposits:');
        const [recentDeposits] = await pool.execute(`
            SELECT d.*, 
                   a.username as username, 
                   a.first_name as first_name 
            FROM deposits d 
            LEFT JOIN auth a ON CAST(d.user_id AS CHAR) = CAST(a.tg_id AS CHAR) 
            ORDER BY d.created_at DESC, d.id DESC LIMIT 10
        `);
        console.log('  recentDeposits count:', recentDeposits.length);

        console.log('\n--- 2. Testing Orders List Queries ---');
        const limit = 5, offset = 0;
        const [[{ total: ordersTotal }]] = await pool.execute(
            `SELECT COUNT(DISTINCT o.id) as total FROM orders o LEFT JOIN auth a ON CAST(o.user_id AS CHAR) = CAST(a.tg_id AS CHAR)`
        );
        console.log('  ordersTotal:', ordersTotal);

        const [ordersList] = await pool.execute(
            `SELECT o.*, 
                    a.username as username, 
                    a.first_name as first_name 
             FROM orders o 
             LEFT JOIN auth a ON CAST(o.user_id AS CHAR) = CAST(a.tg_id AS CHAR) 
             ORDER BY o.created_at DESC, o.id DESC LIMIT ? OFFSET ?`,
            [String(limit), String(offset)]
        );
        console.log('  ordersList count:', ordersList.length);

        console.log('\n--- 3. Testing Deposits List Queries ---');
        const [[{ total: depositsTotal }]] = await pool.execute(
            `SELECT COUNT(DISTINCT d.id) as total FROM deposits d LEFT JOIN auth a ON CAST(d.user_id AS CHAR) = CAST(a.tg_id AS CHAR)`
        );
        console.log('  depositsTotal:', depositsTotal);

        const [depositsList] = await pool.execute(
            `SELECT d.*, 
                    a.username as username, 
                    a.first_name as first_name 
             FROM deposits d 
             LEFT JOIN auth a ON CAST(d.user_id AS CHAR) = CAST(a.tg_id AS CHAR) 
             ORDER BY d.created_at DESC, d.id DESC LIMIT ? OFFSET ?`,
            [String(limit), String(offset)]
        );
        console.log('  depositsList count:', depositsList.length);

        console.log('\n🎉 ALL QUERIES EXECUTED CLEANLY!');
    } catch (err) {
        console.error('❌ SQL EXCEPTION:', err);
    }
    process.exit();
}
check();
