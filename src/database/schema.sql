-- Enable foreign key constraints for relationship integrity
PRAGMA foreign_keys = ON;

-- 1. THE USER REGISTRATION TABLE (Astro Profiles)
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    dob TEXT NOT NULL,              -- YYYY-MM-DD
    phone_number TEXT NOT NULL UNIQUE, -- Enforces strict uniqueness (No duplicate signups)
    lat REAL,                       -- Extracted birth latitude for planetary hour maps
    lng REAL,                       -- Extracted birth longitude
    district TEXT,                  -- Localized Indian district from PIN/Map data
    state_origin TEXT,              -- Home state identifier
    profile_pic_blob TEXT,          -- Base64 image string captured strictly via Front Camera
    is_blocked INTEGER DEFAULT 0,   -- 0 = Active, 1 = Blocked by Admin
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 2. THE WALLET & TOKEN BALANCES TABLE
CREATE TABLE IF NOT EXISTS wallets (
    user_id INTEGER PRIMARY KEY,
    coin_balance INTEGER DEFAULT 0, -- Tracked directly using our 2-coin model
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 3. THE 13 LEGAL STATE LOTTERIES SPECIFICATION TABLE
CREATE TABLE IF NOT EXISTS lotteries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    state_name TEXT NOT NULL,       -- e.g., "Kerala", "Nagaland"
    game_name TEXT NOT NULL,        -- e.g., "Karunya Weekly", "Dear Morning"
    draw_time TEXT NOT NULL,        -- HH:MM format for our 1-hour push alerts & live timers
    digit_count INTEGER NOT NULL    -- 2 for Meghalaya Teer, 5 or 6 for standard layouts
);

-- 4. THE HISTORICAL OUTCOMES TABLE (10-Year Archival Data)
CREATE TABLE IF NOT EXISTS historical_draws (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    lottery_id INTEGER NOT NULL,
    draw_date TEXT NOT NULL,         -- YYYY-MM-DD for super fast indexing
    series_code TEXT,               -- e.g., "KG" or "85A" (Nullable for pure numeric draws)
    winning_number TEXT NOT NULL,   -- The actual outcome sequence string
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (lottery_id) REFERENCES lotteries(id)
);

-- 5. THE ADMIN RECHARGE CODES LEDGER
CREATE TABLE IF NOT EXISTS recharge_codes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code_string TEXT NOT NULL UNIQUE, -- e.g., "ASTRO-9832-XY"
    coin_value INTEGER NOT NULL,       -- 20, 60, or 150 Coins mapping our plan
    is_used INTEGER DEFAULT 0,         -- 0 = Unused, 1 = Used (Prevents duplicate entry fraud)
    used_by_phone TEXT,                -- Tracks which mobile activated the token
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    used_at DATETIME
);

-- 6. THE PREDICTION LOG LEDGER (For back-testing accuracy proof cards)
CREATE TABLE IF NOT EXISTS prediction_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,                   -- Tracks user (or Null if 1st Free Guest Trial run)
    lottery_id INTEGER NOT NULL,
    predicted_numbers TEXT NOT NULL,   -- The cosmic matrix generated array
    is_bumper INTEGER DEFAULT 0,       -- 0 = Regular (2 coins), 1 = Seasonal Bumper (5 coins)
    generated_date TEXT NOT NULL,      -- YYYY-MM-DD
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (lottery_id) REFERENCES lotteries(id)
);

-- CREATE INDEXES FOR ULTRA-FAST PERFORMANCE ON SMARTPHONE CONNECTIONS
CREATE INDEX IF NOT EXISTS idx_users_phone ON users(phone_number);
CREATE INDEX IF NOT EXISTS idx_draws_date ON historical_draws(draw_date);
CREATE INDEX IF NOT EXISTS idx_codes_string ON recharge_codes(code_string);