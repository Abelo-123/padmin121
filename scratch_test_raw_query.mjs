import mysql from 'mysql2/promise';

const dbConfig = {
    host: 'mysql-257083c1-abatejohannes-ad20.d.aivencloud.com',
    port: 26020,
    user: 'avnadmin',
    password: 'AVNS_D2aSzhI2ObVlQ5HIOw2',
    database: 'defaultdb',
    ssl: { rejectUnauthorized: false }
};

async function testRawQueries() {
    console.log('Connecting to database...');
    const conn = await mysql.createConnection(dbConfig);
    
    const key = 'rate_multiplier';
    const valStr = '55';

    console.log('Query 1: UPDATE settings SET setting_value = ? WHERE setting_key = ?');
    try {
        const [r1] = await conn.execute('UPDATE settings SET setting_value = ? WHERE setting_key = ?', [valStr, key]);
        console.log('r1 success:', r1);
    } catch (e) {
        console.error('r1 error:', e.message);
    }

    console.log('\nQuery 2: UPDATE settings SET setting_value = ? WHERE setting_key IN (\'rate_multiplier\', \'min_rate_multiplier\')');
    try {
        const [r2] = await conn.execute("UPDATE settings SET setting_value = ? WHERE setting_key IN ('rate_multiplier', 'min_rate_multiplier')", [valStr]);
        console.log('r2 success:', r2);
    } catch (e) {
        console.error('r2 error:', e.message);
    }

    console.log('\nQuery 3: INSERT INTO settings (setting_key, setting_value) VALUES (\'rate_multiplier\', ?) ON DUPLICATE KEY UPDATE setting_value = ?');
    try {
        const [r3] = await conn.execute("INSERT INTO settings (setting_key, setting_value) VALUES ('rate_multiplier', ?) ON DUPLICATE KEY UPDATE setting_value = ?", [valStr, valStr]);
        console.log('r3 success:', r3);
    } catch (e) {
        console.error('r3 error:', e.message);
    }

    await conn.end();
}

testRawQueries().catch(err => console.error(err));
