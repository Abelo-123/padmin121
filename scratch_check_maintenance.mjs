import mysql from 'mysql2/promise';

const connection = await mysql.createConnection({
    host: 'mysql-257083c1-abatejohannes-ad20.d.aivencloud.com',
    port: 26020,
    user: 'avnadmin',
    password: 'AVNS_D2aSzhI2ObVlQ5HIOw2',
    database: 'defaultdb'
});

const [rows] = await connection.query(
    "SELECT setting_key, setting_value FROM settings WHERE setting_key = 'maintenance_mode'"
);
console.log('LIVE maintenance_mode rows:', JSON.stringify(rows, null, 2));

const [allSettings] = await connection.query("SELECT setting_key, setting_value FROM settings ORDER BY setting_key");
console.log('\nALL settings:');
allSettings.forEach(r => console.log(`  ${r.setting_key} = ${r.setting_value}`));

await connection.end();
