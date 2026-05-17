/**
 * AstroPredict Mathematical Core
 * Blends Chaldean Numerology letter reductions with geometric coordinate filters.
 */

// 1. CHALDEAN ALPHABET VALUE MAPPING TABLE
// Traditional conversion matrix omitting number 9 as it is considered sacred/infinite.
const CHALDEAN_MAP = {
    A: 1, I: 1, J: 1, Q: 1, Y: 1,
    B: 2, K: 2, R: 2,
    C: 3, G: 3, L: 3, S: 3,
    D: 4, M: 4, T: 4,
    E: 5, H: 5, N: 5, X: 5,
    U: 6, V: 6, W: 6,
    O: 7, Z: 7,
    F: 8, P: 8
};

/**
 * Reduces any multi-digit integer down to a single-digit root (1 to 9)
 * via traditional mathematical digital root extraction.
 */
function reduceToSingleDigit(num) {
    while (num > 9) {
        num = num.toString().split('').reduce((acc, digit) => acc + parseInt(digit, 10), 0);
    }
    return num;
}

/**
 * Transforms an incoming string name into a Chaldean destiny value.
 */
function getChaldeanNameValue(name) {
    const cleanName = name.toUpperCase().replace(/[^A-Z]/g, '');
    let totalSum = 0;
    
    for (let i = 0; i < cleanName.length; i++) {
        const char = cleanName[i];
        if (CHALDEAN_MAP[char]) {
            totalSum += CHALDEAN_MAP[char];
        }
    }
    
    return reduceToSingleDigit(totalSum);
}

/**
 * Computes the Psychic number root derived from their precise calendar date of birth string.
 */
function getPsychicNumber(dobString) {
    // DOB format: YYYY-MM-DD -> extract the day section
    const dayComponent = parseInt(dobString.split('-')[2], 10);
    return reduceToSingleDigit(dayComponent);
}

/**
 * Generates a completely customized lottery number combination matching the user's variables.
 * Uses deterministic mathematical seeds so a user always gets their identical daily matrix.
 */
function generateCosmicCombination(userName, dobString, lat, lng, digitCount) {
    const destinyNumber = getChaldeanNameValue(userName);
    const psychicNumber = getPsychicNumber(dobString);
    
    // Convert geographic coordinate variations into integer mathematical anchors
    const geoSeed = Math.abs(Math.floor((lat || 22.0) * 1000 + (lng || 78.0) * 1000));
    
    // Combine structural components into a master seed variable
    const masterSeed = destinyNumber * psychicNumber + geoSeed + digitCount;
    
    let combinationResult = "";
    
    // Generate each pseudo-random digit sequentially based on the planetary seed rotation loop
    for (let i = 0; i < digitCount; i++) {
        const structuralModifier = (masterSeed * (i + 7) + 13) % 10;
        combinationResult += structuralModifier.toString();
    }
    
    return combinationResult;
}

module.exports = {
    reduceToSingleDigit,
    getChaldeanNameValue,
    getPsychicNumber,
    generateCosmicCombination
};