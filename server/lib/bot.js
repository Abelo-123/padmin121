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
export function getBotIdFromRequest(req) {
    if (!req) return null;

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

    // NO fallback or default used! Return null if missing.
    return null;
}

/**
 * Express middleware to enforce presence of bot_id from Telegram SDK request.
 */
export function requireBotId(req, res, next) {
    const botId = getBotIdFromRequest(req);
    if (!botId) {
        return res.status(400).json({
            error: 'Missing required bot_id in Telegram SDK request'
        });
    }
    req.botId = botId;
    next();
}
