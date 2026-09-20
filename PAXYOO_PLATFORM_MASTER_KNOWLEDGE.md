# PAXYOO PLATFORM — MASTER KNOWLEDGE BASE

> **Generated at:** 2026-10-19T11:55:57.847Z

## 1. SERVICES & ARCHITECTURE

- **HIS CLIENT client**: `miniapp-one-1` (`srv-datvk2gu01pc73amo840`) - URL: https://miniapp-one-1.onrender.com - Workspace: `D:\next\apps\apps\mini-app`
- **HIS CLIENT server**: `back9090-1` (`srv-datvtth7lnhs73eu1cpg`) - URL: https://back9090-adyx.onrender.com - Workspace: `D:\next\apps\apps\mini-app\api`
- **HIS ADMIN CLIENT**: `mini-app-admin` (`srv-d8u5550js32c739c3qmg`) - URL: https://mini-app-admin.onrender.com - Workspace: `D:\next\apps\apps\mini-app-admin`
- **HIS ADMIN SERVER**: `padmin121` (`srv-darq133bc2fs73836npg`) - URL: https://padmin121-byc7.onrender.com - Workspace: `D:\next\apps\apps\mini-app-admin\server`
- **ITS BOT**: `pax_bot121` (`srv-dau05huk1f9s739s5m50`) - URL: https://pax-bot121-tcqq.onrender.com - Workspace: `D:\next\apps\apps\paxyo_bot`

---

## 2. DIAGNOSTICS & DB DETAILS

```text
================================================================================
PAXYOO PLATFORM DIAGNOSTIC OVERVIEW
Generated at: 2026-10-19T11:55:57.826Z
================================================================================

SYSTEM ARCHITECTURE & ACTIVE TARGET SERVICES (5):
--------------------------------------------------------------------------------
* HIS CLIENT client:
  Local Folder:   D:\next\apps\apps\mini-app
  Render URL:     https://miniapp-one-1.onrender.com
  Render Service: miniapp-one-1 (ID: srv-datvk2gu01pc73amo840)

* HIS CLIENT server:
  Local Folder:   D:\next\apps\apps\mini-app\api
  Render URL:     https://back9090-adyx.onrender.com
  Render Service: back9090-1 (ID: srv-datvtth7lnhs73eu1cpg)

* HIS ADMIN CLIENT:
  Local Folder:   D:\next\apps\apps\mini-app-admin
  Render URL:     https://mini-app-admin.onrender.com
  Render Service: mini-app-admin (ID: srv-d8u5550js32c739c3qmg)

* HIS ADMIN SERVER:
  Local Folder:   D:\next\apps\apps\mini-app-admin\server
  Render URL:     https://padmin121-byc7.onrender.com
  Render Service: padmin121 (ID: srv-darq133bc2fs73836npg)

* ITS BOT:
  Local Folder:   D:\next\apps\apps\paxyo_bot
  Render URL:     https://pax-bot121-tcqq.onrender.com
  Render Service: pax_bot121 (ID: srv-dau05huk1f9s739s5m50)

================================================================================
SECTION 1: TARGET RENDER SERVICES LIVE ENVIRONMENT VARIABLES
================================================================================

[HIS CLIENT client] -> miniapp-one-1
Environment Variables (10):
  SITE_URL = https://miniapp-one-1.onrender.com
  GODOFPANEL_API_KEY = 7aed775ad8b88b50a1706db2f35c5eaf
  CHAPA_SECRET_KEY = CHASECK-WGUq6JVPIxSmjVSWTebh5UOOcshNscEd
  BOT_TOKENS = 8869355840:AAHL7O5547sThivGQjUk3gulV3Ck4gnS35E,8685913219:AAEnT8VjtIQv43hNb6SQGQuRxoTJYpqP6wU,8671087034:AAH75-nIpyl1xUlkOO9PCnHE875Zn41P9CE
  BOT_TOKEN = 8869355840:AAHL7O5547sThivGQjUk3gulV3Ck4gnS35E
  DB_NAME = defaultdb
  DB_PASS = AVNS_D2aSzhI2ObVlQ5HIOw2
  DB_USER = avnadmin
  DB_PORT = 26020
  DB_HOST = mysql-257083c1-abatejohannes-ad20.d.aivencloud.com
------------------------------------------------------------

[HIS CLIENT server] -> back9090-1
Environment Variables (10):
  SITE_URL = https://back9090-adyx.onrender.com
  GODOFPANEL_API_KEY = 7aed775ad8b88b50a1706db2f35c5eaf
  DB_USER = avnadmin
  DB_PORT = 26020
  DB_PASS = AVNS_D2aSzhI2ObVlQ5HIOw2
  DB_NAME = defaultdb
  DB_HOST = mysql-257083c1-abatejohannes-ad20.d.aivencloud.com
  CHAPA_SECRET_KEY = CHASECK-WGUq6JVPIxSmjVSWTebh5UOOcshNscEd
  BOT_TOKENS = 8869355840:AAHL7O5547sThivGQjUk3gulV3Ck4gnS35E,8685913219:AAEnT8VjtIQv43hNb6SQGQuRxoTJYpqP6wU,8671087034:AAH75-nIpyl1xUlkOO9PCnHE875Zn41P9CE
  BOT_TOKEN = 8869355840:AAHL7O5547sThivGQjUk3gulV3Ck4gnS35E
------------------------------------------------------------

[HIS ADMIN CLIENT] -> mini-app-admin
Environment Variables (1):
  NODE_VERSION = 20
------------------------------------------------------------

[HIS ADMIN SERVER] -> padmin121
Environment Variables (0):
------------------------------------------------------------

[ITS BOT] -> pax_bot121
Environment Variables (6):
  DB_USER = avnadmin
  DB_PORT = 26020
  DB_PASS = AVNS_D2aSzhI2ObVlQ5HIOw2
  DB_NAME = defaultdb
  DB_HOST = mysql-257083c1-abatejohannes-ad20.d.aivencloud.com
  BOT_TOKEN = 8869355840:AAHL7O5547sThivGQjUk3gulV3Ck4gnS35E
------------------------------------------------------------

================================================================================
SECTION 2: DATABASE OVERVIEW (24 TABLES)
================================================================================

TABLE: admin_recommended_services (Row Count: 2)
CREATE TABLE "admin_recommended_services" (
  "service_id" int NOT NULL,
  PRIMARY KEY ("service_id")
)
------------------------------------------------------------

TABLE: admin_users (Row Count: 0)
CREATE TABLE "admin_users" (
  "id" int NOT NULL AUTO_INCREMENT,
  "username" varchar(255) NOT NULL,
  "password" varchar(255) NOT NULL,
  "created_at" datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY ("id"),
  UNIQUE KEY "username" ("username"),
  KEY "idx_admin_users_created_at" ("created_at")
)
------------------------------------------------------------

TABLE: admin_withdrawals (Row Count: 0)
CREATE TABLE "admin_withdrawals" (
  "id" int NOT NULL AUTO_INCREMENT,
  "amount" decimal(10,2) NOT NULL,
  "bank_name" varchar(255) NOT NULL,
  "account_number" varchar(255) NOT NULL,
  "account_name" varchar(255) NOT NULL,
  "status" varchar(50) DEFAULT 'pending',
  "joadmin_request_id" int DEFAULT NULL,
  "created_at" datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY ("id")
)
------------------------------------------------------------

TABLE: alerts (Row Count: 200)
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
  KEY "idx_alerts_bot_id" ("bot_id")
)
------------------------------------------------------------

TABLE: auth (Row Count: 185)
CREATE TABLE "auth" (
  "tg_id" bigint NOT NULL,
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
  PRIMARY KEY ("tg_id"),
  UNIQUE KEY "referral_code" ("referral_code"),
  KEY "idx_auth_last_deposit" ("last_deposit"),
  KEY "idx_auth_last_order" ("last_order"),
  KEY "idx_auth_created_at" ("created_at"),
  CONSTRAINT "auth_chk_1" CHECK (json_valid(`refers`))
)
------------------------------------------------------------

TABLE: broadcast_messages (Row Count: 2294)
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
  KEY "idx_broadcast_messages_tg_id" ("tg_id"),
  KEY "idx_broadcast_messages_status" ("status"),
  KEY "idx_broadcast_messages_created_at" ("created_at"),
  CONSTRAINT "broadcast_messages_ibfk_1" FOREIGN KEY ("broadcast_id") REFERENCES "broadcasts" ("id") ON DELETE CASCADE
)
------------------------------------------------------------

TABLE: broadcasts (Row Count: 17)
CREATE TABLE "broadcasts" (
  "id" int NOT NULL AUTO_INCREMENT,
  "message" text NOT NULL,
  "image_url" varchar(512) DEFAULT NULL,
  "created_at" datetime DEFAULT CURRENT_TIMESTAMP,
  "btn_text" varchar(255) DEFAULT 0x4F70656E2041707020F09F8EB5,
  "btn_url" varchar(512) DEFAULT 'https://musical-caramel-cae47e.netlify.app/',
  "bot_id" varchar(50) DEFAULT NULL,
  PRIMARY KEY ("id"),
  KEY "idx_broadcasts_created_at" ("created_at")
)
------------------------------------------------------------

TABLE: chat_messages (Row Count: 0)
CREATE TABLE "chat_messages" (
  "id" int NOT NULL AUTO_INCREMENT,
  "user_id" varchar(50) NOT NULL,
  "message" text NOT NULL,
  "is_admin" tinyint(1) DEFAULT '0',
  "created_at" timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY ("id")
)
------------------------------------------------------------

TABLE: deposits (Row Count: 669)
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
  CONSTRAINT "deposits_chk_1" CHECK (json_valid(`chapa_response`))
)
------------------------------------------------------------

TABLE: holidays (Row Count: 15)
CREATE TABLE "holidays" (
  "id" int NOT NULL AUTO_INCREMENT,
  "name" varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  "discount_percent" int DEFAULT '0',
  "status" varchar(50) COLLATE utf8mb4_general_ci DEFAULT 'inactive',
  "start_date" date DEFAULT NULL,
  "end_date" date DEFAULT NULL,
  "category" varchar(50) COLLATE utf8mb4_general_ci DEFAULT 'custom',
  "is_recurring" tinyint DEFAULT '1',
  "description" text COLLATE utf8mb4_general_ci,
  PRIMARY KEY ("id"),
  KEY "idx_holidays_status" ("status")
)
------------------------------------------------------------

TABLE: orders (Row Count: 932)
CREATE TABLE "orders" (
  "id" int NOT NULL AUTO_INCREMENT,
  "user_id" bigint NOT NULL,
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
  CONSTRAINT "orders_chk_1" CHECK (json_valid(`custom_fields`))
)
------------------------------------------------------------

TABLE: otp_verifications (Row Count: 20)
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
)
------------------------------------------------------------

TABLE: recommended_services (Row Count: 0)
CREATE TABLE "recommended_services" (
  "id" int NOT NULL AUTO_INCREMENT,
  "bot_id" varchar(50) COLLATE utf8mb4_general_ci DEFAULT NULL,
  "service_id" int NOT NULL,
  PRIMARY KEY ("id"),
  UNIQUE KEY "service_id" ("service_id")
)
------------------------------------------------------------

TABLE: render_env_vars (Row Count: 27)
CREATE TABLE "render_env_vars" (
  "id" int NOT NULL AUTO_INCREMENT,
  "service_name" varchar(100) NOT NULL,
  "service_id" varchar(100) NOT NULL,
  "env_key" varchar(255) NOT NULL,
  "env_value" text,
  "updated_at" datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY ("id"),
  UNIQUE KEY "idx_service_key" ("service_name","env_key")
)
------------------------------------------------------------

TABLE: reseller_deposits (Row Count: 0)
CREATE TABLE "reseller_deposits" (
  "id" int NOT NULL AUTO_INCREMENT,
  "amount" decimal(10,2) NOT NULL,
  "tx_ref" varchar(255) NOT NULL,
  "status" varchar(50) DEFAULT 'pending',
  "chapa_tx_ref" varchar(255) DEFAULT NULL,
  "chapa_response" text,
  "created_at" datetime DEFAULT CURRENT_TIMESTAMP,
  "completed_at" datetime DEFAULT NULL,
  PRIMARY KEY ("id"),
  UNIQUE KEY "tx_ref" ("tx_ref")
)
------------------------------------------------------------

TABLE: reseller_status_cache (Row Count: 0)
CREATE TABLE "reseller_status_cache" (
  "reseller_id" varchar(100) NOT NULL,
  "payload" text NOT NULL,
  "updated_at" datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY ("reseller_id")
)
------------------------------------------------------------

TABLE: reseller_withdrawal_requests (Row Count: 70)
CREATE TABLE "reseller_withdrawal_requests" (
  "id" int NOT NULL AUTO_INCREMENT,
  "reseller_id" varchar(100) NOT NULL,
  "local_id" int DEFAULT NULL,
  "amount" decimal(12,2) NOT NULL,
  "bank_name" varchar(255) NOT NULL,
  "account_number" varchar(255) NOT NULL,
  "account_name" varchar(255) DEFAULT '',
  "callback_url" varchar(500) DEFAULT '',
  "status" varchar(50) DEFAULT 'pending',
  "created_at" datetime DEFAULT CURRENT_TIMESTAMP,
  "sent_at" datetime DEFAULT NULL,
  PRIMARY KEY ("id")
)
------------------------------------------------------------

TABLE: service_adjustments (Row Count: 0)
CREATE TABLE "service_adjustments" (
  "service_id" int NOT NULL,
  "average_time" varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  PRIMARY KEY ("service_id")
)
------------------------------------------------------------

TABLE: service_custom (Row Count: 13)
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
  KEY "idx_service_custom_id" ("service_id")
)
------------------------------------------------------------

TABLE: services (Row Count: 17)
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
)
------------------------------------------------------------

TABLE: settings (Row Count: 16)
CREATE TABLE "settings" (
  "setting_key" varchar(255) NOT NULL,
  "setting_value" text,
  "created_at" timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY ("setting_key")
)
------------------------------------------------------------

TABLE: transactions (Row Count: 1120)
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
  KEY "idx_transactions_user_id" ("user_id")
)
------------------------------------------------------------

TABLE: user_alerts (Row Count: 37)
CREATE TABLE "user_alerts" (
  "id" int NOT NULL AUTO_INCREMENT,
  "user_id" bigint NOT NULL,
  "message" text COLLATE utf8mb4_general_ci,
  "is_read" tinyint(1) DEFAULT '0',
  "created_at" datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY ("id"),
  KEY "user_id" ("user_id"),
  KEY "idx_user_alerts_created_at" ("created_at")
)
------------------------------------------------------------

TABLE: withdrawals (Row Count: 0)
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
  KEY "idx_withdrawals_status" ("status"),
  KEY "idx_withdrawals_created_at" ("created_at")
)
------------------------------------------------------------

```
