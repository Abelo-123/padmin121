/**
 * PLATFORM INITIAL ARCHITECT & BOOTSTRAP GENERATOR (VS Code compatible)
 * ================================================================================
 * Usage:
 *   1. Fill out or update the PLATFORM_CONFIG object below with your new app settings.
 *   2. Run: node initial_architect.js
 *   3. It will generate your customized fetch_render_and_db.js script, set up
 *      AGENT_PROMPT.md, and create a VS Code-readable Knowledge Base (KI) folder
 *      at .github/knowledge/ inside this workspace (instead of the old
 *      Antigravity %USERPROFILE%\.gemini\antigravity-ide\knowledge path, which
 *      VS Code / GitHub Copilot / Claude cannot read since it's outside the
 *      workspace).
 *      It will ALSO generate PROMPT_DOCUMENTATION.html with the AI Prompt Playbook.
 *
 *   NOTE: PLATFORM_CONFIG below contains a live Render API key and a live DB
 *   password. Treat this file as a secret and do not commit it. Consider moving
 *   these values into a gitignored .env file and reading them via process.env.
 * ================================================================================
 */

import fs from 'fs';
import path from 'path';

// ================================================================================
// 🛠️ STEP 1: DEFINE YOUR NEW PLATFORM CONFIGURATION HERE
// ================================================================================
const PLATFORM_CONFIG = {
    // Platform Name & Unique Identifier Slug
    platformName: "Paxyoo Platform",
    platformSlug: "paxyoo_platform",

    // Render API Bearer Token
    renderApiKey: "rnd_jGiasP5mGeM1P9sHBUzjUpamjy1o",

    // Active Database Credentials
    dbConfig: {
        host: "mysql-257083c1-abatejohannes-ad20.d.aivencloud.com",
        port: 26020,
        user: "avnadmin",
        password: "AVNS_D2aSzhI2ObVlQ5HIOw2",
        database: "defaultdb"
    },

    // Target Services (Supports per-service apiKey for multi-account setups)
    targetServices: [
        {
            label: "HIS CLIENT client",
            serviceName: "miniapp-one-1",
            serviceId: "srv-datvk2gu01pc73amo840",
            url: "https://miniapp-one-1.onrender.com",
            localFolder: "D:\\next\\apps\\apps\\mini-app",
            apiKey: "rnd_fI9uxCb79CI1bV37HBYck89FDAGy"
        },
        {
            label: "HIS CLIENT server",
            serviceName: "back9090-1",
            serviceId: "srv-datvtth7lnhs73eu1cpg",
            url: "https://back9090-adyx.onrender.com",
            localFolder: "D:\\next\\apps\\apps\\mini-app\\api",
            apiKey: "rnd_fI9uxCb79CI1bV37HBYck89FDAGy"
        },
        {
            label: "HIS ADMIN CLIENT",
            serviceName: "mini-app-admin",
            serviceId: "srv-d8u5550js32c739c3qmg",
            url: "https://mini-app-admin.onrender.com",
            localFolder: "D:\\next\\apps\\apps\\mini-app-admin"
        },
        {
            label: "HIS ADMIN SERVER",
            serviceName: "padmin121",
            serviceId: "srv-darq133bc2fs73836npg",
            url: "https://padmin121-byc7.onrender.com",
            localFolder: "D:\\next\\apps\\apps\\mini-app-admin\\server"
        },
        {
            label: "ITS BOT",
            serviceName: "pax_bot121",
            serviceId: "srv-dau05huk1f9s739s5m50",
            url: "https://pax-bot121-tcqq.onrender.com",
            localFolder: "D:\\next\\apps\\apps\\paxyo_bot",
            apiKey: "rnd_fI9uxCb79CI1bV37HBYck89FDAGy"
        }
    ]
};

// ================================================================================
// 📁 VS CODE KNOWLEDGE BASE PATH HELPER
// ================================================================================
// VS Code extensions (Copilot, Claude, etc.) can only read files that live
// inside the open workspace folder. Antigravity's old path
// (%USERPROFILE%\.gemini\antigravity-ide\knowledge) sits outside any workspace,
// so it's invisible to those tools. We write the same artifacts into
// `.github/knowledge/<slug>_knowledge/` under the current working directory
// (the workspace root) instead.
function getWorkspaceKiBaseDir(cwd, slug) {
    return path.join(cwd, '.github', 'knowledge', `${slug}_knowledge`);
}

// ================================================================================
// 🏗️ STEP 2: GENERATE CUSTOMIZED FETCH_RENDER_AND_DB.JS CODE
// ================================================================================
function generateFetchRenderAndDbScript(config) {
    const configJson = JSON.stringify(config, null, 4);

    return `import mysql from 'mysql2/promise';
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

/**
 * AUTO-GENERATED DIAGNOSTIC & KNOWLEDGE TRACKER FOR: ${config.platformName}
 * Created via initial_architect.js on ${new Date().toISOString()}
 * Knowledge base target: VS Code workspace (.github/knowledge/), not the
 * Antigravity user-profile folder.
 */

const PLATFORM_CONFIG = ${configJson};

const RENDER_API_KEY = PLATFORM_CONFIG.renderApiKey;
const EXACT_TARGET_SERVICES = PLATFORM_CONFIG.targetServices;
const DEFAULT_DB = PLATFORM_CONFIG.dbConfig;

function getWorkspaceKiBaseDir(cwd, slug) {
    return path.join(cwd, '.github', 'knowledge', \`\${slug}_knowledge\`);
}

function curlGet(url, apiKey) {
    const key = apiKey || RENDER_API_KEY;
    const cmd = \`curl.exe -s -H "Authorization: Bearer \${key}" -H "Accept: application/json" "\${url}"\`;
    const stdout = execSync(cmd, { encoding: 'utf-8', maxBuffer: 10 * 1024 * 1024 });
    return JSON.parse(stdout);
}

function fetchExactTargetRenderServices() {
    if (!Array.isArray(EXACT_TARGET_SERVICES) || EXACT_TARGET_SERVICES.length === 0) {
        console.warn("⚠️ No target services defined in PLATFORM_CONFIG.targetServices.");
        return [];
    }

    console.log(\`Fetching environment variables strictly for \${EXACT_TARGET_SERVICES.length} target services defined in config...\`);
    const matchedServices = [];

    for (const target of EXACT_TARGET_SERVICES) {
        if (!target || !target.serviceId) continue;
        const targetApiKey = target.apiKey || RENDER_API_KEY;
        console.log(\`🎯 Fetching live env vars & deploy info strictly for [\${target.label}] \${target.serviceName} (\${target.serviceId})...\`);
        let envVars = [];
        let serviceInfo = null;
        let latestDeploy = null;

        try {
            const envData = curlGet(\`https://api.render.com/v1/services/\${target.serviceId}/env-vars?limit=100\`, targetApiKey);
            envVars = (envData || []).map(e => e.envVar || e);
        } catch (e) {
            console.error(\`Failed to fetch env vars for \${target.serviceName}: \${e.message}\`);
        }

        try {
            serviceInfo = curlGet(\`https://api.render.com/v1/services/\${target.serviceId}\`, targetApiKey);
        } catch (e) {
            console.error(\`Failed to fetch service info for \${target.serviceName}: \${e.message}\`);
        }

        try {
            const deploys = curlGet(\`https://api.render.com/v1/services/\${target.serviceId}/deploys?limit=1\`, targetApiKey);
            if (deploys && deploys.length > 0) {
                latestDeploy = deploys[0].deploy;
            }
        } catch (e) {
            console.error(\`Failed to fetch deploy info for \${target.serviceName}: \${e.message}\`);
        }

        matchedServices.push({
            archLabel: target.label,
            localFolder: target.localFolder,
            id: target.serviceId,
            name: target.serviceName,
            type: target.serviceName.includes('admin') && !target.serviceName.includes('server') ? 'static_site' : 'web_service',
            url: target.url,
            branch: serviceInfo?.branch || 'N/A',
            autoDeploy: serviceInfo?.autoDeploy || 'N/A',
            latestDeploy: latestDeploy ? {
                id: latestDeploy.id,
                status: latestDeploy.status,
                commitId: latestDeploy.commit?.id,
                commitMsg: latestDeploy.commit?.message,
                createdAt: latestDeploy.createdAt
            } : null,
            envVars
        });
    }

    console.log(\`\\nSuccessfully fetched exact \${matchedServices.length} target services.\`);
    return matchedServices;
}

function auditEnvironmentSync(targetServices) {
    console.log('\\nRunning Cross-Service Environment Sync Audit...');
    const auditResults = [];
    const keyMap = {};

    const criticalKeys = ['DB_HOST', 'DB_NAME', 'DB_USER', 'BOT_TOKEN', 'CHAPA_SECRET_KEY', 'GODOFPANEL_API_KEY'];

    for (const key of criticalKeys) {
        keyMap[key] = [];
        for (const s of targetServices) {
            const found = s.envVars.find(e => e.key === key);
            if (found) {
                keyMap[key].push({ service: s.name, label: s.archLabel, value: found.value });
            }
        }
    }

    for (const key of criticalKeys) {
        const entries = keyMap[key];
        if (entries.length === 0) continue;
        const uniqueValues = Array.from(new Set(entries.map(e => e.value)));
        auditResults.push({ key, isSynced: uniqueValues.length === 1, uniqueCount: uniqueValues.length, entries });
    }

    return auditResults;
}

function scanCodebaseForDatabaseAndEnvUsage(tablesList) {
    console.log('\\nScanning local codebases across target services...');
    const codebaseScanResults = [];

    function getAllFiles(dirPath, arrayOfFiles = []) {
        if (!fs.existsSync(dirPath)) return arrayOfFiles;
        const files = fs.readdirSync(dirPath);

        files.forEach((file) => {
            const fullPath = path.join(dirPath, file);
            if (['node_modules', '.git', 'dist', 'build', 'tmp'].includes(file)) return;
            if (fs.statSync(fullPath).isDirectory()) {
                arrayOfFiles = getAllFiles(fullPath, arrayOfFiles);
            } else {
                const ext = path.extname(file).toLowerCase();
                if (['.js', '.ts', '.tsx', '.jsx', '.php', '.sql', '.json', '.html'].includes(ext)) {
                    arrayOfFiles.push(fullPath);
                }
            }
        });
        return arrayOfFiles;
    }

    for (const target of EXACT_TARGET_SERVICES) {
        const folder = target.localFolder;
        const files = getAllFiles(folder);
        const tableReferences = {};
        const envVarUsages = new Set();
        let totalFilesScanned = files.length;
        let hardcodedSecretsFound = [];

        tablesList.forEach(t => tableReferences[t] = []);

        files.forEach(filePath => {
            try {
                const content = fs.readFileSync(filePath, 'utf-8');
                const relativePath = path.relative(folder, filePath);

                tablesList.forEach(t => {
                    const regex = new RegExp(\`\\\\b\${t}\\\\b\`, 'gi');
                    if (regex.test(content)) tableReferences[t].push(relativePath);
                });

                const envRegexNode = /process\\.env\\.([A_Z0-9_]+)/g;
                const envRegexVite = /import\\.meta\\.env\\.([A_Z0-9_]+)/g;
                const envRegexPhp = /(?:getenv\\(['"]|getEnvVar\\(['"]|\\$_ENV\\(['"]|\\$_SERVER\\(['"])([A_Z0-9_]+)/g;

                let match;
                while ((match = envRegexNode.exec(content)) !== null) envVarUsages.add(match[1]);
                while ((match = envRegexVite.exec(content)) !== null) envVarUsages.add(match[1]);
                while ((match = envRegexPhp.exec(content)) !== null) envVarUsages.add(match[1]);

                if (/(?:bot_token|secret_key|api_key)\\s*[:=]\\s*['"][a-zA-Z0-9_-]{20,}['"]/i.test(content) && !filePath.includes('fetch_render_and_db.js')) {
                    hardcodedSecretsFound.push(relativePath);
                }
            } catch (e) {}
        });

        codebaseScanResults.push({
            archLabel: target.label,
            serviceName: target.serviceName,
            folder,
            totalFilesScanned,
            tableReferences,
            envVarUsages: Array.from(envVarUsages),
            hardcodedSecretsFound
        });
    }

    return codebaseScanResults;
}

async function runBusinessIntelligenceQueries(connection) {
    console.log('\\nExecuting Business Intelligence Analytics...');
    const biResults = {};
    try {
        const [tables] = await connection.query('SHOW TABLES');
        const tablesList = tables.map(r => Object.values(r)[0]);

        if (tablesList.includes('auth')) {
            const [userSummary] = await connection.query(
                \`SELECT COUNT(*) as total_users, SUM(balance) as total_balance, SUM(total_spent) as total_spent, SUM(CASE WHEN is_blocked = 1 THEN 1 ELSE 0 END) as blocked_users FROM auth\`
            );
            biResults.userSummary = userSummary[0];
            const [botBreakdown] = await connection.query(
                \`SELECT bot_id, COUNT(*) as user_count, SUM(balance) as total_balance FROM auth GROUP BY bot_id\`
            );
            biResults.botBreakdown = botBreakdown;
        }

        if (tablesList.includes('deposits')) {
            const [depositSummary] = await connection.query(
                \`SELECT status, COUNT(*) as count, SUM(amount) as total_amount FROM deposits GROUP BY status\`
            );
            biResults.depositSummary = depositSummary;
        }

        if (tablesList.includes('orders')) {
            const [orderSummary] = await connection.query(
                \`SELECT status, COUNT(*) as count, SUM(charge) as total_charge, SUM(reseller_cost) as total_reseller_cost FROM orders GROUP BY status\`
            );
            biResults.orderSummary = orderSummary;
        }
    } catch (e) {
        console.error('Business intelligence query notice:', e.message);
    }
    return biResults;
}

async function syncRenderEnvVarsToDatabase(connection, targetServices) {
    console.log('\\nStoring & Tracking Render Environment Variables in MySQL (render_env_vars table)...');
    try {
        await connection.query(\`
            CREATE TABLE IF NOT EXISTS render_env_vars (
                id INT AUTO_INCREMENT PRIMARY KEY,
                service_name VARCHAR(100) NOT NULL,
                service_id VARCHAR(100) NOT NULL,
                env_key VARCHAR(255) NOT NULL,
                env_value TEXT,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                UNIQUE KEY idx_service_key (service_name, env_key)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
        \`);

        let insertedCount = 0;
        if (targetServices && Array.isArray(targetServices)) {
            for (const s of targetServices) {
                for (const env of s.envVars) {
                    await connection.query(\`
                        INSERT INTO render_env_vars (service_name, service_id, env_key, env_value, updated_at)
                        VALUES (?, ?, ?, ?, NOW())
                        ON DUPLICATE KEY UPDATE env_value = VALUES(env_value), updated_at = NOW();
                    \`, [s.name, s.id, env.key, env.value]);
                    insertedCount++;
                }
            }

            // Prune legacy/unlisted services not in the configured target list
            const allowedServiceIds = targetServices.map(s => s.id).filter(Boolean);
            if (allowedServiceIds.length > 0) {
                const placeholders = allowedServiceIds.map(() => '?').join(',');
                await connection.query(\`
                    DELETE FROM render_env_vars WHERE service_id NOT IN (\${placeholders});
                \`, allowedServiceIds);
            }
        }
        console.log(\`✅ Successfully stored/updated \${insertedCount} Render env var rows in database table 'render_env_vars'.\`);
    } catch (e) {
        console.error('Failed to sync Render env vars to DB:', e.message);
    }
}

async function inspectDatabase(dbConfig, targetServices = []) {
    console.log('\\nConnecting to MySQL Database...');
    console.log(\`Host: \${dbConfig.host}:\${dbConfig.port}, User: \${dbConfig.user}, DB: \${dbConfig.database}\`);

    let connection;
    try {
        connection = await mysql.createConnection({
            host: dbConfig.host,
            port: dbConfig.port,
            user: dbConfig.user,
            password: dbConfig.password,
            database: dbConfig.database
        });
    } catch (err) {
        console.warn('⚠️ Connection without explicit SSL option failed, retrying with SSL fallback:', err.message);
        connection = await mysql.createConnection({
            host: dbConfig.host,
            port: dbConfig.port,
            user: dbConfig.user,
            password: dbConfig.password,
            database: dbConfig.database,
            ssl: { rejectUnauthorized: false }
        });
    }

    console.log('✅ Connected to MySQL successfully!');

    await syncRenderEnvVarsToDatabase(connection, targetServices);

    const [tables] = await connection.query('SHOW TABLES');
    const tableOverviews = [];
    const indexAudits = [];
    const orphanIntegrityAudits = [];
    const tablesList = tables.map(r => Object.values(r)[0]);

    for (const tableName of tablesList) {
        const [countResult] = await connection.query(\`SELECT COUNT(*) as count FROM \\\`\${tableName}\\\`\`);
        const rowCount = countResult[0].count;
        const [columns] = await connection.query(\`DESCRIBE \\\`\${tableName}\\\`\`);
        const [createTableResult] = await connection.query(\`SHOW CREATE TABLE \\\`\${tableName}\\\`\`);
        const createTableSql = createTableResult[0]['Create Table'];
        const [indexes] = await connection.query(\`SHOW INDEX FROM \\\`\${tableName}\\\`\`);

        tableOverviews.push({ tableName, rowCount, columns, createTableSql });
    }

    const biResults = await runBusinessIntelligenceQueries(connection);

    await connection.end();
    return { tablesList, tableOverviews, indexAudits, orphanIntegrityAudits, biResults };
}

async function main() {
    try {
        const targetServices = fetchExactTargetRenderServices();
        const envSyncAudit = auditEnvironmentSync(targetServices);

        // Strictly use configured database credentials from PLATFORM_CONFIG (source of truth from initial_architect.js)
        const dbHost = DEFAULT_DB.host;
        const dbPort = DEFAULT_DB.port;
        const dbUser = DEFAULT_DB.user;
        const dbPass = DEFAULT_DB.password;
        const dbName = DEFAULT_DB.database;

        console.log(\`\\nDB Credentials resolved: Host=\${dbHost}:\${dbPort}, User=\${dbUser}, DB=\${dbName}\`);

        const { tablesList, tableOverviews, indexAudits, orphanIntegrityAudits, biResults } = await inspectDatabase({
            host: dbHost,
            port: dbPort,
            user: dbUser,
            password: dbPass,
            database: dbName
        }, targetServices);

        const codebaseScanResults = scanCodebaseForDatabaseAndEnvUsage(tablesList);

        let output = \`=\`.repeat(80) + \`\\n\`;
        output += \`\${PLATFORM_CONFIG.platformName.toUpperCase()} DIAGNOSTIC OVERVIEW\\n\`;
        output += \`Generated at: \${new Date().toISOString()}\\n\`;
        output += \`=\`.repeat(80) + \`\\n\\n\`;

        output += \`SYSTEM ARCHITECTURE & ACTIVE TARGET SERVICES (\${targetServices.length}):\\n\`;
        output += \`-\`.repeat(80) + \`\\n\`;
        for (const s of targetServices) {
            output += \`* \${s.archLabel}:\\n\`;
            output += \`  Local Folder:   \${s.localFolder}\\n\`;
            output += \`  Render URL:     \${s.url || 'N/A'}\\n\`;
            output += \`  Render Service: \${s.name} (ID: \${s.id})\\n\`;
            output += \`\\n\`;
        }

        output += \`=\`.repeat(80) + \`\\n\`;
        output += \`SECTION 1: TARGET RENDER SERVICES LIVE ENVIRONMENT VARIABLES\\n\`;
        output += \`=\`.repeat(80) + \`\\n\`;

        for (const s of targetServices) {
            output += \`\\n[\${s.archLabel}] -> \${s.name}\\n\`;
            output += \`Environment Variables (\${s.envVars.length}):\\n\`;
            for (const env of s.envVars) {
                output += \`  \${env.key} = \${env.value}\\n\`;
            }
            output += \`-\`.repeat(60) + \`\\n\`;
        }

        output += \`\\n\` + \`=\`.repeat(80) + \`\\n\`;
        output += \`SECTION 2: DATABASE OVERVIEW (\${tablesList.length} TABLES)\\n\`;
        output += \`=\`.repeat(80) + \`\\n\`;

        for (const tbl of tableOverviews) {
            output += \`\\nTABLE: \${tbl.tableName} (Row Count: \${tbl.rowCount})\\n\`;
            output += \`\${tbl.createTableSql}\\n\`;
            output += \`-\`.repeat(60) + \`\\n\`;
        }

        // Save output text file
        const txtPath = path.join(process.cwd(), 'DYNAMIC_ENV_DB_OVERVIEW.txt');
        fs.writeFileSync(txtPath, output, 'utf-8');
        console.log(\`\\n🎉 Saved overview to: \${txtPath}\`);

        // Save Master Markdown Knowledge Base
        const masterMdFilename = \`\${PLATFORM_CONFIG.platformSlug.toUpperCase()}_MASTER_KNOWLEDGE.md\`;
        const masterMdPath = path.join(process.cwd(), masterMdFilename);

        let mdContent = \`# \${PLATFORM_CONFIG.platformName.toUpperCase()} — MASTER KNOWLEDGE BASE\\n\\n\`;
        mdContent += \`> **Generated at:** \${new Date().toISOString()}\\n\\n\`;
        mdContent += \`## 1. SERVICES & ARCHITECTURE\\n\\n\`;
        for (const s of targetServices) {
            mdContent += \`- **\${s.archLabel}**: \\\`\${s.name}\\\` (\\\`\${s.id}\\\`) - URL: \${s.url} - Workspace: \\\`\${s.localFolder}\\\`\\n\`;
        }
        mdContent += \`\\n---\\n\\n## 2. DIAGNOSTICS & DB DETAILS\\n\\n\\\`\\\`\\\`text\\n\${output}\\n\\\`\\\`\\\`\\n\`;

        fs.writeFileSync(masterMdPath, mdContent, 'utf-8');
        console.log(\`✅ Saved master knowledge to: \${masterMdPath}\`);

        // Update VS Code-readable Knowledge Base (workspace-relative, not user-profile)
        try {
            const cwd = process.cwd();
            const kiBaseDir = getWorkspaceKiBaseDir(cwd, PLATFORM_CONFIG.platformSlug);
            const kiArtifactDir = path.join(kiBaseDir, 'artifacts');
            const kiArtifactPath = path.join(kiArtifactDir, \`\${PLATFORM_CONFIG.platformSlug}_knowledge.md\`);
            const kiMetaPath = path.join(kiBaseDir, 'metadata.json');

            if (!fs.existsSync(kiArtifactDir)) fs.mkdirSync(kiArtifactDir, { recursive: true });

            fs.writeFileSync(kiArtifactPath, mdContent, 'utf-8');
            console.log(\`✅ Updated VS Code knowledge artifact: \${kiArtifactPath}\`);

            const metaObj = {
                title: \`\${PLATFORM_CONFIG.platformName} - Master Knowledge Base\`,
                summary: \`Unified master knowledge for \${PLATFORM_CONFIG.platformName} containing live env vars, services, and database diagnostics.\`,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
                references: [ masterMdPath, txtPath ]
            };
            fs.writeFileSync(kiMetaPath, JSON.stringify(metaObj, null, 2), 'utf-8');
            console.log(\`✅ Updated VS Code knowledge metadata: \${kiMetaPath}\`);
        } catch (err) {
            console.warn(\`⚠️ Could not update VS Code knowledge folder (\${err.message}). Local project files generated successfully.\`);
        }

        // Build full ecosystem snapshot — bakes EVERYTHING into generate_prompt_docs.js
        const liveSnapshot = {
            generatedAt:    new Date().toISOString(),
            tablesList,
            tableRowCounts: Object.fromEntries(
                (tableOverviews || []).map(t => [t.tableName, t.rowCount])
            ),
            tableSchemas: Object.fromEntries(
                (tableOverviews || []).filter(t => t.createTableSql).map(t => [t.tableName, t.createTableSql])
            ),
            biResults,
            services: targetServices.map(s => ({
                label:              s.archLabel,
                name:               s.name,
                id:                 s.id,
                url:                s.url,
                localFolder:        s.localFolder,
                branch:             s.branch,
                autoDeploy:         s.autoDeploy,
                latestDeployStatus: s.latestDeploy?.status || 'unknown',
                latestDeployCommit: s.latestDeploy?.commitMsg || '',
                envVars: Object.fromEntries(
                    (s.envVars || []).map(e => [e.key, e.value])
                )
            })),
            envSyncAudit
        };
        const promptDocsPath = path.join(process.cwd(), 'generate_prompt_docs.js');
        if (fs.existsSync(promptDocsPath)) {
            try {
                const { writePromptDocumentation, syncLiveData } = await import('./generate_prompt_docs.js');
                syncLiveData(liveSnapshot);
                writePromptDocumentation(PLATFORM_CONFIG, process.cwd(), liveSnapshot);
            } catch (err) {
                console.warn('⚠️ Could not update prompt docs:', err.message);
            }
        } else {
            console.warn('⚠️ generate_prompt_docs.js not found — skipping live prompt docs update.');
        }

    } catch (err) {
        console.error('❌ Execution failed:', err);
    }
}

main();
`;
}

// ================================================================================
// 🚀 STEP 3: INITIALIZE PLATFORM FILES & VS CODE KNOWLEDGE FOLDER
// ================================================================================
async function bootstrapPlatform(config) {
    console.log(`=======================================================`);
    console.log(`🚀 INITIALIZING ARCHITECT FOR PLATFORM: ${config.platformName}`);
    console.log(`=======================================================`);

    const cwd = process.cwd();

    // 1. Write custom fetch_render_and_db.js
    const fetchScriptPath = path.join(cwd, 'fetch_render_and_db.js');
    const fetchScriptCode = generateFetchRenderAndDbScript(config);
    fs.writeFileSync(fetchScriptPath, fetchScriptCode, 'utf-8');
    console.log(`✅ Created customized diagnostic script: ${fetchScriptPath}`);

    // 2. Write or update AGENT_PROMPT.md
    // Also referenced from .github/copilot-instructions.md (see step 2b) so
    // VS Code / GitHub Copilot picks it up automatically for this workspace.
    const agentPromptPath = path.join(cwd, 'AGENT_PROMPT.md');
    if (!fs.existsSync(agentPromptPath)) {
        let agentPromptContent = `# ${config.platformName.toUpperCase()} — AGENT INSTRUCTIONS & ARCHITECTURE\n\n`;
        agentPromptContent += `This workspace is configured for **${config.platformName}**.\n\n`;
        agentPromptContent += `## Target Services:\n`;
        config.targetServices.forEach(s => {
            agentPromptContent += `- **${s.label}**: \`${s.serviceName}\` (${s.serviceId}) -> Path: \`${s.localFolder}\`\n`;
        });
        agentPromptContent += `\n## Operational Guidelines:\n`;
        agentPromptContent += `Run \`node fetch_render_and_db.js\` whenever environment variables or database schemas are updated to keep the system knowledge synced.\n`;
        agentPromptContent += `\nThe generated knowledge base lives in \`.github/knowledge/${config.platformSlug}_knowledge/\` inside this workspace so Copilot/Claude in VS Code can read it.\n`;

        fs.writeFileSync(agentPromptPath, agentPromptContent, 'utf-8');
        console.log(`✅ Initialized AGENT_PROMPT.md: ${agentPromptPath}`);
    }

    // 2b. Point GitHub Copilot at AGENT_PROMPT.md automatically.
    const githubDir = path.join(cwd, '.github');
    const copilotInstructionsPath = path.join(githubDir, 'copilot-instructions.md');
    if (!fs.existsSync(githubDir)) fs.mkdirSync(githubDir, { recursive: true });
    if (!fs.existsSync(copilotInstructionsPath)) {
        const copilotInstructions = `# Workspace instructions for ${config.platformName}\n\n` +
            `See \`AGENT_PROMPT.md\` in the workspace root for architecture and operational guidelines.\n` +
            `See \`.github/knowledge/${config.platformSlug}_knowledge/artifacts/${config.platformSlug}_knowledge.md\` for the live master knowledge base (services, env vars, DB schema).\n`;
        fs.writeFileSync(copilotInstructionsPath, copilotInstructions, 'utf-8');
        console.log(`✅ Created .github/copilot-instructions.md pointing Copilot at the knowledge base.`);
    }

    // 3. Initialize VS Code-readable Knowledge Base Directory (workspace-relative)
    try {
        const kiBaseDir = getWorkspaceKiBaseDir(cwd, config.platformSlug);
        const kiArtifactDir = path.join(kiBaseDir, 'artifacts');
        const kiArtifactPath = path.join(kiArtifactDir, `${config.platformSlug}_knowledge.md`);
        const kiMetaPath = path.join(kiBaseDir, 'metadata.json');

        if (!fs.existsSync(kiArtifactDir)) {
            fs.mkdirSync(kiArtifactDir, { recursive: true });
        }

        const initialArtifactContent = `# ${config.platformName.toUpperCase()} KNOWLEDGE BASE\n\nKnowledge base initialized for ${config.platformName}. Run \`node fetch_render_and_db.js\` to populate live diagnostics.\n`;
        fs.writeFileSync(kiArtifactPath, initialArtifactContent, 'utf-8');

        const initialMeta = {
            title: `${config.platformName} Master Knowledge`,
            summary: `Master knowledge base for ${config.platformName}`,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            references: [
                path.join(cwd, `${config.platformSlug.toUpperCase()}_MASTER_KNOWLEDGE.md`),
                path.join(cwd, 'DYNAMIC_ENV_DB_OVERVIEW.txt')
            ]
        };
        fs.writeFileSync(kiMetaPath, JSON.stringify(initialMeta, null, 2), 'utf-8');
        console.log(`✅ Created VS Code knowledge folder: ${kiBaseDir}`);
    } catch (err) {
        console.warn(`⚠️ Could not create VS Code knowledge folder (${err.message}). Proceeding with local project files.`);
    }

    // Sync PLATFORM_CONFIG into generate_prompt_docs.js (updates EMBEDDED_CONFIG block)
    const promptDocsPath = path.join(cwd, 'generate_prompt_docs.js');
    if (fs.existsSync(promptDocsPath)) {
        try {
            const { writePromptDocumentation, syncPlatformConfig } = await import('./generate_prompt_docs.js');
            syncPlatformConfig(config, promptDocsPath);
            writePromptDocumentation(config, cwd);
        } catch (err) {
            console.warn('⚠️  Failed to execute generate_prompt_docs.js:', err.message);
        }
    } else {
        console.warn('⚠️  generate_prompt_docs.js not found in cwd — skipping prompt docs sync/generation.');
    }

    // Reminder: add the knowledge folder's artifact file to .gitignore exceptions
    // if secrets (env var values) end up inside it, or keep the whole repo private.
    console.log(`\n=======================================================`);
    console.log(`🎉 ARCHITECT BOOTSTRAP COMPLETE!`);
    console.log(`=======================================================`);
    console.log(`Next step: Run 'node fetch_render_and_db.js' to generate full live diagnostics!`);
    console.log(`Knowledge base path (open this workspace in VS Code to use Copilot/Claude with it):`);
    console.log(`  ${getWorkspaceKiBaseDir(cwd, config.platformSlug)}`);
}

bootstrapPlatform(PLATFORM_CONFIG);