/**
 * AstroPredict Master Server
 * Core Express engine, system API endpoints, and Admin control logic.
 */

const express = require('express');
const path = require('path');
const db = require('./database/db');
const astroMath = require('./engine/astroMath');
const scrapers = require('./engine/scrapers');
const { WALLET_PRICING } = require('./config/timings');

const app = express();
const PORT = process.env.PORT || 3000;

// Universal Middleware
app.use(express.json({ limit: '10mb' })); // Allows Base64 front-camera profile uploads
app.use(express.static(path.join(__dirname, '../public')));
app.use('/assets', express.static(path.join(__dirname, '../public/assets')));

// Set up automatic data harvesting cron-loop every 6 hours
setInterval(async () => {
    try {
        await scrapers.triggerGlobalHarvest();
    } catch (err) {
        console.error("Cron Harvester error:", err.message);
    }
}, 1000 * 60 * 60 * 6);

// ==========================================
//          CORE APP USER ENDPOINTS
// ==========================================

/**
 * 1. USER SIGNUP & REGISTRATION (No OTP Flow)
 * Locks in unique phone numbers and binds their front-camera snapshot.
 */
app.post('/api/user/register', (req, res) => {
    const { fullName, dob, phoneNumber, lat, lng, district, stateOrigin, profilePic } = req.body;

    if (!fullName || !dob || !phoneNumber || !profilePic) {
        return res.status(400).json({ error: "Missing required core parameters." });
    }

    try {
        // Atomic step: Create user and instantiate their companion wallet grid immediately
        const userInsert = db.prepare(`
            INSERT INTO users (full_name, dob, phone_number, lat, lng, district, state_origin, profile_pic_blob)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `);
        
        const walletInsert = db.prepare(`
            INSERT INTO wallets (user_id, coin_balance) VALUES (?, ?)
        `);

        const runRegistration = db.transaction((data) => {
            const info = userInsert.run(data.fullName, data.dob, data.phoneNumber, data.lat, data.lng, data.district, data.stateOrigin, data.profilePic);
            walletInsert.run(info.lastInsertRowId, 5); // 5 Free Welcome Coins given immediately as per business roadmap
            return info.lastInsertRowId;
        });

        const newUserId = runRegistration({ fullName, dob, phoneNumber, lat, lng, district, stateOrigin, profilePic });
        res.status(201).json({ success: true, userId: newUserId, balance: 5 });

    } catch (error) {
        if (error.message.includes('UNIQUE')) {
            return res.status(400).json({ error: "This mobile number is already assigned to an Astro profile." });
        }
        res.status(500).json({ error: error.message });
    }
});

/**
 * 2. PROFILE & LIVE WALLET LOOKUP UTILITY
 */
app.get('/api/user/profile/:phone', (req, res) => {
    const user = db.prepare(`
        SELECT u.*, w.coin_balance FROM users u 
        JOIN wallets w ON u.id = w.user_id 
        WHERE u.phone_number = ?
    `).get(req.params.phone);

    if (!user) return res.status(404).json({ error: "Astro profile not found." });
    if (user.is_blocked === 1) return res.status(403).json({ error: "This profile has been flagged and suspended by admin." });

    res.json(user);
});

/**
 * 3. MATRIX CALCULATOR GENERATION ENGINE
 * Deducts 2 coins for standard runs, 5 coins for seasonal premium bumpers.
 */
app.post('/api/matrix/generate', (req, res) => {
    const { userId, lotteryId, isBumper } = req.body;
    const requiredCoins = isBumper ? WALLET_PRICING.SEASONAL_BUMPER_COINS : WALLET_PRICING.REGULAR_GENERATION_COINS;

    try {
        const user = db.prepare("SELECT full_name, dob, lat, lng FROM users WHERE id = ? AND is_blocked = 0").get(userId);
        const lotto = db.prepare("SELECT state_name, digit_count FROM lotteries WHERE id = ?").get(lotteryId);
        const wallet = db.prepare("SELECT coin_balance FROM wallets WHERE user_id = ?").get(userId);

        if (!user || !lotto || !wallet) return res.status(400).json({ error: "Invalid operational credentials." });
        if (wallet.coin_balance < requiredCoins) return res.status(402).json({ error: "Insufficient wallet balance. Please recharge via WhatsApp." });

        // Calculate specialized deterministic combination output string
        const computedCombination = astroMath.generateCosmicCombination(user.full_name, user.dob, user.lat, user.lng, lotto.digit_count);
        const todayStr = new Date().toISOString().split('T')[0];

        // Deduct balance and log calculation event atomically
        const executeGeneration = db.transaction(() => {
            db.prepare("UPDATE wallets SET coin_balance = coin_balance - ? WHERE user_id = ?").run(requiredCoins, userId);
            db.prepare(`
                INSERT INTO prediction_logs (user_id, lottery_id, predicted_numbers, is_bumper, generated_date)
                VALUES (?, ?, ?, ?, ?)
            `).run(userId, lotteryId, computedCombination, isBumper ? 1 : 0, todayStr);
        });

        executeGeneration();
        res.json({ success: true, combination: computedCombination, newBalance: wallet.coin_balance - requiredCoins });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ==========================================
//          ADMIN CONTROL GATEWAY APIs
// ==========================================

/**
 * A1. ADMIN CODE GENERATOR 
 * Creates secure manual payment recharge tokens (Tiers: 20, 50, 100)
 */
app.post('/api/admin/generate-token', (req, res) => {
    const { tierValue } = req.body; // Expecting string "20", "50", or "100"
    const coinReward = WALLET_PRICING.RECHARGE_TIERS[tierValue];

    if (!coinReward) return res.status(400).json({ error: "Invalid pricing package selection." });

    const tokenStr = `ASTRO-${Math.floor(1000 + Math.random() * 9000)}-${Math.random().toString(36).substring(2, 5).toUpperCase()}`;

    db.prepare("INSERT INTO recharge_codes (code_string, coin_value) VALUES (?, ?)").run(tokenStr, coinReward);
    res.json({ success: true, secureToken: tokenStr, awardsCoins: coinReward });
});

/**
 * A2. USER WALLET RECHARGE REDEMPTION BRIDGE
 */
app.post('/api/wallet/redeem', (req, res) => {
    const { phoneNumber, tokenString } = req.body;

    try {
        const code = db.prepare("SELECT * FROM recharge_codes WHERE code_string = ? AND is_used = 0").get(tokenString);
        const user = db.prepare("SELECT id FROM users WHERE phone_number = ? AND is_blocked = 0").get(phoneNumber);

        if (!code) return res.status(404).json({ error: "Token code is invalid or has already been redeemed." });
        if (!user) return res.status(404).json({ error: "Active user profile match missing." });

        const todayStr = new Date().toISOString();
        const executeRedemption = db.transaction(() => {
            db.prepare("UPDATE recharge_codes SET is_used = 1, used_by_phone = ?, used_at = ? WHERE id = ?").run(phoneNumber, todayStr, code.id);
            db.prepare("UPDATE wallets SET coin_balance = coin_balance + ? WHERE user_id = ?").run(code.coin_value, user.id);
        });

        executeRedemption();
        res.json({ success: true, message: `Successfully deposited ${code.coin_value} Coins to your profile wallet.` });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Start Hook
app.listen(PORT, async () => {
    console.log(`=======================================================`);
    console.log(` 🔮 AstroPredict Core Microserver running on port ${PORT}`);
    console.log(` 🔗 Access Shell Terminal: http://localhost:${PORT}`);
    console.log(`=======================================================`);
    
    // Seed and synchronize database results cache values on direct boot sequence
    try {
        await scrapers.triggerGlobalHarvest();
    } catch (err) {
        console.error("Initial data ingestion skip:", err.message);
    }
});