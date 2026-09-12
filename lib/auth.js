/**
 * Auth Helper — Extract Telegram user from initData
 *
 * Parses the URL-encoded initData string sent by the Telegram Mini App
 * frontend and extracts the user's tg_id.
 *
 * Replaces the PHP pattern: parse_str($initData, $data) → json_decode($data['user'])
 */

/**
 * Extracts the Telegram user ID from the initData string.
 *
 * @param {string} initData - URL-encoded initData from Telegram SDK
 * @returns {string|null} Telegram user ID, or null if not found
 */
export function getTelegramUserId(initData) {
    if (!initData) return null;

    if (typeof initData === 'object') {
        if (initData.user?.id) return String(initData.user.id);
        if (initData.user && (typeof initData.user === 'string' || typeof initData.user === 'number')) return String(initData.user);
        if (initData.id) return String(initData.id);
        if (initData.user_id) return String(initData.user_id);
        if (initData.tg_id) return String(initData.tg_id);
        return null;
    }

    if (typeof initData !== 'string') return null;

    try {
        const params = new URLSearchParams(initData);
        const userStr = params.get('user');
        if (!userStr) {
            if (params.get('user_id')) return params.get('user_id');
            if (params.get('tg_id')) return params.get('tg_id');
            return null;
        }

        let userData = null;
        try {
            userData = JSON.parse(userStr);
        } catch {
            try {
                userData = JSON.parse(decodeURIComponent(userStr));
            } catch {
                try {
                    userData = JSON.parse(decodeURIComponent(decodeURIComponent(userStr)));
                } catch {}
            }
        }
        return userData?.id ? String(userData.id) : (typeof userData === 'number' || typeof userData === 'string' ? String(userData) : null);
    } catch {
        return null;
    }
}

export function getAuthUserIdFromRequest(req) {
    if (!req) return null;
    const body = req.body || {};
    const query = req.query || {};
    const headers = req.headers || {};

    let initData = body.initData || query.initData;
    if (!initData) {
        if (headers.authorization) {
            initData = headers.authorization.replace('Bearer ', '');
        } else if (headers['x-telegram-init-data']) {
            initData = headers['x-telegram-init-data'];
        }
    }

    let tgId = getTelegramUserId(initData);

    if (!tgId && body.user_id) tgId = String(body.user_id);
    if (!tgId && body.tg_id) tgId = String(body.tg_id);
    if (!tgId && body.user?.id) tgId = String(body.user.id);
    if (!tgId && body.user && (typeof body.user === 'string' || typeof body.user === 'number')) tgId = String(body.user);
    if (!tgId && query.user_id) tgId = String(query.user_id);
    if (!tgId && query.tg_id) tgId = String(query.tg_id);
    if (!tgId && headers['x-user-id']) tgId = String(headers['x-user-id']);

    return tgId;
}

export function getTelegramUser(initData) {
    if (!initData) return null;

    if (typeof initData === 'object') {
        if (initData.user && typeof initData.user === 'object') return initData.user;
        if (initData.id) return initData;
        return null;
    }

    try {
        const params = new URLSearchParams(initData);
        const userStr = params.get('user');
        if (!userStr) return null;

        return JSON.parse(userStr);
    } catch {
        return null;
    }
}
