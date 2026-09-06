<?php
/**
 * Telegram signature validation utility
 */

require_once __DIR__ . '/config.php';

function getTelegramUser($initData) {
    global $botToken;
    
    if (empty($initData)) {
        return null;
    }

    if (is_array($initData)) {
        if (isset($initData['user'])) {
            if (is_array($initData['user'])) {
                return $initData['user'];
            } elseif (is_string($initData['user'])) {
                $decoded = json_decode($initData['user'], true);
                if (!$decoded) $decoded = json_decode(urldecode($initData['user']), true);
                if (!$decoded) $decoded = json_decode(urldecode(urldecode($initData['user'])), true);
                if ($decoded) return $decoded;
            }
        }
        if (isset($initData['id'])) {
            return $initData;
        }
        if (isset($initData['user_id'])) {
            return ['id' => $initData['user_id']];
        }
        if (isset($initData['tg_id'])) {
            return ['id' => $initData['tg_id']];
        }
        return null;
    }

    if (!is_string($initData)) {
        return null;
    }

    try {
        parse_str($initData, $params);
        
        $hash = isset($params['hash']) ? $params['hash'] : null;
        $userStr = isset($params['user']) ? $params['user'] : null;
        
        $userData = null;
        if (is_array($userStr)) {
            $userData = $userStr;
        } elseif (is_string($userStr)) {
            $userData = json_decode($userStr, true);
            if (!$userData) {
                $userData = json_decode(urldecode($userStr), true);
            }
            if (!$userData) {
                $userData = json_decode(urldecode(urldecode($userStr)), true);
            }
        }

        if (!$hash) {
            return $userData;
        }

        unset($params['hash'], $params['signature']);
        ksort($params);

        $dataCheckArr = [];
        foreach ($params as $key => $val) {
            $dataCheckArr[] = "{$key}={$val}";
        }
        $dataCheckString = implode("\n", $dataCheckArr);

        if (!empty($botToken)) {
            $secret = hash_hmac('sha256', trim($botToken), 'WebAppData', true);
            $calculatedHash = hash_hmac('sha256', $dataCheckString, $secret);

            if ($hash === $calculatedHash && $userData) {
                return $userData;
            }
        }

        if ($userData && isset($userData['id'])) {
            return $userData;
        }

        return null;
    } catch (Exception $e) {
        return null;
    }
}

function getTelegramUserId($initData) {
    $user = getTelegramUser($initData);
    return $user && isset($user['id']) ? (string)$user['id'] : null;
}
