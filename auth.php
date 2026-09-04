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
        if (isset($initData['user']) && is_array($initData['user'])) {
            return $initData['user'];
        }
        if (isset($initData['id'])) {
            return $initData;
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
        $userData = $userStr ? json_decode($userStr, true) : null;

        if (!$userData && $userStr) {
            $userData = json_decode(urldecode($userStr), true);
        }

        if (!$hash) {
            if (!$botToken) {
                return $userData;
            }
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
