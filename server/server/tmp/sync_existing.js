import mysql from 'mysql2/promise';

const joadminConfig = {
    host: 'mysql-257083c1-abatejohannes-ad20.d.aivencloud.com',
    port: 26020,
    user: 'avnadmin',
    password: 'AVNS_D2aSzhI2ObVlQ5HIOw2',
    database: 'defaultdb',
    ssl: { rejectUnauthorized: false }
};

const primoraConfig = {
    host: 'mysql-26a3dade-abeloabate01-075b.i.aivencloud.com',
    port: 19851,
    user: 'avnadmin',
    password: 'AVNS_ZsIeB4NQCQmJwVh7c2Q',
    database: 'defaultdb',
    ssl: { rejectUnauthorized: false }
};

async function syncExistingRequest() {
    console.log('=== Step 1: Reading pending withdrawal from Primora DB ===');
    let primoraWithdrawals = [];
    try {
        const connP = await mysql.createConnection(primoraConfig);
        const [rows] = await connP.execute(
            "SELECT * FROM admin_withdrawals WHERE status = 'pending' ORDER BY id DESC"
        );
        primoraWithdrawals = rows;
        console.log(`Found ${rows.length} pending withdrawal(s) in Primora DB:`, rows);
        await connP.end();
    } catch (e) {
        console.error('Error connecting to Primora DB:', e.message);
    }

    console.log('\n=== Step 2: Ensuring reseller_withdrawal_requests table exists on Joadmin DB ===');
    try {
        const connJ = await mysql.createConnection(joadminConfig);
        
        await connJ.execute(`
            CREATE TABLE IF NOT EXISTS reseller_withdrawal_requests (
                id INT AUTO_INCREMENT PRIMARY KEY,
                reseller_id VARCHAR(100) NOT NULL,
                local_id INT DEFAULT NULL,
                amount DECIMAL(10, 2) NOT NULL,
                bank_name VARCHAR(255) NOT NULL,
                account_number VARCHAR(255) NOT NULL,
                account_name VARCHAR(255),
                callback_url VARCHAR(512),
                status VARCHAR(50) DEFAULT 'pending',
                sent_at DATETIME DEFAULT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
        `);
        console.log('reseller_withdrawal_requests table verified/created.');

        // Insert pending withdrawals into Joadmin DB
        for (const w of primoraWithdrawals) {
            const [existing] = await connJ.execute(
                'SELECT id FROM reseller_withdrawal_requests WHERE reseller_id = ? AND local_id = ? LIMIT 1',
                ['primore', w.id]
            );
            if (existing.length === 0) {
                const [res] = await connJ.execute(
                    `INSERT INTO reseller_withdrawal_requests 
                     (reseller_id, local_id, amount, bank_name, account_number, account_name, callback_url, status, created_at)
                     VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', ?)`,
                    [
                        'primore',
                        w.id,
                        w.amount,
                        w.bank_name,
                        w.account_number,
                        w.account_name || '',
                        'https://primore-admin-server.onrender.com/api/admin/reseller/withdrawal/confirm',
                        w.created_at || new Date()
                    ]
                );
                console.log(`Successfully inserted withdrawal #${w.id} (${w.amount} ETB) into Joadmin DB as request #${res.insertId}`);
                
                // Update Primora DB with joadmin_request_id
                try {
                    const connP2 = await mysql.createConnection(primoraConfig);
                    await connP2.execute('UPDATE admin_withdrawals SET joadmin_request_id = ? WHERE id = ?', [res.insertId, w.id]);
                    console.log(`Updated Primora DB with joadmin_request_id = ${res.insertId}`);
                    await connP2.end();
                } catch (err) {
                    console.error('Failed updating Primora DB:', err.message);
                }
            } else {
                console.log(`Withdrawal #${w.id} already exists in Joadmin DB as request #${existing[0].id}`);
            }
        }

        // Show all reseller withdrawal requests currently in Joadmin DB
        const [allJ] = await connJ.execute('SELECT * FROM reseller_withdrawal_requests ORDER BY id DESC');
        console.log('\nCurrent reseller_withdrawal_requests in Joadmin DB:', allJ);

        await connJ.end();
    } catch (e) {
        console.error('Error connecting to Joadmin DB:', e.message);
    }
}

syncExistingRequest();
