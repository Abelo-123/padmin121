-- ========================================================
-- DEDICATED DATABASE EXPORT FOR BOT_ID: 8594430079
-- Generated at: 2026-08-29T15:33:54.629Z
-- Source Database: defaultdb @ mysql-257083c1-abatejohannes-ad20.d.aivencloud.com
-- ========================================================

SET FOREIGN_KEY_CHECKS = 0;

-- --------------------------------------------------------
-- Table structure & data for: `admin_recommended_services`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `admin_recommended_services`;
CREATE TABLE "admin_recommended_services" (
  "service_id" int NOT NULL,
  PRIMARY KEY ("service_id")
);

INSERT INTO `admin_recommended_services` (`service_id`) VALUES (1001);
INSERT INTO `admin_recommended_services` (`service_id`) VALUES (1002);

-- --------------------------------------------------------
-- Table structure & data for: `admin_users`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `admin_users`;
CREATE TABLE "admin_users" (
  "id" int NOT NULL AUTO_INCREMENT,
  "username" varchar(255) NOT NULL,
  "password" varchar(255) NOT NULL,
  "bot_id" varchar(50) NOT NULL,
  "created_at" datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY ("id"),
  UNIQUE KEY "username_bot_id" ("username","bot_id"),
  KEY "idx_admin_users_created_at" ("created_at")
);

-- --------------------------------------------------------
-- Table structure & data for: `alerts`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `alerts`;
CREATE TABLE "alerts" (
  "id" int NOT NULL AUTO_INCREMENT,
  "user_id" varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  "bot_id" varchar(50) COLLATE utf8mb4_general_ci DEFAULT NULL,
  "title" varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  "message" text COLLATE utf8mb4_general_ci NOT NULL,
  "type" varchar(50) COLLATE utf8mb4_general_ci DEFAULT 'info',
  "is_read" tinyint(1) DEFAULT '0',
  "created_at" datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY ("id"),
  KEY "idx_alerts_user_id" ("user_id"),
  KEY "idx_alerts_bot_created" ("bot_id","created_at")
);

-- --------------------------------------------------------
-- Table structure & data for: `auth`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `auth`;
CREATE TABLE "auth" (
  "tg_id" bigint NOT NULL,
  "bot_id" varchar(50) COLLATE utf8mb4_general_ci NOT NULL,
  "username" varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  "password_hash" varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  "google_id" varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  "email" varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  "first_name" varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  "last_name" varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  "photo_url" text COLLATE utf8mb4_general_ci,
  "balance" decimal(10,2) DEFAULT '0.00',
  "is_blocked" tinyint(1) DEFAULT '0',
  "auth_provider" varchar(50) COLLATE utf8mb4_general_ci DEFAULT 'telegram',
  "last_login" datetime DEFAULT NULL,
  "last_seen" datetime DEFAULT NULL,
  "created_at" datetime DEFAULT CURRENT_TIMESTAMP,
  "last_deposit" datetime DEFAULT NULL,
  "last_order" datetime DEFAULT NULL,
  "total_spent" decimal(10,2) DEFAULT '0.00',
  "phone_number" varchar(20) COLLATE utf8mb4_general_ci DEFAULT NULL,
  "phone_verified" tinyint(1) DEFAULT '0',
  "referral_code" varchar(50) COLLATE utf8mb4_general_ci DEFAULT NULL,
  "referred_by" bigint DEFAULT NULL,
  "refers" longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin,
  PRIMARY KEY ("tg_id","bot_id"),
  UNIQUE KEY "referral_code" ("referral_code"),
  KEY "idx_auth_last_deposit" ("last_deposit"),
  KEY "idx_auth_last_order" ("last_order"),
  KEY "idx_auth_created_at" ("created_at"),
  CONSTRAINT "auth_chk_1" CHECK (json_valid(`refers`))
);

INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (393826491, '8594430079', 'Semirjemal', NULL, NULL, NULL, '#Semir', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-05 10:14:30', '2026-08-05 10:14:30', NULL, NULL, '0.00', '251938600615', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (398265524, '8594430079', 'Bini_Alsina', NULL, NULL, NULL, 'Bini Alsina', '', 'https://t.me/i/userpic/320/q4LEfVcgx9g3MlbGHxG4HKy76q9nLXUO33Kk--__s4Q.svg', '0.00', 0, 'telegram', '2026-08-26 11:33:40', '2026-08-24 02:28:29', '2026-08-17 17:50:29', NULL, NULL, '0.00', NULL, 0, 'REF33F4F6524', NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (401339144, '8594430079', 'Tatoo144', NULL, NULL, NULL, 'Tatoo', '', NULL, '0.00', 0, 'telegram', NULL, '2026-07-16 14:08:40', '2026-07-16 14:08:40', NULL, NULL, '0.00', '251911835397', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (412625076, '8594430079', 'betena123', NULL, NULL, NULL, 'B', 'Man', NULL, '0.00', 0, 'telegram', NULL, '2026-08-06 07:48:12', '2026-08-06 07:48:12', NULL, NULL, '0.00', '251925617157', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (432815116, '8594430079', 'hutel7', NULL, NULL, NULL, 'Hutel', 'tabito', NULL, '0.00', 0, 'telegram', NULL, '2026-08-05 10:27:58', '2026-08-05 10:27:57', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (460529558, '8594430079', 'Abiymesfin', NULL, NULL, NULL, 'Abiyy', '', 'https://t.me/i/userpic/320/k7IyQCk7njkqoDlyXDHlhb9jUhjodFhu_xJTOA9AIsw.svg', '497.20', 0, 'telegram', '2026-08-28 12:35:06', '2026-06-27 09:27:57', '2026-06-27 09:27:57', NULL, NULL, '0.00', '251965919473', 1, 'REF317B71558', NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (478604495, '8594430079', 'Tesfa12Gech', NULL, NULL, NULL, 'Gech', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-06 07:48:33', '2026-08-06 07:48:33', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (523906077, '8594430079', '', NULL, NULL, NULL, 'Geni', 'Mulatu', NULL, '0.00', 0, 'telegram', NULL, '2026-07-21 19:06:39', '2026-07-21 19:06:39', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (544604305, '8594430079', 'B3k112', NULL, NULL, NULL, 'Bereket', 'H', NULL, '0.00', 0, 'telegram', NULL, '2026-07-18 11:10:45', '2026-07-18 11:10:45', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (545439173, '8594430079', '', NULL, NULL, NULL, 'Gashaw', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-21 15:17:36', '2026-08-21 15:17:35', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (684112441, '8594430079', '', NULL, NULL, NULL, 'Efeson', 'Amanuel', NULL, '0.00', 0, 'telegram', NULL, '2026-07-15 18:22:31', '2026-07-15 18:22:31', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (779060335, '8594430079', 'Paxyo', NULL, NULL, NULL, 'Paxyo', '', 'https://t.me/i/userpic/320/5v4C9fGJ6Cx4OHmmGf9y7LoklHAJDK772I0ca5-lRBA.svg', '28575.27', 0, 'telegram', '2026-08-29 03:28:04', '2026-06-26 13:45:04', '2026-06-26 13:45:04', NULL, NULL, '0.00', '251986411919', 1, 'REF18D38B335', NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (787790234, '8594430079', 'MICROMICKE', NULL, NULL, NULL, 'Mickey', '', NULL, '0.00', 0, 'telegram', NULL, '2026-07-28 09:38:36', '2026-07-28 09:38:35', NULL, NULL, '0.00', '251939991809', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (963608434, '8594430079', '', NULL, NULL, NULL, 'Besufkad', '', NULL, '0.00', 0, 'telegram', NULL, '2026-07-20 11:02:21', '2026-07-20 11:02:21', NULL, NULL, '0.00', '251934352462', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (1411753088, '8594430079', 'Anuwar80', NULL, NULL, NULL, 'Anuwar', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-06 07:31:16', '2026-08-06 07:31:16', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (1514829332, '8594430079', '', NULL, NULL, NULL, 'ጠብቂኝ እናቴ', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-22 16:29:18', '2026-08-22 16:29:18', NULL, NULL, '0.00', '251977650733', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (1652144139, '8594430079', 'Oumer_topup1', NULL, NULL, NULL, 'Mr”Öumer', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-20 16:00:24', '2026-08-20 16:00:24', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (1658627559, '8594430079', 'abay0926', NULL, NULL, NULL, 'Abayneh', 'Gete', NULL, '0.00', 0, 'telegram', NULL, '2026-08-05 15:05:45', '2026-08-05 15:05:45', NULL, NULL, '0.00', '251926409174', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (1717083904, '8594430079', 'tedros13', NULL, NULL, NULL, 'Te', 'Man', NULL, '0.00', 0, 'telegram', NULL, '2026-08-21 16:01:01', '2026-08-21 16:01:01', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (1958927943, '8594430079', 'Ziviopsupport', NULL, NULL, NULL, 'Meklit', '', NULL, '0.00', 0, 'telegram', NULL, '2026-07-25 08:14:30', '2026-07-25 08:14:30', NULL, NULL, '0.00', '251912728618', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (5073936082, '8594430079', 'SonOfGod127', NULL, NULL, NULL, 'Heni', 'Lala', NULL, '0.00', 0, 'telegram', NULL, '2026-08-01 15:15:22', '2026-08-01 15:15:22', NULL, NULL, '0.00', '251937010536', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (5398832636, '8594430079', '', NULL, NULL, NULL, 'Maame Cade', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-22 17:26:57', '2026-08-22 17:26:57', NULL, NULL, '0.00', '251991297602', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (5426788822, '8594430079', 'shanan_gib', NULL, NULL, NULL, 'Muaz 12', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-05 10:08:10', '2026-08-05 10:08:10', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (5487152328, '8594430079', '', NULL, NULL, NULL, '....10', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-03 16:43:17', '2026-08-03 16:43:17', NULL, NULL, '0.00', '251954527859', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (5780945788, '8594430079', '', NULL, NULL, NULL, 'Mahlet', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-03 15:43:28', '2026-08-03 15:43:28', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (5847559315, '8594430079', 'hiba0904', NULL, NULL, NULL, 'Habib', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-07 07:52:56', '2026-08-07 07:52:56', NULL, NULL, '0.00', '251904725619', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (5854308027, '8594430079', '', NULL, NULL, NULL, 'HENOK😷', 'man😎', NULL, '0.00', 0, 'telegram', NULL, '2026-08-21 16:08:01', '2026-08-21 16:08:01', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (5877724617, '8594430079', '', NULL, NULL, NULL, 'Dametaw', 'Zeneb', 'https://t.me/i/userpic/320/iLLs9vO8IwuqyaEY8C7N9Q9jR8RoSU1NlXxHJeACvCRIbjQ_wL76ywX61K9G3OPT.svg', '0.00', 0, 'telegram', '2026-08-28 12:39:42', '2026-08-28 12:39:51', '2026-08-28 12:39:42', NULL, NULL, '0.00', NULL, 0, 'REFB07B56617', NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (5928771903, '8594430079', 'sonthefather', NULL, NULL, NULL, 'Abel', '🕊️', 'https://t.me/i/userpic/320/ZDGQ8WfSgSY9HE2Jtay-1LeLDFq-OgeBJ2kQ-n8m11F3kdAoyrVzMEaiWP6P571U.svg', '104.00', 0, 'telegram', '2026-08-29 12:04:45', NULL, '2026-08-26 10:42:32', NULL, NULL, '0.00', NULL, 0, 'REFC58CB1903', NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (5989837478, '8594430079', 'beki_haile', NULL, NULL, NULL, 'Bereket', 'Haile', 'https://t.me/i/userpic/320/T5A8VI9cVCg6L5uWDbZsDZI-x5vPJlqcmalhXTz4IiU8dxD9gWuGFySqUHwc9PHH.svg', '53.80', 0, 'telegram', '2026-08-27 07:20:12', '2026-08-23 09:00:40', '2026-08-23 09:00:40', NULL, NULL, '0.00', '251912796158', 1, 'REF294AF0478', NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (6002171696, '8594430079', 'PogueP4L', NULL, NULL, NULL, '𝔤𝔯𝔢𝔞𝔱𝔢🃏', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-06 07:54:29', '2026-08-06 07:54:29', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (6128857120, '8594430079', 'NNaaaaaaas', NULL, NULL, NULL, 'Nas', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-08 07:43:37', '2026-08-08 07:43:37', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (6270775355, '8594430079', 'Officiaghdh', NULL, NULL, NULL, 'Adesh', 'Abdullah', 'https://t.me/i/userpic/320/i55aN5g4xB1LyOAoWHMNPeDHZq4RPp0yWtZHXRdUfNp0XlKBx0nBpLE7WjJcYhWS.svg', '0.00', 0, 'telegram', '2026-08-27 06:32:30', '2026-08-27 06:31:12', '2026-08-27 06:31:12', NULL, NULL, '0.00', NULL, 0, 'REF83CCAD355', NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (6273966715, '8594430079', 'Jene68', NULL, NULL, NULL, 'Jen', '', NULL, '0.00', 0, 'telegram', NULL, '2026-07-25 08:01:16', '2026-07-25 08:01:16', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (6333986708, '8594430079', 'hena_1224', NULL, NULL, NULL, 'Henok', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-06 08:01:59', '2026-08-06 08:01:59', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (6521111774, '8594430079', 'Dmitrit7657', NULL, NULL, NULL, 'Dmitri', '', NULL, '0.00', 0, 'telegram', NULL, '2026-07-30 08:23:53', '2026-07-30 08:23:53', NULL, NULL, '0.00', '251986411919', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (6524758032, '8594430079', 'Abbonitua', NULL, NULL, NULL, '♏ Scorpio 🦂', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-23 20:12:22', '2026-08-23 20:12:22', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (6528707984, '8594430079', 'Bidjw', NULL, NULL, NULL, 'Yohannes', '', NULL, '0.00', 0, 'telegram', NULL, '2026-06-26 13:39:16', '2026-06-26 13:39:16', NULL, NULL, '0.00', '251986411919', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (6586767590, '8594430079', 'Helemerry', NULL, NULL, NULL, 'Meron', '', NULL, '0.00', 0, 'telegram', NULL, '2026-07-01 15:46:19', '2026-07-01 15:46:19', NULL, NULL, '0.00', '251969965530', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (6618536873, '8594430079', 'Mhshsv13', NULL, NULL, NULL, 'ፍሬ_ab👑', '', NULL, '0.00', 0, 'telegram', NULL, '2026-07-21 18:34:06', '2026-07-21 18:34:05', NULL, NULL, '0.00', '251944353997', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (6713673584, '8594430079', 'milano1342', NULL, NULL, NULL, 'Milano', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-11 19:01:51', '2026-08-11 19:01:51', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (6804487576, '8594430079', 'nahomhailu33', NULL, NULL, NULL, 'Nahom', '12', NULL, '0.00', 0, 'telegram', NULL, '2026-08-22 19:06:16', '2026-08-22 19:06:16', NULL, NULL, '0.00', '251971947387', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (6821193661, '8594430079', '', NULL, NULL, NULL, 'አቢ', 'ጌታቸው', NULL, '0.00', 0, 'telegram', NULL, '2026-08-22 18:28:55', '2026-08-22 18:28:55', NULL, NULL, '0.00', '251927764873', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (6859849563, '8594430079', '', NULL, NULL, NULL, 'Eyob', 'Bogale', NULL, '0.00', 0, 'telegram', NULL, '2026-08-21 19:12:16', '2026-08-21 19:12:16', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (6860770575, '8594430079', 'Mentesnot24', NULL, NULL, NULL, 'Sçøř!', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-05 15:00:53', '2026-08-05 15:00:53', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (6892339078, '8594430079', 'Daystan', NULL, NULL, NULL, 'Dagoo', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-27 12:00:19', '2026-08-27 12:00:19', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (6972345561, '8594430079', 'Amoga_5450', NULL, NULL, NULL, 'Lucky\'s', '®°To', NULL, '0.00', 0, 'telegram', NULL, '2026-07-16 13:29:58', '2026-07-16 13:29:58', NULL, NULL, '0.00', '251960775448', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7009693305, '8594430079', '', NULL, NULL, NULL, '.', '', NULL, '0.00', 0, 'telegram', NULL, '2026-07-28 10:51:09', '2026-07-28 10:51:09', NULL, NULL, '0.00', '251973906486', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7097119978, '8594430079', '', NULL, NULL, NULL, 'Itohan', 'Messi', NULL, '0.00', 0, 'telegram', NULL, '2026-08-23 04:50:51', '2026-08-23 04:50:51', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7114779745, '8594430079', 'Yoha2234', NULL, NULL, NULL, 'Yohannes', '', NULL, '0.00', 0, 'telegram', NULL, '2026-06-26 13:45:31', '2026-06-26 13:45:31', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7195648656, '8594430079', 'local_user', NULL, NULL, NULL, 'lencoo', 'Amaan', 'https://t.me/i/userpic/320/XpxYgWROZui4kV8FRty7SYtAYl6Shd01qw6uw6mYft6JfolJwYf6OPGhAWAtTPgY.svg', '0.00', 0, 'telegram', '2026-08-26 18:53:39', '2026-08-26 18:53:26', '2026-08-26 18:53:26', NULL, NULL, '0.00', NULL, 0, 'REFB2FE84656', NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7214726479, '8594430079', '', NULL, NULL, NULL, 'Ayantu', 'Cala', NULL, '0.00', 0, 'telegram', NULL, '2026-08-23 02:04:09', '2026-08-23 02:04:09', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7224375295, '8594430079', '', NULL, NULL, NULL, 'Y&Y', 'Y', NULL, '0.00', 0, 'telegram', NULL, '2026-08-06 07:39:09', '2026-08-06 07:39:09', NULL, NULL, '0.00', '251956723808', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7238355991, '8594430079', '', NULL, NULL, NULL, 'Life is changed', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-06 08:00:12', '2026-08-06 08:00:12', NULL, NULL, '0.00', '251964330672', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7283437921, '8594430079', '', NULL, NULL, NULL, 'Ragas', 'Sunamo', NULL, '0.00', 0, 'telegram', NULL, '2026-08-27 09:13:03', '2026-08-27 09:13:03', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7345010442, '8594430079', '', NULL, NULL, NULL, 'Ak_2', 'Kuka', NULL, '0.00', 0, 'telegram', NULL, '2026-07-28 11:17:12', '2026-07-28 11:17:12', NULL, NULL, '0.00', '251914013344', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7435749621, '8594430079', '', NULL, NULL, NULL, 'Tadelech', 'Dekisisa', NULL, '0.00', 0, 'telegram', NULL, '2026-08-21 14:51:43', '2026-08-21 14:51:43', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7446852156, '8594430079', '', NULL, NULL, NULL, 'ebrahim', 'yesuf', NULL, '0.00', 0, 'telegram', NULL, '2026-08-21 17:17:53', '2026-08-21 17:17:53', NULL, NULL, '0.00', '251985780901', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7463005237, '8594430079', 'metmkuu', NULL, NULL, NULL, 'Lem', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-01 15:51:16', '2026-08-01 15:51:16', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7486511039, '8594430079', 'MOHAHMED_AHEMED', NULL, NULL, NULL, 'Mohamed', 'Ahemd', 'https://t.me/i/userpic/320/FmA6CdVk1uJiD_9orZL6HRuOMEgV-Jczvop8JFNWRvjuxjo_BX6v2P91rmjrDU-1.svg', '0.00', 0, 'telegram', '2026-08-27 09:17:03', '2026-08-27 09:16:39', '2026-08-27 09:16:39', NULL, NULL, '0.00', NULL, 0, 'REF35822F039', NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7526423196, '8594430079', 'local_user', NULL, NULL, NULL, 'tadele Bergene', '', 'https://t.me/i/userpic/320/rgTg2g-EL1qDwoaav7EHc0SDtG_456TM7ZSlf0cj-_xo27JYWRmvwAROrWn93AxO.svg', '0.00', 0, 'telegram', '2026-08-27 06:09:41', '2026-08-27 05:37:02', '2026-08-27 05:37:01', NULL, NULL, '0.00', NULL, 0, 'REFC562E5196', NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7526643291, '8594430079', '', NULL, NULL, NULL, 'James Boy', '🐾', NULL, '0.00', 0, 'telegram', NULL, '2026-08-06 06:42:56', '2026-08-06 06:42:56', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7582055671, '8594430079', '', NULL, NULL, NULL, 'Fele', 'Aelx', NULL, '0.00', 0, 'telegram', NULL, '2026-08-22 16:43:49', '2026-08-22 16:43:49', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7605740442, '8594430079', '', NULL, NULL, NULL, 'Wibit', 'Eyayu', NULL, '0.00', 0, 'telegram', NULL, '2026-08-27 11:58:50', '2026-08-27 11:58:50', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7609625696, '8594430079', 'local_user', NULL, NULL, NULL, 'haila', 'Mulatu', 'https://t.me/i/userpic/320/4QCk7iOvkbdQwZ_FdNuz-zrbjSRJ94MBR33iMUKDtQeZ_Xyjmkxud4QC0Y8pMjEe.svg', '0.00', 0, 'telegram', '2026-08-27 11:32:16', '2026-08-27 11:32:03', '2026-08-27 11:32:03', NULL, NULL, '0.00', NULL, 0, 'REFBF9221696', NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7619122409, '8594430079', '', NULL, NULL, NULL, 'Sami@1221', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-06 07:32:22', '2026-08-06 07:32:22', NULL, NULL, '0.00', '251934418296', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7657776039, '8594430079', 'local_user', NULL, NULL, NULL, 'Friew Gegrie', 'Mekonen', 'https://t.me/i/userpic/320/SvbwNHS4OMTg002_pAKDRI5gsG5GtKZvTTi90mooBH_6gohoextTbpeukML81y5I.svg', '0.00', 0, 'telegram', '2026-08-27 09:57:35', '2026-08-27 09:57:31', '2026-08-27 09:57:31', NULL, NULL, '0.00', NULL, 0, 'REF6059C7039', NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7678205064, '8594430079', '', NULL, NULL, NULL, 'Kiyaa', 'Worku', NULL, '0.00', 0, 'telegram', NULL, '2026-08-22 13:02:55', '2026-08-22 13:02:55', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7703295998, '8594430079', '', NULL, NULL, NULL, '🧛🏻‍♀️', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-15 14:22:10', '2026-08-15 14:22:10', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7715565121, '8594430079', '', NULL, NULL, NULL, 'Mu.aaz', 'Idiriis', NULL, '0.00', 0, 'telegram', NULL, '2026-08-23 05:41:02', '2026-08-23 05:41:02', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7769878647, '8594430079', '', NULL, NULL, NULL, 'ኢ.M.ራ.N', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-23 08:29:08', '2026-08-23 08:29:08', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7847303021, '8594430079', '', NULL, NULL, NULL, '𝑗𝑜𝑠𝑠𝑖', '𝓭𝓮𝓶𝓵𝓮𝔀', NULL, '0.00', 0, 'telegram', NULL, '2026-08-22 14:18:29', '2026-08-22 14:18:29', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7869191798, '8594430079', '', NULL, NULL, NULL, 'Selam', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-23 01:31:05', '2026-08-23 01:31:05', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7924851505, '8594430079', 'Abdii69687', NULL, NULL, NULL, 'Abdii@', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-22 12:36:44', '2026-08-22 12:36:44', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7940665121, '8594430079', 'Lastkevi16', NULL, NULL, NULL, 'Łãšŧ Ķ€vĩ', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-03 15:40:36', '2026-08-03 15:40:36', NULL, NULL, '0.00', '251996085594', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (7964335167, '8594430079', '', NULL, NULL, NULL, 'Ab', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-28 03:38:12', '2026-08-28 03:38:12', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8004252817, '8594430079', 'local_user', NULL, NULL, NULL, 'Hassan Mohammed', '', 'https://t.me/i/userpic/320/L7rSTVwMooZWOmW6kGBvu14ZZoGWmkG8njqJ9Fb_tDoBi4Y_XRZFvTX1bysQPl1X.svg', '0.00', 0, 'telegram', '2026-08-27 11:20:18', '2026-08-27 11:11:56', '2026-08-27 11:11:56', NULL, NULL, '0.00', '251914485980', 1, 'REFAB3DD5817', NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8067327358, '8594430079', '', NULL, NULL, NULL, 'Mu!&', 'T', NULL, '0.00', 0, 'telegram', NULL, '2026-08-05 10:22:56', '2026-08-05 10:22:56', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8118375566, '8594430079', 'Zakey_19', NULL, NULL, NULL, 'Zakey', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-06 08:04:30', '2026-08-06 08:04:30', NULL, NULL, '0.00', '251936049600', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8157289954, '8594430079', '', NULL, NULL, NULL, 'Birahane', 'Bale', NULL, '0.00', 0, 'telegram', NULL, '2026-08-26 17:35:56', '2026-08-26 17:35:56', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8192315149, '8594430079', 'Huck2o', NULL, NULL, NULL, '𝐍𝐨 𝐫𝐢𝐬𝐤 𝐧𝐨 𝐟𝐞𝐫𝐫𝐚𝐫𝐢', '', NULL, '0.00', 0, 'telegram', NULL, '2026-07-30 16:49:41', '2026-07-30 16:49:41', NULL, NULL, '0.00', '251952561321', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8272824183, '8594430079', '', NULL, NULL, NULL, 'Muktar', 'HAJI', NULL, '0.00', 0, 'telegram', NULL, '2026-08-21 12:48:40', '2026-08-21 12:48:39', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8277024092, '8594430079', '', NULL, NULL, NULL, 'Tena', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-03 15:46:04', '2026-08-03 15:46:04', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8289337032, '8594430079', 'local_user', NULL, NULL, NULL, 'ክርቲያኖ እሮናዶ', '', 'https://t.me/i/userpic/320/EqGsj6e_CHggR3dorkTNQ-NYmlTN3zSPL6SFliVk6f6pP5jb7ZzGHRufYADIvtvh.svg', '0.00', 0, 'telegram', '2026-08-27 03:22:48', '2026-08-27 03:22:11', '2026-08-27 03:22:11', NULL, NULL, '0.00', NULL, 0, 'REF0C4F54032', NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8319019959, '8594430079', 'samuti901', NULL, NULL, NULL, 'Samutiye❤', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-23 08:33:54', '2026-08-23 08:33:54', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8334158550, '8594430079', '', NULL, NULL, NULL, 'Tamiru', 'Tona', NULL, '0.00', 0, 'telegram', NULL, '2026-08-21 20:05:08', '2026-08-21 20:05:08', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8387204219, '8594430079', '', NULL, NULL, NULL, 'Chali', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-06 07:18:55', '2026-08-06 07:18:55', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8402053747, '8594430079', '', NULL, NULL, NULL, 'Ashagire', 'Ejere', NULL, '0.00', 0, 'telegram', NULL, '2026-08-22 05:25:54', '2026-08-22 05:25:54', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8447084843, '8594430079', '', NULL, NULL, NULL, 'Moke', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-05 15:04:09', '2026-08-05 15:04:09', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8498595079, '8594430079', 'local_user', NULL, NULL, NULL, 'Natnael', 'Melkamu', 'https://t.me/i/userpic/320/t0xcm7IZWFVSvKya1WQQM1PZrpcZj1XMeytH9Ts6l5gQ9yQvFMKtGWZECDtCP27A.svg', '0.00', 0, 'telegram', '2026-08-27 08:04:36', '2026-08-27 08:02:49', '2026-08-27 08:02:49', NULL, NULL, '0.00', NULL, 0, 'REF38BDBC079', NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8503485288, '8594430079', '', NULL, NULL, NULL, 'jalu', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-21 15:18:31', '2026-08-21 15:18:31', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8525871365, '8594430079', 'KHON_PANHABOTH239', NULL, NULL, NULL, 'PANHABOTHHHH', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-24 09:16:45', '2026-08-24 09:16:45', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8545191742, '8594430079', '', NULL, NULL, NULL, 'Zdbdiyos', 'Elias', NULL, '0.00', 0, 'telegram', NULL, '2026-08-22 17:34:25', '2026-08-22 17:34:25', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8556068244, '8594430079', 'Anuwarabbazinab', NULL, NULL, NULL, 'Anuwar', 'Abazinab', NULL, '0.00', 0, 'telegram', NULL, '2026-08-21 21:07:38', '2026-08-21 21:07:38', NULL, NULL, '0.00', '251992547806', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8574242534, '8594430079', '', NULL, NULL, NULL, 'Ït\'s Mê Zølã', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-06 07:35:02', '2026-08-06 07:35:02', NULL, NULL, '0.00', '251931269016', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8620303412, '8594430079', '', NULL, NULL, NULL, '⚽️𝙘𝙧7 🐐⚽️', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-22 15:38:33', '2026-08-22 15:38:33', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8632840849, '8594430079', '', NULL, NULL, NULL, 'Hussen', 'Husu', NULL, '0.00', 0, 'telegram', NULL, '2026-08-06 07:47:31', '2026-08-06 07:47:31', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8637911445, '8594430079', 'local_user', NULL, NULL, NULL, 'L My love🤫 Abduse', 'King', 'https://t.me/i/userpic/320/4xswq-CY5APt2eqc-PIUfu0ePb-aigU8IUSrqTtW9PCXGHO2gC4P8Q863A48qokX.svg', '0.00', 0, 'telegram', '2026-08-27 05:15:43', '2026-08-27 05:13:17', '2026-08-27 05:13:17', NULL, NULL, '0.00', NULL, 0, 'REF47E63B445', NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8646003648, '8594430079', 'local_user', NULL, NULL, NULL, 'Berekat', '', 'https://t.me/i/userpic/320/PpfVR1kHQFDDRmB2LMjk0VGHgvLw0XNYHAUI95ERQJxasExYoV6aLDAKwGgLwY5k.svg', '0.00', 0, 'telegram', '2026-08-27 12:24:58', '2026-08-27 12:08:28', '2026-08-27 12:08:28', NULL, NULL, '0.00', '251908441422', 1, 'REFD3560B648', NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8651926046, '8594430079', '', NULL, NULL, NULL, 'Ashebir', 'Paulos', NULL, '0.00', 0, 'telegram', NULL, '2026-08-23 08:41:49', '2026-08-23 08:41:49', NULL, NULL, '0.00', '251923713645', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8677767312, '8594430079', '', NULL, NULL, NULL, 'mrx43', '', NULL, '0.00', 0, 'telegram', NULL, '2026-07-21 18:39:54', '2026-07-21 18:39:54', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8680813598, '8594430079', 'girlpop19', NULL, NULL, NULL, 'Ğřįł', '❤️‍🔥', NULL, '0.00', 0, 'telegram', NULL, '2026-08-12 02:16:09', '2026-08-12 02:16:09', NULL, NULL, '0.00', '251930443465', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8713604062, '8594430079', '', NULL, NULL, NULL, 'Life Is', 'Mistak', NULL, '0.00', 0, 'telegram', NULL, '2026-08-03 15:45:57', '2026-08-03 15:45:57', NULL, NULL, '0.00', '251997506878', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8718874923, '8594430079', 'Salahweyn', NULL, NULL, NULL, 'Befast', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-21 16:03:51', '2026-08-21 16:03:51', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8731110698, '8594430079', '', NULL, NULL, NULL, 'Y͟a͟y͟a͟', 'm͟a͟n͟', 'https://t.me/i/userpic/320/xrjwqL2QLlTmbalFgKUmMoM_DP2GiobRi3B3vsDfvEodZtBmsXVBUUEwaRyUA36w.svg', '0.00', 0, 'telegram', '2026-08-27 08:35:37', '2026-08-27 08:35:41', '2026-08-27 08:35:37', NULL, NULL, '0.00', NULL, 0, 'REFC3A842698', NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8740935703, '8594430079', '', NULL, NULL, NULL, 'Ⓕ ❓🇯🇲Ⓘ ❓🇯🇲Ⓣ ❓🇯🇲Ⓢ ❓🇯🇲Ⓤ❓🇯🇲 Ⓜ ⓈⒽⒶⓈⒽⒶⓂⒶⓃⒶ🇯🇲🇯🇲🇯🇲🇯🇲', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-27 12:11:09', '2026-08-27 12:11:09', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8748690665, '8594430079', 'local_user', NULL, NULL, NULL, 'Benji', '', 'https://t.me/i/userpic/320/kIrOwo965HFl9pFNd7XzJ1lpejF-OmJyuHtddHHYn2O7K85StcMdCG8FyeTSYbrt.svg', '0.00', 0, 'telegram', '2026-08-29 11:45:42', '2026-08-29 11:44:15', '2026-08-29 11:44:08', NULL, NULL, '0.00', NULL, 0, 'REF61C85D665', NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8758552612, '8594430079', 'abdiifiqir', NULL, NULL, NULL, 'Abdii fiqir', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-22 14:58:47', '2026-08-22 14:58:47', NULL, NULL, '0.00', '251932708727', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8776401101, '8594430079', '', NULL, NULL, NULL, 'Santos', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-16 00:04:32', '2026-08-16 00:04:32', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8795789147, '8594430079', 'LLeu26', NULL, NULL, NULL, 'በማያገባህ', 'አትግባ', NULL, '0.00', 0, 'telegram', NULL, '2026-08-27 01:01:27', '2026-08-27 01:01:27', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8797783004, '8594430079', 'local_user', NULL, NULL, NULL, 'Cali', 'Nuur', 'https://t.me/i/userpic/320/fqxVmoD-wNEDr1GkhWmGXfI-6LmlI0JSwd8U0Q253FMyI8fTZgSAsrKKW-qmXJ3i.svg', '0.00', 0, 'telegram', '2026-08-27 03:15:45', '2026-08-27 03:15:38', '2026-08-27 03:15:38', NULL, NULL, '0.00', NULL, 0, 'REFCD77CD004', NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8811506786, '8594430079', '', NULL, NULL, NULL, 'Dine', 'Mohammed', NULL, '0.00', 0, 'telegram', NULL, '2026-08-22 17:16:53', '2026-08-22 17:16:53', NULL, NULL, '0.00', '251948708910', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8856954899, '8594430079', '', NULL, NULL, NULL, 'Berekat', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-21 15:19:51', '2026-08-21 15:19:51', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8863139440, '8594430079', '', NULL, NULL, NULL, 'BAjAj', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-22 18:43:49', '2026-08-22 18:43:49', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8866578732, '8594430079', 'ydnegeni', NULL, NULL, NULL, 'ይድነቃቻው', 'ዮናስ', NULL, '0.00', 0, 'telegram', NULL, '2026-08-05 10:22:31', '2026-08-05 10:22:31', NULL, NULL, '0.00', '251907496430', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8870787135, '8594430079', '', NULL, NULL, NULL, 'Gammachu', 'Jalalaa', NULL, '0.00', 0, 'telegram', NULL, '2026-08-22 19:34:43', '2026-08-22 19:34:43', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8872856998, '8594430079', 'Empcapricorn', NULL, NULL, NULL, 'ᎬᴍᴘㅤᏟᴀᴘʀɪᴄᴏʀɴㅤᏚᴛᴏʀᴇ', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-13 06:11:12', '2026-08-13 06:11:12', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8894389342, '8594430079', '', NULL, NULL, NULL, 'Beri', 'Beki', NULL, '0.00', 0, 'telegram', NULL, '2026-08-22 16:01:54', '2026-08-22 16:01:54', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8898696611, '8594430079', '', NULL, NULL, NULL, 'Yasmin', 'Yasu', NULL, '0.00', 0, 'telegram', NULL, '2026-08-05 15:06:54', '2026-08-05 15:06:54', NULL, NULL, '0.00', '251910602041', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8912888547, '8594430079', '', NULL, NULL, NULL, 'Abiti. Ingda', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-22 02:01:13', '2026-08-22 02:01:13', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8912981445, '8594430079', 'henenmarket', NULL, NULL, NULL, 'Hemen', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-05 13:12:45', '2026-08-05 13:12:45', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8915604760, '8594430079', '', NULL, NULL, NULL, 'Дарина', 'Соколов', NULL, '0.00', 0, 'telegram', NULL, '2026-08-23 16:19:01', '2026-08-23 16:19:01', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8919655417, '8594430079', '', NULL, NULL, NULL, 'Kabraraw', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-05 10:06:04', '2026-08-05 10:06:03', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8920191906, '8594430079', '', NULL, NULL, NULL, 'ይበልጣል', 'ደጉ', NULL, '0.00', 0, 'telegram', NULL, '2026-08-23 01:37:10', '2026-08-23 01:37:10', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8923089858, '8594430079', '', NULL, NULL, NULL, 'ፊደል', 'ፊደል', NULL, '0.00', 0, 'telegram', NULL, '2026-08-05 15:22:52', '2026-08-05 15:22:52', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8942978406, '8594430079', '', NULL, NULL, NULL, 'Roobaa 4', '4', NULL, '0.00', 0, 'telegram', NULL, '2026-08-21 20:58:19', '2026-08-21 20:58:19', NULL, NULL, '0.00', '251995807544', 1, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8948651119, '8594430079', '', NULL, NULL, NULL, 'Brayan', 'Coulibaly', NULL, '0.00', 0, 'telegram', NULL, '2026-08-23 04:52:54', '2026-08-23 04:52:54', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8973014085, '8594430079', '', NULL, NULL, NULL, 'ሚki⚔️', '', NULL, '0.00', 0, 'telegram', NULL, '2026-08-21 15:01:41', '2026-08-21 15:01:41', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8997701038, '8594430079', 'local_user', NULL, NULL, NULL, 'Fozi', '@zuzu6396', 'https://t.me/i/userpic/320/rztr_f6U2xfZpaox43rdra-A9jiuBQfSujooYzDHwQcqsqF2jrirKe0eYJEQy2L7.svg', '0.00', 0, 'telegram', '2026-08-26 18:49:08', '2026-08-26 18:48:51', '2026-08-26 18:48:50', NULL, NULL, '0.00', NULL, 0, 'REF1C5355038', NULL, NULL);
INSERT INTO `auth` (`tg_id`, `bot_id`, `username`, `password_hash`, `google_id`, `email`, `first_name`, `last_name`, `photo_url`, `balance`, `is_blocked`, `auth_provider`, `last_login`, `last_seen`, `created_at`, `last_deposit`, `last_order`, `total_spent`, `phone_number`, `phone_verified`, `referral_code`, `referred_by`, `refers`) VALUES (8999648940, '8594430079', '', NULL, NULL, NULL, 'Nastish', 'Bashir', NULL, '0.00', 0, 'telegram', NULL, '2026-08-21 15:26:49', '2026-08-21 15:26:49', NULL, NULL, '0.00', NULL, 0, NULL, NULL, NULL);

-- --------------------------------------------------------
-- Table structure & data for: `broadcast_messages`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `broadcast_messages`;
CREATE TABLE "broadcast_messages" (
  "id" int NOT NULL AUTO_INCREMENT,
  "broadcast_id" int NOT NULL,
  "tg_id" varchar(255) NOT NULL,
  "telegram_message_id" int NOT NULL,
  "status" varchar(50) DEFAULT 'sent',
  "error_message" text,
  "created_at" datetime DEFAULT CURRENT_TIMESTAMP,
  "custom_message" text,
  "bot_id" varchar(50) DEFAULT NULL,
  PRIMARY KEY ("id"),
  KEY "broadcast_id" ("broadcast_id"),
  KEY "idx_broadcast_messages_bot_id" ("bot_id"),
  KEY "idx_broadcast_messages_tg_id" ("tg_id"),
  KEY "idx_broadcast_messages_status" ("status"),
  KEY "idx_broadcast_messages_created_at" ("created_at"),
  CONSTRAINT "broadcast_messages_ibfk_1" FOREIGN KEY ("broadcast_id") REFERENCES "broadcasts" ("id") ON DELETE CASCADE
);

-- --------------------------------------------------------
-- Table structure & data for: `broadcasts`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `broadcasts`;
CREATE TABLE "broadcasts" (
  "id" int NOT NULL AUTO_INCREMENT,
  "message" text NOT NULL,
  "image_url" varchar(512) DEFAULT NULL,
  "created_at" datetime DEFAULT CURRENT_TIMESTAMP,
  "btn_text" varchar(255) DEFAULT 0x4F70656E2041707020F09F8EB5,
  "btn_url" varchar(512) DEFAULT 'https://musical-caramel-cae47e.netlify.app/',
  "bot_id" varchar(50) DEFAULT NULL,
  PRIMARY KEY ("id"),
  KEY "idx_broadcasts_bot_id" ("bot_id"),
  KEY "idx_broadcasts_created_at" ("created_at")
);

-- --------------------------------------------------------
-- Table structure & data for: `chat_messages`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `chat_messages`;
CREATE TABLE "chat_messages" (
  "id" int NOT NULL AUTO_INCREMENT,
  "user_id" varchar(50) NOT NULL,
  "message" text NOT NULL,
  "is_admin" tinyint(1) DEFAULT '0',
  "created_at" timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY ("id")
);

-- --------------------------------------------------------
-- Table structure & data for: `deposits`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `deposits`;
CREATE TABLE "deposits" (
  "id" int NOT NULL AUTO_INCREMENT,
  "user_id" bigint NOT NULL,
  "bot_id" varchar(50) COLLATE utf8mb4_general_ci DEFAULT NULL,
  "amount" decimal(12,2) NOT NULL,
  "tx_ref" varchar(100) COLLATE utf8mb4_general_ci NOT NULL,
  "chapa_tx_ref" varchar(100) COLLATE utf8mb4_general_ci DEFAULT NULL,
  "checkout_url" varchar(500) COLLATE utf8mb4_general_ci DEFAULT NULL,
  "reference_id" varchar(255) COLLATE utf8mb4_general_ci DEFAULT '',
  "status" varchar(50) COLLATE utf8mb4_general_ci DEFAULT 'pending',
  "chapa_response" longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin,
  "created_at" datetime DEFAULT CURRENT_TIMESTAMP,
  "completed_at" datetime DEFAULT NULL,
  PRIMARY KEY ("id"),
  UNIQUE KEY "idx_tx_ref" ("tx_ref"),
  KEY "idx_deposits_user_id" ("user_id"),
  KEY "idx_deposits_status_created" ("status","created_at"),
  KEY "idx_deposits_bot_id" ("bot_id"),
  CONSTRAINT "deposits_chk_1" CHECK (json_valid(`chapa_response`))
);

INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (765, 5989837478, '8594430079', '100.00', 'DEP-5989837478-1787751404-2298afdc', NULL, 'https://checkout.chapa.co/checkout/payment/f382TNgUVyBUJXxHzpNQaKj4nCpQph7ta7VIMzhlepEm3', '', 'pending', NULL, '2026-08-26 10:36:44', NULL);
INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (766, 5989837478, '8594430079', '100.00', 'DEP-5989837478-1787751405-a73431f7', NULL, 'https://checkout.chapa.co/checkout/payment/IYYPBQEGOgERs0TkFGXZ9zJIxlxUcj4VmEaxfnEYa1vXm', '', 'pending', NULL, '2026-08-26 10:36:45', NULL);
INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (767, 5989837478, '8594430079', '100.00', 'DEP-5989837478-1787751856-c7d02d68', NULL, 'https://checkout.chapa.co/checkout/payment/aQYDdDAfdtqoY6EHwxLRC3gfbQ1RPLKY8RB39CrBmYgSi', '', 'pending', NULL, '2026-08-26 10:44:16', NULL);
INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (768, 5989837478, '8594430079', '100.00', 'DEP-5989837478-1787751857-e9781de8', NULL, 'https://checkout.chapa.co/checkout/payment/MNKELtr8YhGJNUYS7qIyUHkw3K6LPSNL8D3CS3E97UvMU', '', 'failed', NULL, '2026-08-26 10:44:17', NULL);
INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (769, 5989837478, '8594430079', '100.00', 'DEP-5989837478-1787751960-6f19fb0c', 'APHAcSFqS0gr', 'https://checkout.chapa.co/checkout/payment/ghk5STFLPDNJ9d79spPMCUDwZEQIlTzetr5lXBEhidIMW', '', 'success', '{"message":"Payment details fetched successfully","status":"success","data":{"first_name":"Bereket","last_name":"Haile","email":"customer@paxyo.com","phone_number":"251912796158","currency":"ETB","amount":100,"charge":2.5,"mode":"live","method":"telebirr","type":"API","status":"success","reference":"APHAcSFqS0gr","tx_ref":"DEP-5989837478-1787751960-6f19fb0c","customization":{"title":"Paxyo Deposit","description":"Wallet deposit","logo":null},"meta":{"hide_receipt":true},"created_at":"2026-08-26T13:46:16.000000Z","updated_at":"2026-08-26T13:46:36.000000Z"}}', '2026-08-26 10:46:00', '2026-08-26 10:47:03');
INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (770, 5989837478, '8594430079', '10.00', 'DEP-5989837478-1787752065-d8e5d363', NULL, 'https://checkout.chapa.co/checkout/payment/sR1tgqHH0B4eQynkIx3THGZ9MUgGMnALLhGnSvEHskeyl', '', 'pending', NULL, '2026-08-26 10:47:49', NULL);
INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (772, 8157289954, '8594430079', '10000.00', 'DEP-8157289954-1787776717-06cce703', NULL, 'https://checkout.chapa.co/checkout/payment/oHiZdmIXqVuynvfI9J2PP3YoxiXACSr5g6O2NKepYmgp2', '', 'pending', NULL, '2026-08-26 17:38:37', NULL);
INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (773, 8157289954, '8594430079', '100.00', 'DEP-8157289954-1787776745-4d8b562f', NULL, 'https://checkout.chapa.co/checkout/payment/eZ2j317FKnIf6mTJSqcG7crLF8KtKFPRKEvjuGoRYpnLW', '', 'pending', NULL, '2026-08-26 17:39:05', NULL);
INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (774, 8157289954, '8594430079', '100.00', 'DEP-8157289954-1787776746-1f569f71', NULL, 'https://checkout.chapa.co/checkout/payment/XxYSXkawammXPNJTILRh8QAPETDsw1hIXUwISi1f19Cwa', '', 'pending', NULL, '2026-08-26 17:39:06', NULL);
INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (775, 8997701038, '8594430079', '10.00', 'DEP-8997701038-1787780993-5bedb0c3', NULL, 'https://checkout.chapa.co/checkout/payment/r488mS4HsRs1M2MWyTJvBzj2nsajVcBVFsKykf48KsdOU', '', 'pending', NULL, '2026-08-26 18:49:53', NULL);
INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (826, 8797783004, '8594430079', '23.00', 'DEP-8797783004-1787811392-b5347998', NULL, 'https://checkout.chapa.co/checkout/payment/SssvrQ4xT0F4tS7iF0rUo5lrclasPqb5rfDA8ztA0N70H', '', 'pending', NULL, '2026-08-27 03:16:33', NULL);
INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (827, 8797783004, '8594430079', '23.00', 'DEP-8797783004-1787811393-de2fdf13', NULL, 'https://checkout.chapa.co/checkout/payment/e8Mp6yOq3L5UBvXkP4DoA0em4TTfuZvCdOEq8MQDJzOZs', '', 'pending', NULL, '2026-08-27 03:16:34', NULL);
INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (842, 7486511039, '8594430079', '10.00', 'DEP-7486511039-1787833107-ee14b7e9', NULL, 'https://checkout.chapa.co/checkout/payment/WfUm6Utx8sdHJKDYQVscsM79FRSaI2PInjY6N1tuu0tap', '', 'pending', NULL, '2026-08-27 09:18:27', NULL);
INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (843, 7486511039, '8594430079', '10.00', 'DEP-7486511039-1787833108-4526e475', NULL, 'https://checkout.chapa.co/checkout/payment/86FsGDV7wr3BkFQV0nXovuo45LamvOlUFb89q2p7QnS1r', '', 'pending', NULL, '2026-08-27 09:18:29', NULL);
INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (844, 7486511039, '8594430079', '10.00', 'DEP-7486511039-1787833109-05f083bb', NULL, 'https://checkout.chapa.co/checkout/payment/YH1gIWqzeP1fJ7x6naKmtiNW5DmG6uiuy4DMWlfmUzm30', '', 'pending', NULL, '2026-08-27 09:18:29', NULL);
INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (845, 7486511039, '8594430079', '10.00', 'DEP-7486511039-1787833199-f55ec15c', NULL, 'https://checkout.chapa.co/checkout/payment/vqLPsFCNke0WRrWgL6IEWjrcivBbwagPrsDmFVkZ7e7n7', '', 'pending', NULL, '2026-08-27 09:19:59', NULL);
INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (847, 8646003648, '8594430079', '10.00', 'DEP-8646003648-1787843541-3896de5e', NULL, 'https://checkout.chapa.co/checkout/payment/QxYZZGhh3wDrSNICTL5TajwvV38wmEXvIjhe1IazRpXdk', '', 'pending', NULL, '2026-08-27 12:12:21', NULL);
INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (848, 8646003648, '8594430079', '10.00', 'DEP-8646003648-1787843545-ea276405', NULL, 'https://checkout.chapa.co/checkout/payment/ffIrD0TFzg9e4d2dpjU4y2T6lQnWc3cSPoNNQCukbWsBZ', '', 'pending', NULL, '2026-08-27 12:12:25', NULL);
INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (849, 8646003648, '8594430079', '1000.00', 'DEP-8646003648-1787843746-de9c53d4', NULL, 'https://checkout.chapa.co/checkout/payment/QpIwZlO6nqDfaYX0U4zVsagbrAFfMcP6KoKqnZ9NcOO9X', '', 'failed', NULL, '2026-08-27 12:15:47', NULL);
INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (850, 8646003648, '8594430079', '1000.00', 'DEP-8646003648-1787843859-8208f447', NULL, 'https://checkout.chapa.co/checkout/payment/90ijwZm7IyZXEgsOtjM57NitKg4dolMzQopKrj1LPpipk', '', 'failed', NULL, '2026-08-27 12:17:39', NULL);
INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (851, 8646003648, '8594430079', '100.00', 'DEP-8646003648-1787843933-7cc8eff5', NULL, 'https://checkout.chapa.co/checkout/payment/UpYVe9NgrdORILD3zyJ3UWq9HEWUFPEixrNLPdhdPCVWz', '', 'failed', NULL, '2026-08-27 12:18:53', NULL);
INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (852, 8646003648, '8594430079', '110.00', 'DEP-8646003648-1787844042-5936a4ff', NULL, 'https://checkout.chapa.co/checkout/payment/12hkOC1mWWUdnOIvmWRoazJmHmeA7Po2SIOGSqs4dpqZO', '', 'failed', NULL, '2026-08-27 12:20:42', NULL);
INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (853, 8646003648, '8594430079', '110.00', 'DEP-8646003648-1787844046-d46a1c19', NULL, 'https://checkout.chapa.co/checkout/payment/1wrPHTqzTaosQ5qY7wqsV12NrMO09naokzfiIMqQfvr19', '', 'pending', NULL, '2026-08-27 12:20:47', NULL);
INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (854, 8646003648, '8594430079', '110.00', 'DEP-8646003648-1787844079-8432f1b9', NULL, 'https://checkout.chapa.co/checkout/payment/f3gk0OrU9nt6Xgg2Y37YaeGmH8mFujCBiwTg9HZlhqr1p', '', 'pending', NULL, '2026-08-27 12:21:20', NULL);
INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (855, 8646003648, '8594430079', '10.00', 'DEP-8646003648-1787844083-fce802da', NULL, 'https://checkout.chapa.co/checkout/payment/TizJavxkFLAn5SYajNvC4QLT4TutonIKtKJgIzbm750hd', '', 'pending', NULL, '2026-08-27 12:21:23', NULL);
INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (856, 8646003648, '8594430079', '10.00', 'DEP-8646003648-1787844226-ace034f2', NULL, 'https://checkout.chapa.co/checkout/payment/rwkp94zTYhJerfpchltyOCfKREWd1M6Cr3lMsivOBKZQU', '', 'pending', NULL, '2026-08-27 12:23:46', NULL);
INSERT INTO `deposits` (`id`, `user_id`, `bot_id`, `amount`, `tx_ref`, `chapa_tx_ref`, `checkout_url`, `reference_id`, `status`, `chapa_response`, `created_at`, `completed_at`) VALUES (857, 8646003648, '8594430079', '10.00', 'DEP-8646003648-1787844226-ac73c1e5', NULL, 'https://checkout.chapa.co/checkout/payment/si8xwxMtvXROaplI8GyPGKgesyYgT7iuOJklVXJiU8NzF', '', 'pending', NULL, '2026-08-27 12:23:47', NULL);

-- --------------------------------------------------------
-- Table structure & data for: `holidays`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `holidays`;
CREATE TABLE "holidays" (
  "id" int NOT NULL AUTO_INCREMENT,
  "name" varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  "discount_percent" int DEFAULT '0',
  "status" varchar(50) COLLATE utf8mb4_general_ci DEFAULT 'inactive',
  "start_date" date DEFAULT NULL,
  "end_date" date DEFAULT NULL,
  PRIMARY KEY ("id"),
  KEY "idx_holidays_status" ("status")
);

-- --------------------------------------------------------
-- Table structure & data for: `orders`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `orders`;
CREATE TABLE "orders" (
  "id" int NOT NULL AUTO_INCREMENT,
  "user_id" bigint NOT NULL,
  "bot_id" varchar(50) COLLATE utf8mb4_general_ci DEFAULT NULL,
  "api_order_id" int DEFAULT NULL,
  "service_id" int DEFAULT NULL,
  "reseller_cost" decimal(10,2) DEFAULT '0.00',
  "target_link" text COLLATE utf8mb4_general_ci,
  "service_name" varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  "link" text COLLATE utf8mb4_general_ci,
  "quantity" int DEFAULT NULL,
  "charge" decimal(10,2) DEFAULT '0.00',
  "status" varchar(50) COLLATE utf8mb4_general_ci DEFAULT 'pending',
  "custom_fields" longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin,
  "remains" int DEFAULT '0',
  "start_count" int DEFAULT '0',
  "created_at" datetime DEFAULT CURRENT_TIMESTAMP,
  "updated_at" datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY ("id"),
  KEY "idx_orders_user_id" ("user_id"),
  KEY "idx_orders_status_created" ("status","created_at"),
  KEY "idx_orders_bot_id" ("bot_id"),
  CONSTRAINT "orders_chk_1" CHECK (json_valid(`custom_fields`))
);

INSERT INTO `orders` (`id`, `user_id`, `bot_id`, `api_order_id`, `service_id`, `reseller_cost`, `target_link`, `service_name`, `link`, `quantity`, `charge`, `status`, `custom_fields`, `remains`, `start_count`, `created_at`, `updated_at`) VALUES (736, 5989837478, '8594430079', 72321656, 5197, '0.94', 'Bereket27', 'TikTok Followers [ USA 🇺🇸 ] [ Max 1M ] | HQ Accounts | Cancel Enable | Low Drop | No Refill ⚠️ | Instant Start | Day 50K 🚀', 'Bereket27', 10, '10.20', 'completed', NULL, 0, 89, '2026-08-26 10:48:20', '2026-08-27 07:20:12');
INSERT INTO `orders` (`id`, `user_id`, `bot_id`, `api_order_id`, `service_id`, `reseller_cost`, `target_link`, `service_name`, `link`, `quantity`, `charge`, `status`, `custom_fields`, `remains`, `start_count`, `created_at`, `updated_at`) VALUES (752, 5989837478, '8594430079', 72388645, 1073, '3.30', 'berekethaile27', 'TikTok Followers [ Max 1M ] | 100% Real Accounts with Posts | Cancel Enable | No Refill ⚠️ | Instant Start | Day 50K 🚀', 'berekethaile27', 50, '36.00', 'pending', NULL, 50, 0, '2026-08-27 07:22:09', '2026-08-27 07:22:15');
INSERT INTO `orders` (`id`, `user_id`, `bot_id`, `api_order_id`, `service_id`, `reseller_cost`, `target_link`, `service_name`, `link`, `quantity`, `charge`, `status`, `custom_fields`, `remains`, `start_count`, `created_at`, `updated_at`) VALUES (755, 460529558, '8594430079', 72487746, 2720, '0.39', 'https://vt.tiktok.com/ZSVGab7aa/', 'TikTok Video Views [ Max 100M ] | No Drop Since 30 Days | Cancel Enable | 365 Days ♻️ | Instant Start | Day 10M 🚀', 'https://vt.tiktok.com/ZSVGab7aa/', 100, '2.80', 'completed', NULL, 0, 0, '2026-08-28 12:36:08', '2026-08-28 12:38:11');

-- --------------------------------------------------------
-- Table structure & data for: `otp_verifications`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `otp_verifications`;
CREATE TABLE "otp_verifications" (
  "id" int NOT NULL AUTO_INCREMENT,
  "tg_id" varchar(50) NOT NULL,
  "phone_number" varchar(20) NOT NULL,
  "otp" varchar(6) NOT NULL,
  "expires_at" datetime NOT NULL,
  "created_at" timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY ("id"),
  UNIQUE KEY "unique_tg_id" ("tg_id"),
  KEY "idx_otp_verifications_created_at" ("created_at")
);

INSERT INTO `otp_verifications` (`id`, `tg_id`, `phone_number`, `otp`, `expires_at`, `created_at`) VALUES (12, '7159821786', '251993960702', '8195', '2026-06-01 12:26:59', '2026-06-01 12:16:29');
INSERT INTO `otp_verifications` (`id`, `tg_id`, `phone_number`, `otp`, `expires_at`, `created_at`) VALUES (35, '7573961936', '098686031', '3387', '2026-06-05 13:40:16', '2026-06-05 13:29:42');
INSERT INTO `otp_verifications` (`id`, `tg_id`, `phone_number`, `otp`, `expires_at`, `created_at`) VALUES (48, '7360255928', '0989146464', '9331', '2026-06-06 20:53:41', '2026-06-06 20:43:41');
INSERT INTO `otp_verifications` (`id`, `tg_id`, `phone_number`, `otp`, `expires_at`, `created_at`) VALUES (54, '5928771903', '07717679691', '3695', '2026-06-19 11:35:55', '2026-06-13 08:03:09');
INSERT INTO `otp_verifications` (`id`, `tg_id`, `phone_number`, `otp`, `expires_at`, `created_at`) VALUES (75, '7115890811', '989774595', '2404', '2026-06-14 01:57:17', '2026-06-14 01:47:17');
INSERT INTO `otp_verifications` (`id`, `tg_id`, `phone_number`, `otp`, `expires_at`, `created_at`) VALUES (106, '6912633019', '251986411919', '6836', '2026-06-23 17:34:08', '2026-06-23 17:24:08');
INSERT INTO `otp_verifications` (`id`, `tg_id`, `phone_number`, `otp`, `expires_at`, `created_at`) VALUES (127, '7467537669', '251994375486', '2797', '2026-06-30 06:10:45', '2026-06-30 06:00:46');
INSERT INTO `otp_verifications` (`id`, `tg_id`, `phone_number`, `otp`, `expires_at`, `created_at`) VALUES (129, '2030466394', '926937509', '9171', '2026-06-30 17:17:02', '2026-06-30 17:06:53');
INSERT INTO `otp_verifications` (`id`, `tg_id`, `phone_number`, `otp`, `expires_at`, `created_at`) VALUES (133, '7511396949', '251970514596', '7042', '2026-07-01 19:04:55', '2026-07-01 18:54:55');
INSERT INTO `otp_verifications` (`id`, `tg_id`, `phone_number`, `otp`, `expires_at`, `created_at`) VALUES (161, '6273966715', '251979722897', '3763', '2026-07-25 08:15:07', '2026-07-25 08:05:07');
INSERT INTO `otp_verifications` (`id`, `tg_id`, `phone_number`, `otp`, `expires_at`, `created_at`) VALUES (186, '7345010442', '251726430133', '8163', '2026-08-02 00:04:10', '2026-08-01 23:54:10');
INSERT INTO `otp_verifications` (`id`, `tg_id`, `phone_number`, `otp`, `expires_at`, `created_at`) VALUES (193, '5679910538', '901769535', '9472', '2026-08-05 10:07:23', '2026-08-05 09:57:23');
INSERT INTO `otp_verifications` (`id`, `tg_id`, `phone_number`, `otp`, `expires_at`, `created_at`) VALUES (210, '7048311314', '251933609542', '9445', '2026-08-10 16:07:11', '2026-08-10 15:57:11');
INSERT INTO `otp_verifications` (`id`, `tg_id`, `phone_number`, `otp`, `expires_at`, `created_at`) VALUES (214, '398265524', '931638963', '9320', '2026-08-18 02:31:46', '2026-08-17 17:55:33');
INSERT INTO `otp_verifications` (`id`, `tg_id`, `phone_number`, `otp`, `expires_at`, `created_at`) VALUES (220, '933955823', '251991847904', '9459', '2026-08-19 04:00:05', '2026-08-19 03:50:05');
INSERT INTO `otp_verifications` (`id`, `tg_id`, `phone_number`, `otp`, `expires_at`, `created_at`) VALUES (228, '1652144139', '251942421518', '7436', '2026-08-20 16:26:05', '2026-08-20 16:16:05');
INSERT INTO `otp_verifications` (`id`, `tg_id`, `phone_number`, `otp`, `expires_at`, `created_at`) VALUES (246, '8341065287', '908737321', '4533', '2026-08-23 15:40:00', '2026-08-23 15:30:00');
INSERT INTO `otp_verifications` (`id`, `tg_id`, `phone_number`, `otp`, `expires_at`, `created_at`) VALUES (250, '1514829332', '977650733', '5494', '2026-08-24 13:10:02', '2026-08-24 13:00:03');

-- --------------------------------------------------------
-- Table structure & data for: `recommended_services`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `recommended_services`;
CREATE TABLE "recommended_services" (
  "id" int NOT NULL AUTO_INCREMENT,
  "service_id" int NOT NULL,
  "bot_id" varchar(50) COLLATE utf8mb4_general_ci DEFAULT NULL,
  PRIMARY KEY ("id"),
  UNIQUE KEY "service_id" ("service_id"),
  KEY "idx_recommended_services_bot_id" ("bot_id")
);

-- --------------------------------------------------------
-- Table structure & data for: `render_env_vars`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `render_env_vars`;
CREATE TABLE "render_env_vars" (
  "id" int NOT NULL AUTO_INCREMENT,
  "service_name" varchar(100) NOT NULL,
  "service_id" varchar(100) NOT NULL,
  "env_key" varchar(255) NOT NULL,
  "env_value" text,
  "updated_at" datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY ("id"),
  UNIQUE KEY "idx_service_key" ("service_name","env_key")
);

INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (1, 'paxyoo', 'srv-d8u2hq7avr4c73a6ug2g', 'DB_PORT', '26020', '2026-08-29 10:49:53');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (2, 'paxyoo', 'srv-d8u2hq7avr4c73a6ug2g', 'DB_NAME', 'defaultdb', '2026-08-29 10:49:53');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (3, 'paxyoo', 'srv-d8u2hq7avr4c73a6ug2g', 'DB_PASS', 'AVNS_D2aSzhI2ObVlQ5HIOw2', '2026-08-29 10:49:53');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (4, 'paxyoo', 'srv-d8u2hq7avr4c73a6ug2g', 'DB_USER', 'avnadmin', '2026-08-29 10:49:53');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (5, 'paxyoo', 'srv-d8u2hq7avr4c73a6ug2g', 'DB_HOST', 'mysql-257083c1-abatejohannes-ad20.d.aivencloud.com', '2026-08-29 10:49:54');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (6, 'paxyoo', 'srv-d8u2hq7avr4c73a6ug2g', 'CHAPA_SECRET_KEY', 'CHASECK-WGUq6JVPIxSmjVSWTebh5UOOcshNscEd', '2026-08-29 10:49:54');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (7, 'paxyoo', 'srv-d8u2hq7avr4c73a6ug2g', 'VITE_CHAPA_PUBLIC_KEY', 'CHAPUBK-3fWBzd7CeuNFXJOotgRqcDkXeWz1OFrT', '2026-08-29 10:49:54');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (8, 'paxyoo', 'srv-d8u2hq7avr4c73a6ug2g', 'VITE_NODE_API_URL', 'https://back9090-1.onrender.com', '2026-08-29 10:49:54');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (9, 'back9090-1', 'srv-d8kk5d7avr4c739jnob0', 'SITE_URL', 'back9090-1.onrender.com', '2026-08-29 10:49:54');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (10, 'back9090-1', 'srv-d8kk5d7avr4c739jnob0', 'CHAPA_SECRET_KEY', 'CHASECK-WGUq6JVPIxSmjVSWTebh5UOOcshNscEd', '2026-08-29 10:49:54');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (11, 'back9090-1', 'srv-d8kk5d7avr4c739jnob0', 'BOT_TOKENS', '8958935808:AAHIKPlmSFX5YhSMvIQuTUba9QC6QUes5xk,8685913219:AAEnT8VjtIQv43hNb6SQGQuRxoTJYpqP6wU,8671087034:AAH75-nIpyl1xUlkOO9PCnHE875Zn41P9CE', '2026-08-29 10:49:55');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (12, 'back9090-1', 'srv-d8kk5d7avr4c739jnob0', 'DB_PORT', '26020', '2026-08-29 10:49:55');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (13, 'back9090-1', 'srv-d8kk5d7avr4c739jnob0', 'DB_NAME', 'defaultdb', '2026-08-29 10:49:55');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (14, 'back9090-1', 'srv-d8kk5d7avr4c739jnob0', 'DB_PASS', 'AVNS_D2aSzhI2ObVlQ5HIOw2', '2026-08-29 10:49:55');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (15, 'back9090-1', 'srv-d8kk5d7avr4c739jnob0', 'DB_USER', 'avnadmin', '2026-08-29 10:49:55');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (16, 'back9090-1', 'srv-d8kk5d7avr4c739jnob0', 'DB_HOST', 'mysql-257083c1-abatejohannes-ad20.d.aivencloud.com', '2026-08-29 10:49:56');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (17, 'back9090-1', 'srv-d8kk5d7avr4c739jnob0', 'GODOFPANEL_API_KEY', '7aed775ad8b88b50a1706db2f35c5eaf', '2026-08-29 10:49:56');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (18, 'back9090-1', 'srv-d8kk5d7avr4c739jnob0', 'BOT_TOKEN', '8958935808:AAHIKPlmSFX5YhSMvIQuTUba9QC6QUes5xk', '2026-08-29 10:49:56');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (19, 'mini-app-admin', 'srv-d8u5550js32c739c3qmg', 'NODE_VERSION', '20', '2026-08-29 10:49:56');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (20, 'padmin121-1', 'srv-da62fmmk1f9s738qt07g', 'SITE_URL', 'https://padmin121-byc7.onrender.com/api', '2026-08-29 10:49:56');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (21, 'padmin121-1', 'srv-da62fmmk1f9s738qt07g', 'PRIMORE_SERVER_URL', 'https://primore-admin-server.onrender.com', '2026-08-29 10:49:56');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (22, 'padmin121-1', 'srv-da62fmmk1f9s738qt07g', 'PRIMORE_API_KEY', '5874c72077ceb857da2ac6ed48816055', '2026-08-29 10:49:57');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (23, 'padmin121-1', 'srv-da62fmmk1f9s738qt07g', 'MIN_DEPOSIT', '10', '2026-08-29 10:49:57');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (24, 'padmin121-1', 'srv-da62fmmk1f9s738qt07g', 'MAX_DEPOSIT', '100000', '2026-08-29 10:49:57');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (25, 'padmin121-1', 'srv-da62fmmk1f9s738qt07g', 'GODOFPANEL_API_KEY', '7aed775ad8b88b50a1706db2f35c5eaf', '2026-08-29 10:49:57');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (26, 'padmin121-1', 'srv-da62fmmk1f9s738qt07g', 'DB_USER', 'avnadmin', '2026-08-29 10:49:57');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (27, 'padmin121-1', 'srv-da62fmmk1f9s738qt07g', 'DB_PORT', '26020', '2026-08-29 10:49:57');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (28, 'padmin121-1', 'srv-da62fmmk1f9s738qt07g', 'DB_PASS', 'AVNS_D2aSzhI2ObVlQ5HIOw2', '2026-08-29 10:49:58');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (29, 'padmin121-1', 'srv-da62fmmk1f9s738qt07g', 'DB_NAME', 'defaultdb', '2026-08-29 10:49:58');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (30, 'padmin121-1', 'srv-da62fmmk1f9s738qt07g', 'DB_HOST', 'mysql-257083c1-abatejohannes-ad20.d.aivencloud.com', '2026-08-29 10:49:58');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (31, 'padmin121-1', 'srv-da62fmmk1f9s738qt07g', 'BOT_TOKEN', '8958935808:AAHIKPlmSFX5YhSMvIQuTUba9QC6QUes5xk', '2026-08-29 10:49:58');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (32, 'padmin121-1', 'srv-da62fmmk1f9s738qt07g', 'ADMIN_USERNAME', 'admin', '2026-08-29 10:49:58');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (33, 'padmin121-1', 'srv-da62fmmk1f9s738qt07g', 'ADMIN_PASSWORD', 'paxyo2026', '2026-08-29 10:49:58');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (34, 'pax_bot121', 'srv-d8p7gl37uimc739tc680', 'DB_PORT', '26020', '2026-08-29 10:49:59');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (35, 'pax_bot121', 'srv-d8p7gl37uimc739tc680', 'DB_NAME', 'defaultdb', '2026-08-29 10:49:59');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (36, 'pax_bot121', 'srv-d8p7gl37uimc739tc680', 'DB_PASS', 'AVNS_D2aSzhI2ObVlQ5HIOw2', '2026-08-29 10:49:59');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (37, 'pax_bot121', 'srv-d8p7gl37uimc739tc680', 'DB_USER', 'avnadmin', '2026-08-29 10:49:59');
INSERT INTO `render_env_vars` (`id`, `service_name`, `service_id`, `env_key`, `env_value`, `updated_at`) VALUES (38, 'pax_bot121', 'srv-d8p7gl37uimc739tc680', 'DB_HOST', 'mysql-257083c1-abatejohannes-ad20.d.aivencloud.com', '2026-08-29 10:49:59');

-- --------------------------------------------------------
-- Table structure & data for: `service_adjustments`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `service_adjustments`;
CREATE TABLE "service_adjustments" (
  "service_id" int NOT NULL,
  "average_time" varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  PRIMARY KEY ("service_id")
);

-- --------------------------------------------------------
-- Table structure & data for: `service_custom`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `service_custom`;
CREATE TABLE "service_custom" (
  "id" int NOT NULL AUTO_INCREMENT,
  "service_id" int NOT NULL,
  "bot_id" varchar(50) COLLATE utf8mb4_general_ci DEFAULT NULL,
  "custom_rate" decimal(10,2) DEFAULT NULL,
  "profit_margin" decimal(5,2) DEFAULT '0.00',
  "is_enabled" tinyint(1) DEFAULT '1',
  "updated_at" datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  "updated_by" varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  "custom_description" text COLLATE utf8mb4_general_ci,
  PRIMARY KEY ("id"),
  UNIQUE KEY "service_id" ("service_id"),
  KEY "idx_service_custom_id" ("service_id"),
  KEY "idx_service_custom_bot_id" ("bot_id")
);

-- --------------------------------------------------------
-- Table structure & data for: `services`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `services`;
CREATE TABLE "services" (
  "id" int NOT NULL AUTO_INCREMENT,
  "category" varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  "name" varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  "type" varchar(100) COLLATE utf8mb4_general_ci NOT NULL DEFAULT 'Default',
  "rate" decimal(10,2) NOT NULL,
  "min" int NOT NULL,
  "max" int NOT NULL,
  "average_time" varchar(100) COLLATE utf8mb4_general_ci NOT NULL DEFAULT 'N/A',
  "refill" tinyint(1) DEFAULT '0',
  "cancel" tinyint(1) DEFAULT '0',
  "created_at" datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY ("id"),
  KEY "idx_services_created_at" ("created_at")
);

INSERT INTO `services` (`id`, `category`, `name`, `type`, `rate`, `min`, `max`, `average_time`, `refill`, `cancel`, `created_at`) VALUES (1, 'Instagram', 'Instagram Followers', 'Default', '150.00', 100, 5000, '1-2 hours', 0, 0, '2026-02-20 20:05:33');
INSERT INTO `services` (`id`, `category`, `name`, `type`, `rate`, `min`, `max`, `average_time`, `refill`, `cancel`, `created_at`) VALUES (2, 'Instagram', 'Instagram Likes', 'Default', '50.00', 20, 1000, '5-30 mins', 0, 0, '2026-02-20 20:05:33');
INSERT INTO `services` (`id`, `category`, `name`, `type`, `rate`, `min`, `max`, `average_time`, `refill`, `cancel`, `created_at`) VALUES (3, 'Instagram', 'Instagram Views', 'Default', '30.00', 100, 10000, '5-30 mins', 0, 0, '2026-02-20 20:05:33');
INSERT INTO `services` (`id`, `category`, `name`, `type`, `rate`, `min`, `max`, `average_time`, `refill`, `cancel`, `created_at`) VALUES (4, 'Instagram', 'Instagram Comments', 'Custom Comments', '200.00', 10, 100, '1-2 hours', 0, 0, '2026-02-20 20:05:33');
INSERT INTO `services` (`id`, `category`, `name`, `type`, `rate`, `min`, `max`, `average_time`, `refill`, `cancel`, `created_at`) VALUES (5, 'TikTok', 'TikTok Followers', 'Default', '120.00', 100, 10000, '1-3 hours', 0, 0, '2026-02-20 20:05:33');
INSERT INTO `services` (`id`, `category`, `name`, `type`, `rate`, `min`, `max`, `average_time`, `refill`, `cancel`, `created_at`) VALUES (6, 'TikTok', 'TikTok Likes', 'Default', '40.00', 50, 5000, '10-30 mins', 0, 0, '2026-02-20 20:05:33');
INSERT INTO `services` (`id`, `category`, `name`, `type`, `rate`, `min`, `max`, `average_time`, `refill`, `cancel`, `created_at`) VALUES (7, 'TikTok', 'TikTok Views', 'Default', '25.00', 100, 50000, '5-15 mins', 0, 0, '2026-02-20 20:05:33');
INSERT INTO `services` (`id`, `category`, `name`, `type`, `rate`, `min`, `max`, `average_time`, `refill`, `cancel`, `created_at`) VALUES (8, 'YouTube', 'YouTube Subscribers', 'Default', '500.00', 100, 2000, '1-6 hours', 0, 0, '2026-02-20 20:05:33');
INSERT INTO `services` (`id`, `category`, `name`, `type`, `rate`, `min`, `max`, `average_time`, `refill`, `cancel`, `created_at`) VALUES (9, 'YouTube', 'YouTube Views', 'Default', '80.00', 500, 100000, '1-4 hours', 0, 0, '2026-02-20 20:05:33');
INSERT INTO `services` (`id`, `category`, `name`, `type`, `rate`, `min`, `max`, `average_time`, `refill`, `cancel`, `created_at`) VALUES (10, 'YouTube', 'YouTube Likes', 'Default', '100.00', 20, 1000, '1-2 hours', 0, 0, '2026-02-20 20:05:33');
INSERT INTO `services` (`id`, `category`, `name`, `type`, `rate`, `min`, `max`, `average_time`, `refill`, `cancel`, `created_at`) VALUES (11, 'Facebook', 'Facebook Followers', 'Default', '100.00', 100, 5000, '1-3 hours', 0, 0, '2026-02-20 20:05:34');
INSERT INTO `services` (`id`, `category`, `name`, `type`, `rate`, `min`, `max`, `average_time`, `refill`, `cancel`, `created_at`) VALUES (12, 'Facebook', 'Facebook Page Likes', 'Default', '150.00', 100, 5000, '1-4 hours', 0, 0, '2026-02-20 20:05:34');
INSERT INTO `services` (`id`, `category`, `name`, `type`, `rate`, `min`, `max`, `average_time`, `refill`, `cancel`, `created_at`) VALUES (13, 'Twitter', 'Twitter Followers', 'Default', '80.00', 100, 5000, '1-2 hours', 0, 0, '2026-02-20 20:05:34');
INSERT INTO `services` (`id`, `category`, `name`, `type`, `rate`, `min`, `max`, `average_time`, `refill`, `cancel`, `created_at`) VALUES (14, 'Twitter', 'Twitter Likes', 'Default', '30.00', 20, 1000, '5-30 mins', 0, 0, '2026-02-20 20:05:34');
INSERT INTO `services` (`id`, `category`, `name`, `type`, `rate`, `min`, `max`, `average_time`, `refill`, `cancel`, `created_at`) VALUES (15, 'Twitter', 'Twitter Retweets', 'Default', '50.00', 20, 1000, '1-2 hours', 0, 0, '2026-02-20 20:05:34');
INSERT INTO `services` (`id`, `category`, `name`, `type`, `rate`, `min`, `max`, `average_time`, `refill`, `cancel`, `created_at`) VALUES (16, 'Telegram', 'Telegram Channel Members', 'Default', '100.00', 500, 10000, '1-3 hours', 0, 0, '2026-02-20 20:05:34');
INSERT INTO `services` (`id`, `category`, `name`, `type`, `rate`, `min`, `max`, `average_time`, `refill`, `cancel`, `created_at`) VALUES (17, 'Telegram', 'Telegram Post Views', 'Default', '20.00', 100, 50000, '5-15 mins', 0, 0, '2026-02-20 20:05:34');

-- --------------------------------------------------------
-- Table structure & data for: `settings`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `settings`;
CREATE TABLE "settings" (
  "setting_key" varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  "bot_id" varchar(50) COLLATE utf8mb4_general_ci NOT NULL,
  "setting_value" text COLLATE utf8mb4_general_ci,
  PRIMARY KEY ("setting_key","bot_id")
);

INSERT INTO `settings` (`setting_key`, `bot_id`, `setting_value`) VALUES ('bot_username', '8594430079', 'ziviop_bot');
INSERT INTO `settings` (`setting_key`, `bot_id`, `setting_value`) VALUES ('marquee_text', '8594430079', 'Thank you for being your first choice ');
INSERT INTO `settings` (`setting_key`, `bot_id`, `setting_value`) VALUES ('rate_multiplier', '8594430079', '400');
INSERT INTO `settings` (`setting_key`, `bot_id`, `setting_value`) VALUES ('top_services_ids', '8594430079', '4826, 7455, 2720');
INSERT INTO `settings` (`setting_key`, `bot_id`, `setting_value`) VALUES ('total_deposit', '8594430079', '100');

-- --------------------------------------------------------
-- Table structure & data for: `transactions`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `transactions`;
CREATE TABLE "transactions" (
  "id" int unsigned NOT NULL AUTO_INCREMENT,
  "user_id" bigint NOT NULL COMMENT 'tg_id from auth table',
  "bot_id" varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  "type" varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  "amount" decimal(12,2) NOT NULL COMMENT 'Positive = credit, Negative = debit',
  "balance_after" decimal(12,2) NOT NULL COMMENT 'Snapshot of balance after this transaction',
  "reference_type" varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  "reference_id" varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  "description" varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT 'Human-readable description',
  "created_at" datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY ("id"),
  KEY "idx_user" ("user_id"),
  KEY "idx_type" ("type"),
  KEY "idx_created" ("created_at"),
  KEY "idx_transactions_user_id" ("user_id"),
  KEY "idx_transactions_bot_id" ("bot_id")
);

INSERT INTO `transactions` (`id`, `user_id`, `bot_id`, `type`, `amount`, `balance_after`, `reference_type`, `reference_id`, `description`, `created_at`) VALUES (1130, 5989837478, '8594430079', 'deposit', '100.00', '100.00', 'deposit', '769', 'Chapa deposit (verified) - APHAcSFqS0gr', '2026-08-26 10:47:04');
INSERT INTO `transactions` (`id`, `user_id`, `bot_id`, `type`, `amount`, `balance_after`, `reference_type`, `reference_id`, `description`, `created_at`) VALUES (1131, 5989837478, '8594430079', 'order', '-10.20', '89.80', 'order', '736', 'Placed Order #736', '2026-08-26 10:48:21');
INSERT INTO `transactions` (`id`, `user_id`, `bot_id`, `type`, `amount`, `balance_after`, `reference_type`, `reference_id`, `description`, `created_at`) VALUES (1195, 460529558, '8594430079', 'bonus', '500.00', '500.00', 'admin', NULL, 'Admin balance adjustment', '2026-08-27 04:40:18');
INSERT INTO `transactions` (`id`, `user_id`, `bot_id`, `type`, `amount`, `balance_after`, `reference_type`, `reference_id`, `description`, `created_at`) VALUES (1206, 5989837478, '8594430079', 'order', '-36.00', '53.80', 'order', '752', 'Placed Order #752', '2026-08-27 07:22:10');
INSERT INTO `transactions` (`id`, `user_id`, `bot_id`, `type`, `amount`, `balance_after`, `reference_type`, `reference_id`, `description`, `created_at`) VALUES (1212, 460529558, '8594430079', 'order', '-2.80', '497.20', 'order', '755', 'Placed Order #755', '2026-08-28 12:36:10');

-- --------------------------------------------------------
-- Table structure & data for: `user_alerts`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `user_alerts`;
CREATE TABLE "user_alerts" (
  "id" int NOT NULL AUTO_INCREMENT,
  "user_id" bigint NOT NULL,
  "message" text COLLATE utf8mb4_general_ci,
  "is_read" tinyint(1) DEFAULT '0',
  "created_at" datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY ("id"),
  KEY "user_id" ("user_id"),
  KEY "idx_user_alerts_created_at" ("created_at")
);

INSERT INTO `user_alerts` (`id`, `user_id`, `message`, `is_read`, `created_at`) VALUES (1, 111, 'Welcome to Paxyo SMM! Your account is ready.', 1, '2026-02-19 15:03:37');
INSERT INTO `user_alerts` (`id`, `user_id`, `message`, `is_read`, `created_at`) VALUES (2, 111, 'Your deposit of 500 ETB has been credited.', 1, '2026-02-19 15:03:37');
INSERT INTO `user_alerts` (`id`, `user_id`, `message`, `is_read`, `created_at`) VALUES (3, 111, 'System maintenance completed successfully.', 1, '2026-02-19 15:03:37');
INSERT INTO `user_alerts` (`id`, `user_id`, `message`, `is_read`, `created_at`) VALUES (5, -1756136336, 'Welcome to Paxyo!\nYour account has been created successfully. You can now place orders, chat with live support, and manage your account.', 0, '2026-06-15 06:40:12');
INSERT INTO `user_alerts` (`id`, `user_id`, `message`, `is_read`, `created_at`) VALUES (6, -1623942245, 'Welcome to Paxyo!\nYour account has been created with Google Sign-In. If you need help, contact support at t.me/paxyo', 0, '2026-06-16 02:16:56');
INSERT INTO `user_alerts` (`id`, `user_id`, `message`, `is_read`, `created_at`) VALUES (8, -1987276525, 'Welcome to Paxyo!\nYour account has been created with Google Sign-In. If you need help, contact support at t.me/paxyo', 1, '2026-06-17 13:43:27');
INSERT INTO `user_alerts` (`id`, `user_id`, `message`, `is_read`, `created_at`) VALUES (9, -1417183562, 'Welcome to Paxyo!\nYour account has been created with Google Sign-In. If you need help, contact support at t.me/paxyo', 1, '2026-06-17 15:27:12');
INSERT INTO `user_alerts` (`id`, `user_id`, `message`, `is_read`, `created_at`) VALUES (10, -1822911988, 'Welcome to Paxyo!\nYour account has been created successfully. You can now place orders, chat with live support, and manage your account.', 1, '2026-06-18 06:53:02');
INSERT INTO `user_alerts` (`id`, `user_id`, `message`, `is_read`, `created_at`) VALUES (11, -1766906511, 'Welcome to Paxyo!\nYour account has been created with Google Sign-In. If you need help, contact support at t.me/paxyo', 1, '2026-06-18 14:53:57');
INSERT INTO `user_alerts` (`id`, `user_id`, `message`, `is_read`, `created_at`) VALUES (12, -1548053622, 'Welcome to Paxyo!\nYour account has been created with Google Sign-In. If you need help, contact support at t.me/paxyo', 0, '2026-06-18 16:14:15');

-- --------------------------------------------------------
-- Table structure & data for: `withdrawals`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `withdrawals`;
CREATE TABLE "withdrawals" (
  "id" int NOT NULL AUTO_INCREMENT,
  "user_id" varchar(255) NOT NULL,
  "bot_id" varchar(50) DEFAULT NULL,
  "amount" decimal(10,2) NOT NULL,
  "full_name" varchar(255) NOT NULL,
  "bank_name" varchar(255) NOT NULL,
  "account_number" varchar(255) NOT NULL,
  "status" varchar(50) DEFAULT 'pending',
  "created_at" datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY ("id"),
  KEY "idx_withdrawals_user_id" ("user_id"),
  KEY "idx_withdrawals_bot_id" ("bot_id"),
  KEY "idx_withdrawals_status" ("status"),
  KEY "idx_withdrawals_created_at" ("created_at")
);

SET FOREIGN_KEY_CHECKS = 1;
-- Export completed successfully. Total rows exported: 255