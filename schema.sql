-- DDL SQL Schema untuk Telegram Bot Crypto Portfolio
-- Dapat dijalankan langsung di SQL Editor Supabase

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =========================================================================
-- 1. TABEL USERS
-- =========================================================================
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    telegram_id BIGINT UNIQUE NOT NULL,
    username VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_users_telegram_id ON users(telegram_id);

-- =========================================================================
-- 2. TABEL TRANSACTIONS
-- =========================================================================
CREATE TABLE IF NOT EXISTS transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
    asset VARCHAR(50) NOT NULL,
    type VARCHAR(10) NOT NULL,
    quantity NUMERIC(24, 8) NOT NULL,
    price NUMERIC(24, 2) NOT NULL,
    total_value NUMERIC(24, 2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    
    CONSTRAINT chk_transaction_type CHECK (type IN ('BUY', 'SELL')),
    CONSTRAINT chk_transaction_quantity CHECK (quantity > 0),
    CONSTRAINT chk_transaction_price CHECK (price > 0),
    CONSTRAINT chk_transaction_total_value CHECK (total_value >= 0)
);

CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_asset ON transactions(asset);
CREATE INDEX IF NOT EXISTS idx_transactions_created_at ON transactions(created_at DESC);

-- =========================================================================
-- 3. TABEL PORTFOLIOS
-- =========================================================================
CREATE TABLE IF NOT EXISTS portfolios (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
    asset VARCHAR(50) NOT NULL,
    quantity NUMERIC(24, 8) NOT NULL DEFAULT 0,
    average_price NUMERIC(24, 2) NOT NULL DEFAULT 0,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    
    UNIQUE(user_id, asset),
    CONSTRAINT chk_portfolio_quantity CHECK (quantity >= 0),
    CONSTRAINT chk_portfolio_average_price CHECK (average_price >= 0)
);

CREATE INDEX IF NOT EXISTS idx_portfolios_user_asset ON portfolios(user_id, asset);

-- =========================================================================
-- TRIGGER UNTUK UPDATE TIMESTAMP
-- =========================================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS trigger_update_portfolios_updated_at ON portfolios;
CREATE TRIGGER trigger_update_portfolios_updated_at
    BEFORE UPDATE ON portfolios
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- =========================================================================
-- FUNCTION TRANSACTION PROCESSOR WITH WEIGHTED AVERAGE COST (WAC)
-- =========================================================================
CREATE OR REPLACE FUNCTION process_transaction_wac(
    p_telegram_id BIGINT,
    p_username VARCHAR(255),
    p_asset VARCHAR(50),
    p_type VARCHAR(10),
    p_quantity NUMERIC(24, 8),
    p_price NUMERIC(24, 2)
)
RETURNS TABLE (
    success BOOLEAN,
    error_message TEXT,
    new_quantity NUMERIC(24, 8),
    new_average_price NUMERIC(24, 2),
    realized_pl NUMERIC(24, 2),
    total_value NUMERIC(24, 2)
) AS $$
DECLARE
    v_user_id UUID;
    v_current_qty NUMERIC(24, 8) := 0;
    v_current_avg NUMERIC(24, 2) := 0;
    v_new_qty NUMERIC(24, 8) := 0;
    v_new_avg NUMERIC(24, 2) := 0;
    v_realized_pl NUMERIC(24, 2) := 0;
    v_total_val NUMERIC(24, 2);
BEGIN
    -- 1. Get or Create User
    INSERT INTO users (telegram_id, username)
    VALUES (p_telegram_id, p_username)
    ON CONFLICT (telegram_id) 
    DO UPDATE SET username = COALESCE(p_username, users.username)
    RETURNING id INTO v_user_id;

    -- 2. Fetch and Lock Portfolio Row
    SELECT quantity, average_price INTO v_current_qty, v_current_avg
    FROM portfolios
    WHERE user_id = v_user_id AND asset = p_asset
    FOR UPDATE;

    IF v_current_qty IS NULL THEN
        v_current_qty := 0;
        v_current_avg := 0;
    END IF;

    -- 3. Perform Calculations
    v_total_val := p_quantity * p_price;

    IF p_type = 'BUY' THEN
        v_new_qty := v_current_qty + p_quantity;
        IF v_new_qty = 0 THEN
            v_new_avg := 0;
        ELSE
            v_new_avg := ((v_current_qty * v_current_avg) + v_total_val) / v_new_qty;
        END IF;
        v_realized_pl := 0;
    ELSIF p_type = 'SELL' THEN
        IF v_current_qty < p_quantity THEN
            RETURN QUERY SELECT FALSE, 'Saldo aset ' || p_asset || ' tidak mencukupi untuk melakukan penjualan (Saldo saat ini: ' || v_current_qty::text || ').', 0::NUMERIC, 0::NUMERIC, 0::NUMERIC, 0::NUMERIC;
            RETURN;
        END IF;

        v_new_qty := v_current_qty - p_quantity;
        v_new_avg := v_current_avg;
        v_realized_pl := (p_price - v_current_avg) * p_quantity;
    ELSE
        RETURN QUERY SELECT FALSE, 'Tipe transaksi tidak valid: ' || p_type, 0::NUMERIC, 0::NUMERIC, 0::NUMERIC, 0::NUMERIC;
        RETURN;
    END IF;

    -- 4. Insert Transaction
    INSERT INTO transactions (user_id, asset, type, quantity, price, total_value)
    VALUES (v_user_id, p_asset, p_type, p_quantity, p_price, v_total_val);

    -- 5. Update Portfolio
    INSERT INTO portfolios (user_id, asset, quantity, average_price)
    VALUES (v_user_id, p_asset, v_new_qty, v_new_avg)
    ON CONFLICT (user_id, asset)
    DO UPDATE SET 
        quantity = EXCLUDED.quantity,
        average_price = EXCLUDED.average_price;

    RETURN QUERY SELECT TRUE, NULL::TEXT, v_new_qty, v_new_avg, v_realized_pl, v_total_val;
END;
$$ LANGUAGE plpgsql;
