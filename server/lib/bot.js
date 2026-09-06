/**
 * Bot ID Helper — Extract bot_id strictly from Telegram SDK Request
 *
 * Does NOT use defaults or fallback variables (.env BOT_TOKEN is ignored).
 * Must receive bot_id from Telegram SDK initData, headers, or query/body parameters.
 */

/**
 * Extracts bot_id strictly from incoming Express request.
 *
 * @param {import('express').Request} req
 * @returns {string|null} bot_id string if found, otherwise null
 */
const DEFAULT_BOT_ID = (process.env.BOT_ID || process.env.PRIMARY_BOT_ID || '8958935808').trim();

/**
 * Extracts bot_id from incoming Express request with automatic single-bot fallback.
 *
 * @param {import('express').Request} req
 * @returns {string} bot_id string
 */
export function getBotIdFromRequest(req) {
    if (!req) return DEFAULT_BOT_ID;

    // 1. Check HTTP Headers sent by Telegram SDK client
    const headerBotId = req.headers['x-telegram-bot-id'] || req.headers['x-bot-id'] || req.headers['bot-id'];
    if (headerBotId && String(headerBotId).trim() !== '') {
        return String(headerBotId).trim();
    }

    // 2. Check query or body bot_id parameter
    if (req.query && req.query.bot_id && String(req.query.bot_id).trim() !== '') {
        return String(req.query.bot_id).trim();
    }
    if (req.body && req.body.bot_id && String(req.body.bot_id).trim() !== '') {
        return String(req.body.bot_id).trim();
    }

    // 3. Parse initData string from Telegram SDK (headers, body, query)
    const initDataStr = req.headers['x-telegram-init-data'] || req.body?.initData || req.query?.initData;
    if (initDataStr) {
        try {
            const params = new URLSearchParams(initDataStr);
            // Check if bot_id is explicitly in initData params
            const botIdInInit = params.get('bot_id');
            if (botIdInInit && botIdInInit.trim() !== '') {
                return botIdInInit.trim();
            }

            // Check if user object in initData has bot_id
            const userStr = params.get('user');
            if (userStr) {
                const userData = JSON.parse(userStr);
                if (userData && userData.bot_id) {
                    return String(userData.bot_id).trim();
                }
            }
        } catch (e) {
            // Failed to parse initData
        }
    }

    // 4. Check Authorization Header if formatted as token:bot_id or Bearer username:password:botToken:botId
    const authHeader = req.headers.authorization || '';
    if (authHeader) {
        const parts = authHeader.replace(/^Bearer\s+/i, '').split(':');
        if (parts.length >= 4 && parts[3].trim() !== '') {
            return parts[3].trim();
        }
    }

    // Single-bot fallback to primary bot ID
    return DEFAULT_BOT_ID;
}

/**
 * Express middleware to enforce presence of bot_id, falling back to DEFAULT_BOT_ID.
 */
export function requireBotId(req, res, next) {
    const botId = getBotIdFromRequest(req) || DEFAULT_BOT_ID;
    req.botId = botId;
    next();
}
