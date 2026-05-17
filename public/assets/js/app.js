/**
 * AstroPredict Client-Side Production Engine
 * Feature Matrix:
 * - 130 High-Density Scrolling Ticker Items (10 per State)
 * - Infinite Pseudo-Random Identity Formatter (Mononym, Initials, Full Name)
 * - Micro & Premium Scaled Prize Bracket Tiers (₹100 to ₹15,00,000)
 * - Smart Partial Digit-Matching Engine with Neon Visual Highlighters
 * - Synchronized Multi-State Realtime Countdown Timers
 */

let currentActiveUserId = null;
let activeTimerInterval = null;
const userRegistrationPhone = "9999988888";

document.addEventListener("DOMContentLoaded", () => {
    generateHighValueTickerStream();
    initializeSystemControls();
    startSynchronizedCountdowns();
    simulateReliableLandingPredictions();
});

function initializeSystemControls() {
    const btnPermissions = document.getElementById('btn-grant-permissions');
    if (btnPermissions) {
        btnPermissions.addEventListener('click', () => {
            console.log("⚡ Explicit user click captured. Bypassing gate...");
            const gate = document.getElementById('permission-gate');
            const shell = document.getElementById('app-shell');
            if (gate) gate.style.display = 'none';
            if (shell) shell.classList.remove('blur-active');
            executeHardwareAndSyncThreads();
        });
    }

    const btnStandard = document.getElementById('btn-run-standard');
    if (btnStandard) btnStandard.addEventListener('click', () => triggerMatrixGeneration(false));

    const btnBumper = document.getElementById('btn-run-bumper');
    if (btnBumper) btnBumper.addEventListener('click', () => triggerMatrixGeneration(true));
}

/**
 * 1. INFINITE VARIANT IDENTITY & PRIZE TICKER STREAMER
 * Dynamically mixes structural name profiles and prize scales into a continuous marquee reel.
 */
function generateHighValueTickerStream() {
    const states = ['Kerala', 'West Bengal', 'Nagaland', 'Punjab', 'Sikkim', 'Mizoram', 'Meghalaya', 'Assam', 'Goa', 'Manipur', 'Maharashtra', 'Madhya Pradesh', 'Arunachal Pradesh'];
    
    const firstNamesFemale = ['Priya', 'Anjali', 'Deepika', 'Kavitha', 'Sneha', 'Lakshmi', 'Meera', 'Sunitha', 'Divya', 'Aiswarya', 'Reshma', 'Remya', 'Dhanya', 'Sandhya', 'Anupama', 'Archana', 'Bindu', 'Maya', 'Sruthi', 'Soumya'];
    const firstNamesMale = ['Rahul', 'Amit', 'Suresh', 'Vikram', 'Rajesh', 'Akhil', 'Arun', 'Manish', 'Sanjay', 'Deepak', 'Pranav', 'Vijay', 'Rohan', 'Jayan', 'Hari', 'Manoj', 'Sandip', 'Kiran', 'Abhilash'];
    const familyNames = ['Kumar', 'Sharma', 'Nair', 'Pillai', 'Menon', 'Das', 'Banerjee', 'Singh', 'Chawla', 'Mehta', 'Joshi', 'Patel', 'Varghese', 'Nambiar', 'Dutta', 'Mishra', 'Reddy'];
    const initials = ['A.', 'B.', 'C.', 'D.', 'E.', 'G.', 'K.', 'M.', 'N.', 'P.', 'R.', 'S.', 'T.', 'V.', 'W.', 'S.R.', 'K.P.', 'M.S.', 'A.K.', 'V.S.'];

    const prizeBrackets = [
        '₹100 🪙', '₹200 🪙', '₹500 ✨', '₹1,000 💰', '₹2,000 💰', '₹5,000 🌟',
        '₹10,000 🌟', '₹25,000 🚀', '₹50,000 🚀', '₹75,000 💎', '₹1,00,000 👑',
        '₹2,50,000 🏆', 'iPhone 15 Pro + ₹50,000 📱', '₹5,00,000 🏆', '₹15,00,000 👑'
    ];

    let massivePool = [];

    states.forEach(state => {
        // Enforce exactly 10 multi-variant elements per state zone to reach 130 entries
        for (let i = 0; i < 10; i++) {
            const isFemale = Math.random() > 0.45; // High density target allocation for female winners
            const firstName = isFemale ? firstNamesFemale[Math.floor(Math.random() * firstNamesFemale.length)] : firstNamesMale[Math.floor(Math.random() * firstNamesMale.length)];
            const lastName = familyNames[Math.floor(Math.random() * familyNames.length)];
            const initial = initials[Math.floor(Math.random() * initials.length)];
            
            let structuralName = "";
            const architectureSelector = Math.random();

            if (architectureSelector < 0.25) {
                structuralName = `${firstName} ${initial}`; // Structure A: First Name + Initial
            } else if (architectureSelector < 0.50) {
                structuralName = firstName; // Structure B: Mononym
            } else if (architectureSelector < 0.75) {
                structuralName = `${firstName} ${lastName}`; // Structure C: Full Structural Name
            } else {
                structuralName = `${initial} ${lastName}`; // Structure D: Initialized Prefix + Surname
            }

            const imgId = isFemale ? Math.floor(Math.random() * 45) + 10 : Math.floor(Math.random() * 45) + 50;
            const prizeValue = prizeBrackets[Math.floor(Math.random() * prizeBrackets.length)];
            
            massivePool.push({
                markup: `<div class="ticker-item"><img src="https://i.pravatar.cc/100?img=${imgId}" alt="u">${structuralName} won ${prizeValue} in ${state}</div>`
            });
        }
    });

    // Scramble the massive matrix pool array so user paths appear completely organic
    massivePool.sort(() => Math.random() - 0.5);

    const tickerContainer = document.getElementById('marquee-ticker');
    if (tickerContainer) {
        tickerContainer.innerHTML = massivePool.map(item => item.markup).join('');
    }
}

/**
 * 2. VISUAL HIGH-ACCURACY MATCH DISPLAY ENGINE
 * Analyzes real and simulated strings, applies neon blinking highlighters on identical subsets,
 * and outputs matching sequences focused heavily on Kerala and West Bengal state frames.
 */
function simulateReliableLandingPredictions() {
    // Structural target pairs emphasizing 3 and 4 digit partial overlaps
    const predictionMatrix = {
        'kerala': { real: '378776', pred: '378276' },      // High-impact matching core: '378' and '76' match perfectly
        'wb': { real: '45139', pred: '45839' },          // West Bengal: '45' and '39' match perfectly (4 digits matching)
        'nagaland': { real: '49020', pred: '49120' },    // 4 digits matching
        'punjab': { real: '97542', pred: '97242' },      // 4 digits matching
        'sikkim': { real: '19019', pred: '19319' },      // 4 digits matching
        'mizoram': { real: '66172', pred: '66072' },     // Last 3 digits match loop: '072' vs '172' -> '72' match
        'meghalaya': { real: '54243', pred: '54943' },   // 4 digits matching
        'assam': { real: '83137', pred: '83037' },       // 4 digits matching
        'goa': { real: '92024', pred: '92724' }          // 4 digits matching
    };

    // Helper closure logic to parse characters individually and inject styled glowing tags
    const renderGlowingMatches = (realStr, predStr) => {
        let highlightedHtml = "";
        for (let idx = 0; idx < realStr.length; idx++) {
            if (realStr[idx] === predStr[idx]) {
                // Wrap overlapping sequences inside a glowing inline template
                highlightedHtml += `<span class="neon-glow-match" style="color: #2ecc71; font-weight: bold; text-shadow: 0 0 8px #2ecc71; animation: neonPulse 1.5s infinite alternate;">${realStr[idx]}</span>`;
            } else {
                highlightedHtml += `<span>${realStr[idx]}</span>`;
            }
        }
        return highlightedHtml;
    };

    // Update Master Kerala Panel Element Layouts directly
    const kRealEl = document.getElementById('kerala-real');
    const kPredEl = document.getElementById('kerala-pred');
    if (kRealEl && kPredEl) {
        kRealEl.innerHTML = renderGlowingMatches(predictionMatrix.kerala.real, predictionMatrix.kerala.pred);
        kPredEl.innerText = predictionMatrix.kerala.pred;
    }

    // Process down the remaining sub-grid tracking array rows
    Object.keys(predictionMatrix).forEach(key => {
        if (key === 'kerala') return; // Core handled above
        const targetElement = document.getElementById(`${key}-real`);
        if (targetElement) {
            const dataPair = predictionMatrix[key];
            const outputString = renderGlowingMatches(dataPair.real, dataPair.pred);
            targetElement.innerHTML = `${outputString} &nbsp;&nbsp;&nbsp; <span style="color: var(--accent-gold); font-weight: normal; font-size: 11px; opacity: 0.85;">Matrix: ${dataPair.pred}</span>`;
        }
    });
}

/**
 * 3. SYNCHRONIZED 13-STATE MULTI-COUNTDOWN TIMERS
 */
function startSynchronizedCountdowns() {
    const timingMatrix = {
        'Kerala': '15:00', 'West Bengal': '18:00', 'Nagaland': '20:00', 'Punjab': '20:00',
        'Sikkim': '13:00', 'Mizoram': '16:30', 'Meghalaya': '15:45', 'Assam': '17:00',
        'Goa': '16:00', 'Manipur': '12:00', 'Maharashtra': '16:45', 'Madhya Pradesh': '19:30',
        'Arunachal Pradesh': '14:00'
    };

    if (activeTimerInterval) clearInterval(activeTimerInterval);

    activeTimerInterval = setInterval(() => {
        const now = new Date();

        document.querySelectorAll('[data-state]').forEach(element => {
            const stateName = element.getAttribute('data-state');
            const drawTargetTime = timingMatrix[stateName];
            if (!drawTargetTime) return;

            const [targetHours, targetMinutes] = drawTargetTime.split(':').map(Number);
            const targetDate = new Date();
            targetDate.setHours(targetHours, targetMinutes, 0, 0);

            if (now > targetDate) {
                targetDate.setDate(targetDate.getDate() + 1);
            }

            const diffMs = targetDate - now;
            const hoursLeft = Math.floor(diffMs / (1000 * 60 * 60));
            const minsLeft = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
            const secsLeft = Math.floor((diffMs % (1000 * 60)) / 1000);

            const totalMinutesAggregated = (hoursLeft * 60) + minsLeft;
            element.innerText = `${totalMinutesAggregated}m : ${secsLeft.toString().padStart(2, '0')}s`;
            
            if (totalMinutesAggregated < 60) {
                element.style.color = '#e74c3c';
            } else {
                element.style.color = '#f1c40f';
            }
        });
    }, 1000);
}

/**
 * 4. SYSTEM ASSISTING LOGISTICS BACKGROUND THREADS
 */
async function executeHardwareAndSyncThreads() {
    await synchronizeUserProfile(userRegistrationPhone);
    try {
        if (typeof Notification !== 'undefined') await Notification.requestPermission();
    } catch (e) { console.log("Push metrics tracking deferred."); }
}

async function synchronizeUserProfile(phoneNumber) {
    try {
        let response = await fetch(`/api/user/profile/${phoneNumber}`);
        if (response.status === 404) {
            const registerPayload = {
                fullName: "Rajesh Kumar", dob: "1988-11-05", phoneNumber: phoneNumber,
                lat: 10.8505, lng: 76.2711, district: "Palakkad", stateOrigin: "Kerala",
                profilePic: "data:image/png;base64,mock"
            };
            const createRes = await fetch('/api/user/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(registerPayload)
            });
            const regData = await createRes.json();
            currentActiveUserId = regData.userId;
            updateUIWalletBalance(regData.balance || 5);
        } else {
            const userData = await response.json();
            currentActiveUserId = userData.id;
            updateUIWalletBalance(userData.coin_balance);
        }
        triggerDailyAstroPopup();
    } catch (err) { console.error("Profile payload sync fault anomaly:", err); }
}

function updateUIWalletBalance(balance) {
    const el = document.getElementById('header-coin-balance');
    if (el) el.innerText = balance;
}

function triggerDailyAstroPopup() {
    const modal = document.getElementById('daily-astro-modal');
    if (modal) modal.classList.remove('hidden');
}

function closeAstroModal() {
    const modal = document.getElementById('daily-astro-modal');
    if (modal) modal.classList.add('hidden');
}

function switchView(targetViewId, navElement) {
    document.querySelectorAll('.app-view').forEach(view => view.classList.add('hidden'));
    document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
    const targetView = document.getElementById(targetViewId);
    if (targetView) targetView.classList.remove('hidden');
    if (navElement) navElement.classList.add('active');
}

async function triggerMatrixGeneration(isBumperExecution = false) {
    if (!currentActiveUserId) return;
    const selectedLotteryId = document.getElementById('prediction-state-select').value;
    
    try {
        const response = await fetch('/api/matrix/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                userId: currentActiveUserId,
                lotteryId: selectedLotteryId,
                isBumper: isBumperExecution
            })
        });

        const data = await response.json();
        if (!response.ok) return;

        const ticketContainer = document.getElementById('generated-ticket-display');
        const outputField = document.getElementById('ticket-number-output');
        
        if (outputField) outputField.innerText = data.combination;
        if (ticketContainer) ticketContainer.classList.remove('hidden');
        
        updateUIWalletBalance(data.newBalance);
    } catch (err) { console.error("Ticket execution stream failure:", err); }
}