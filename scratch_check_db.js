import pool from './config/database.js';

async function fullVerification() {
    console.log('=== Step 1: Testing reseller_withdrawal_requests creation & query ===');
    try {
        await pool.execute(`
            CREATE TABLE IF NOT EXISTS reseller_withdrawal_requests (
                id INT AUTO_INCREMENT PRIMARY KEY,
                reseller_id VARCHAR(100) NOT NULL,
                local_id INT DEFAULT NULL,
                amount DECIMAL(12,2) NOT NULL,
                bank_name VARCHAR(255) NOT NULL,
                account_number VARCHAR(255) NOT NULL,
                account_name VARCHAR(255) DEFAULT '',
                callback_url VARCHAR(500) DEFAULT '',
                status VARCHAR(50) DEFAULT 'pending',
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                sent_at DATETIME DEFAULT NULL
            )
        `);
        console.log('✅ Created/Verified table reseller_withdrawal_requests!');

        const [rows] = await pool.execute('SELECT * FROM reseller_withdrawal_requests ORDER BY created_at DESC');
        console.log(`✅ reseller_withdrawal_requests query SUCCESS! Returned ${rows.length} rows.`);
    } catch (err) {
        console.error('❌ reseller_withdrawal_requests Error:', err.message);
    }

    console.log('\n=== Step 2: Testing getServices.js SQL Queries ===');
    try {
        const [topRows] = await pool.execute(
            "SELECT setting_value FROM settings WHERE setting_key = 'top_services_ids'"
        );
        console.log('✅ top_services_ids query SUCCESS! Count:', topRows.length);

        const [rateRows] = await pool.execute(
            "SELECT setting_value FROM settings WHERE setting_key = 'rate_multiplier'"
        );
        console.log('✅ rate_multiplier query SUCCESS! Value:', rateRows[0]?.setting_value);

        const [minRows] = await pool.execute(
            "SELECT setting_key, setting_value FROM settings WHERE setting_key IN ('rate_multiplier', 'min_rate_multiplier')"
        );
        console.log('✅ min-multiplier query SUCCESS! Count:', minRows.length);
    } catch (err) {
        console.error('❌ SQL Query Error:', err.message);
    }

    process.exit();
}

fullVerification();
