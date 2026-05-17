const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

// Set the target storage paths for your local engine database file
const dbPath = path.resolve(__dirname, '../../astropredict.db');
const schemaPath = path.resolve(__dirname, 'schema.sql');

// Initialize connection pool (creates the file automatically if missing)
const db = new Database(dbPath, { 
    verbose: null // Prevents console logs from cluttering your CMD window during bulk runs
});

// Optimize SQLite for high-concurrency mobile app lookups
db.pragma('journal_mode = WAL'); // Write-Ahead Logging for blistering performance
db.pragma('synchronous = NORMAL');

// Check if the database tables need construction
const tableCheck = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='users'").get();

if (!tableCheck) {
    console.log("⚡ AstroPredict Database initializing for the first time...");
    try {
        const schemaSQL = fs.readFileSync(schemaPath, 'utf8');
        db.exec(schemaSQL);
        console.log("✅ Database schema tables and indexes constructed successfully.");
        
        // Seed initial core data for your 13 Target State configurations
        seedInitialLotteries();
    } catch (error) {
        console.error("❌ Critical Failure initializing database structures:", error.message);
        process.exit(1);
    }
} else {
    console.log("📡 Connected to existing AstroPredict SQLite instance safely.");
}

// Function to populate the 13 states with their primary draw schemas as discussed
function seedInitialLotteries() {
    const defaultLotteries = [
        { state: 'Kerala', name: 'Kerala State Daily', time: '15:00', digits: 6 },
        { state: 'West Bengal', name: 'Dear Bangabhumi', time: '18:00', digits: 5 },
        { state: 'Nagaland', name: 'Dear Sambad Night', time: '20:00', digits: 5 },
        { state: 'Punjab', name: 'Punjab State Weekly', time: '20:00', digits: 5 },
        { state: 'Sikkim', name: 'Dear Sikkim Morning', time: '13:00', digits: 5 },
        { state: 'Mizoram', name: 'Mizoram Gold Daily', time: '16:30', digits: 5 },
        { state: 'Meghalaya', name: 'Shillong Teer Round 1', time: '15:45', digits: 2 },
        { state: 'Assam', name: 'Assam Kuil Daily', time: '17:00', digits: 4 },
        { state: 'Goa', name: 'Rajshree Daily', time: '16:00', digits: 5 },
        { state: 'Manipur', name: 'Manipur Super Daily', time: '12:00', digits: 4 },
        { state: 'Maharashtra', name: 'Maharashtra State Draw', time: '16:45', digits: 5 },
        { state: 'Madhya Pradesh', name: 'MP Regional Hub', time: '19:30', digits: 5 },
        { state: 'Arunachal Pradesh', name: 'Labh Laxmi Daily', time: '14:00', digits: 5 }
    ];

    const insertStmt = db.prepare(`
        INSERT INTO lotteries (state_name, game_name, draw_time, digit_count)
        VALUES (?, ?, ?, ?)
    `);

    // Run the insertions as an atomic transaction for safety
    const transaction = db.transaction((rows) => {
        for (const row of rows) {
            insertStmt.run(row.state, row.name, row.time, row.digits);
        }
    });

    transaction(defaultLotteries);
    console.log("🌱 Seeded 13 core state alignment parameters into your database.");
}

module.exports = db;