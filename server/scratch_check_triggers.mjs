import mysql from 'mysql2/promise';

const dbConfig = {
    host: 'mysql-257083c1-abatejohannes-ad20.d.aivencloud.com',
    port: 26020,
    user: 'avnadmin',
    password: 'AVNS_D2aSzhI2ObVlQ5HIOw2',
    database: 'defaultdb',
    ssl: { rejectUnauthorized: false }
};

async function checkDatabaseTriggers() {
    console.log('Connecting to database...');
    const conn = await mysql.createConnection(dbConfig);
    
    console.log('\n--- SHOW CREATE TABLE settings ---');
    const [createTbl] = await conn.query('SHOW CREATE TABLE settings');
    console.log(createTbl[0]['Create Table']);

    console.log('\n--- SHOW TRIGGERS LIKE settings ---');
    const [triggers] = await conn.query("SHOW TRIGGERS LIKE 'settings'");
    console.log(JSON.stringify(triggers, null, 2));

    console.log('\n--- ALL TRIGGERS IN DATABASE ---');
    const [allTriggers] = await conn.query('SHOW TRIGGERS');
    console.log(JSON.stringify(allTriggers, null, 2));

    await conn.end();
}

checkDatabaseTriggers().catch(err => console.error(err));
