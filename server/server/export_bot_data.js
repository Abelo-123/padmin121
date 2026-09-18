/**
 * Database Exporter for Specific Bot ID
 *
 * Usage:
 *   node export_bot_data.js [BOT_ID]
 *
 * Example:
 *   node export_bot_data.js 8594430079
 */

import fs from 'fs';
import path from 'path';
import mysql from 'mysql2/promise';
import 'dotenv/config';

const TARGET_BOT_ID = process.argv[2] || '8594430079';
const OUTPUT_FILE = `bot_${TARGET_BOT_ID}_export.sql`;

console.log(`=======================================================`);
console.log(`🚀 Starting Database Export for BOT_ID: ${TARGET_BOT_ID}`);
console.log(`=======================================================`);

// DB Connection Config
const dbConfig = {
    host: process.env.DB_HOST || 'mysql-257083c1-abatejohannes-ad20.d.aivencloud.com',
    user: process.env.DB_USER || 'avnadmin',
    password: process.env.DB_PASS || 'AVNS_D2aSzhI2ObVlQ5HIOw2',
    database: process.env.DB_NAME || 'defaultdb',
    port: parseInt(process.env.DB_PORT || '26020', 10),
    ssl: { rejectUnauthorized: false }
};

/**
 * Escapes SQL values safely.
 */
function escapeSqlValue(val) {
    if (val === null || val === undefined) return 'NULL';
    if (typeof val === 'number') return val;
    if (typeof val === 'boolean') return val ? 1 : 0;
    if (val instanceof Date) return `'${val.toISOString().slice(0, 19).replace('T', ' ')}'`;
    if (typeof val === 'object') return `'${JSON.stringify(val).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
    
    // String escaping
    const escaped = String(val)
        .replace(/\\/g, '\\\\')
        .replace(/'/g, "\\'")
        .replace(/\0/g, '\\0')
        .replace(/\n/g, '\\n')
        .replace(/\r/g, '\\r')
        .replace(/\x1a/g, '\\Z');
    return `'${escaped}'`;
}

async function exportBotData() {
    let pool;
    try {
        pool = mysql.createPool(dbConfig);
        const conn = await pool.getConnection();
        console.log(`✅ Connected to MySQL Database [${dbConfig.database}] on [${dbConfig.host}]`);

        // Fetch all tables in database
        const [tables] = await conn.execute('SHOW TABLES');
        const dbNameKey = Object.keys(tables[0])[0];
        const tableNames = tables.map(t => t[dbNameKey]);

        console.log(`🔍 Found ${tableNames.length} tables in database.\n`);

        let sqlOutput = [];
        sqlOutput.push(`-- ========================================================`);
        sqlOutput.push(`-- DEDICATED DATABASE EXPORT FOR BOT_ID: ${TARGET_BOT_ID}`);
        sqlOutput.push(`-- Generated at: ${new Date().toISOString()}`);
        sqlOutput.push(`-- Source Database: ${dbConfig.database} @ ${dbConfig.host}`);
        sqlOutput.push(`-- ========================================================\n`);
        sqlOutput.push(`SET FOREIGN_KEY_CHECKS = 0;\n`);

        let totalExportedRows = 0;
        let tableSummary = [];

        for (const tableName of tableNames) {
            // Check table schema and columns
            const [columns] = await conn.execute(`SHOW COLUMNS FROM \`${tableName}\``);
            const columnNames = columns.map(c => c.Field);
            const hasBotIdColumn = columnNames.includes('bot_id');

            // Fetch table DDL structure
            const [[ddlRow]] = await conn.execute(`SHOW CREATE TABLE \`${tableName}\``);
            const createTableSql = ddlRow['Create Table'] || ddlRow['Create View'];

            sqlOutput.push(`-- --------------------------------------------------------`);
            sqlOutput.push(`-- Table structure & data for: \`${tableName}\``);
            sqlOutput.push(`-- --------------------------------------------------------`);
            sqlOutput.push(`DROP TABLE IF EXISTS \`${tableName}\`;`);
            sqlOutput.push(`${createTableSql};\n`);

            let rows = [];
            if (hasBotIdColumn) {
                // Table has bot_id column: Filter strictly by TARGET_BOT_ID
                const [filteredRows] = await conn.execute(
                    `SELECT * FROM \`${tableName}\` WHERE bot_id = ?`,
                    [TARGET_BOT_ID]
                );
                rows = filteredRows;
                console.log(`📦 Table \`${tableName}\` (bot_id column present) -> Exporting ${rows.length} rows for bot ${TARGET_BOT_ID}`);
            } else {
                // Table is global/lookup (e.g. services, service_custom)
                const [allRows] = await conn.execute(`SELECT * FROM \`${tableName}\``);
                rows = allRows;
                console.log(`🌐 Table \`${tableName}\` (global/lookup table) -> Exporting ${rows.length} rows`);
            }

            tableSummary.push({ table: tableName, hasBotId: hasBotIdColumn, rowCount: rows.length });
            totalExportedRows += rows.length;

            if (rows.length > 0) {
                const colsFormatted = columnNames.map(c => `\`${c}\``).join(', ');
                for (const row of rows) {
                    const valuesFormatted = columnNames.map(col => escapeSqlValue(row[col])).join(', ');
                    sqlOutput.push(`INSERT INTO \`${tableName}\` (${colsFormatted}) VALUES (${valuesFormatted});`);
                }
                sqlOutput.push('');
            }
        }

        sqlOutput.push(`SET FOREIGN_KEY_CHECKS = 1;`);
        sqlOutput.push(`-- Export completed successfully. Total rows exported: ${totalExportedRows}`);

        // Write SQL file to disk
        const outputPath = path.join(process.cwd(), OUTPUT_FILE);
        fs.writeFileSync(outputPath, sqlOutput.join('\n'), 'utf8');

        console.log(`\n=======================================================`);
        console.log(`🎉 EXPORT COMPLETE!`);
        console.log(`=======================================================`);
        console.log(`📁 Export File Saved To: ${outputPath}`);
        console.log(`📊 Total Rows Exported: ${totalExportedRows}`);
        console.log(`-------------------------------------------------------`);
        console.table(tableSummary);

        conn.release();
        await pool.end();
    } catch (err) {
        console.error(`❌ Export Failed:`, err);
        if (pool) await pool.end();
        process.exit(1);
    }
}

exportBotData();
