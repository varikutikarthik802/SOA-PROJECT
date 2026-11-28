-- ============================================================
-- PS004 – Multi-Property Hospitality System
-- PostgreSQL Database Initialization Script
-- Run as postgres superuser: psql -U postgres -f database-setup.sql
-- ============================================================

-- Create user for all services (change password in production)
DO $$
BEGIN
    IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'ps004user') THEN
        CREATE ROLE ps004user WITH LOGIN PASSWORD 'ps004pass';
    END IF;
END
$$;

-- ==============================
-- 1. auth_db
-- ==============================
SELECT 'CREATE DATABASE auth_db' WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'auth_db')\gexec
GRANT ALL PRIVILEGES ON DATABASE auth_db TO ps004user;

-- ==============================
-- 2. property_db
-- ==============================
SELECT 'CREATE DATABASE property_db' WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'property_db')\gexec
GRANT ALL PRIVILEGES ON DATABASE property_db TO ps004user;

-- ==============================
-- 3. room_db
-- ==============================
SELECT 'CREATE DATABASE room_db' WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'room_db')\gexec
GRANT ALL PRIVILEGES ON DATABASE room_db TO ps004user;

-- ==============================
-- 4. reservation_db
-- ==============================
SELECT 'CREATE DATABASE reservation_db' WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'reservation_db')\gexec
GRANT ALL PRIVILEGES ON DATABASE reservation_db TO ps004user;

-- ==============================
-- 5. payment_db
-- ==============================
SELECT 'CREATE DATABASE payment_db' WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'payment_db')\gexec
GRANT ALL PRIVILEGES ON DATABASE payment_db TO ps004user;

-- ==============================
-- 6. notification_db
-- ==============================
SELECT 'CREATE DATABASE notification_db' WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'notification_db')\gexec
GRANT ALL PRIVILEGES ON DATABASE notification_db TO ps004user;

\echo '✅ All 6 databases created and privileges granted to ps004user'
