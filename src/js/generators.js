/**
 * High School Football Sim - Player & Coach Generators
 * Creates random players and coaches with realistic attributes
 * Version 0.2.0
 */

// =============================================
// NAME DATA
// =============================================

const FirstNames = {
    male: [
        'James', 'John', 'Michael', 'David', 'Chris', 'Matthew', 'Joshua', 'Daniel', 'Andrew', 'Joseph',
        'Marcus', 'Deshawn', 'Tyrell', 'Jamal', 'DeAndre', 'Terrance', 'Malik', 'Darius', 'Javon', 'Kyler',
        'Brandon', 'Tyler', 'Austin', 'Justin', 'Ryan', 'Kevin', 'Eric', 'Jason', 'Brian', 'Steven',
        'Jesus', 'Carlos', 'Miguel', 'Jose', 'Luis', 'Diego', 'Alejandro', 'Juan', 'Antonio', 'Gabriel',
        'Trevon', 'Jaylen', 'Cam', 'Bryce', 'Jalen', 'Tre', 'Zay', 'Kobe', 'LeBron', 'Deion',
        'Hunter', 'Colton', 'Cody', 'Blake', 'Chase', 'Tanner', 'Wyatt', 'Cole', 'Luke', 'Jake',
        'Isaiah', 'Elijah', 'Noah', 'Ethan', 'Mason', 'Aiden', 'Liam', 'Logan', 'Jackson', 'Caleb'
    ]
};

const LastNames = [
    'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez',
    'Anderson', 'Taylor', 'Thomas', 'Moore', 'Jackson', 'Martin', 'Lee', 'Thompson', 'White', 'Harris',
    'Clark', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen', 'King', 'Wright', 'Scott', 'Green',
    'Baker', 'Adams', 'Nelson', 'Hill', 'Ramirez', 'Campbell', 'Mitchell', 'Roberts', 'Carter', 'Phillips',
    'Evans', 'Turner', 'Torres', 'Parker', 'Collins', 'Edwards', 'Stewart', 'Flores', 'Morris', 'Murphy',
    'Washington', 'Jefferson', 'Coleman', 'Jenkins', 'Perry', 'Powell', 'Long', 'Patterson', 'Hughes', 'Price',
    'Sanders', 'Ross', 'Foster', 'Gonzalez', 'Bryant', 'Alexander', 'Russell', 'Griffin', 'Diaz', 'Hayes'
];

const Cities = [
    'Los Angeles, CA', 'Houston, TX', 'Dallas, TX', 'Miami, FL', 'Atlanta, GA',
    'Chicago, IL', 'Phoenix, AZ', 'Philadelphia, PA', 'San Antonio, TX', 'San Diego, CA',
    'Jacksonville, FL', 'Fort Worth, TX', 'Columbus, OH', 'Charlotte, NC', 'Indianapolis, IN',
    'Seattle, WA', 'Denver, CO', 'Boston, MA', 'Nashville, TN', 'Detroit, MI',
    'New Orleans, LA', 'Baltimore, MD', 'Las Vegas, NV', 'Louisville, KY', 'Memphis, TN',
    'Oakland, CA', 'Tampa, FL', 'Fresno, CA', 'Sacramento, CA', 'Long Beach, CA',
    'Kansas City, MO', 'Cleveland, OH', 'Virginia Beach, VA', 'Raleigh, NC', 'Omaha, NE',
    'Baton Rouge, LA', 'Mobile, AL', 'Birmingham, AL', 'Savannah, GA', 'Austin, TX'
];

// =============================================
// POSITION DATA
// =============================================

const Positions = {
    offense: ['QB', 'RB', 'WR', 'TE', 'OL'],
    defense: ['DL', 'LB', 'CB', 'S'],
    specialTeams: ['K', 'P'],
    all: ['QB', 'RB', 'WR', 'TE', 'OL', 'DL', 'LB', 'CB', 'S', 'K', 'P']
};

const PositionArchetypes = {
    QB: ['Field General', 'Improviser', 'Scrambler', 'Strong Arm'],
    RB: ['Elusive Back', 'Power Back', 'Receiving Back', 'All-Purpose'],
    WR: ['Deep Threat', 'Route Runner', 'Possession', 'Slot', 'Red Zone Threat'],
    TE: ['Blocking TE', 'Receiving TE', 'Versatile TE'],
    OL: ['Pass Protector', 'Road Grader', 'Agile'],
    DL: ['Speed Rusher', 'Power Rusher', 'Run Stopper', 'Balanced'],
    LB: ['Field General', 'Pass Coverage', 'Run Stopper', 'Pass Rusher'],
    CB: ['Man to Man', 'Zone', 'Slot'],
    S: ['Free Safety', 'Strong Safety', 'Hybrid'],
    K: ['Accurate', 'Power'],
    P: ['Coffin Corner', 'Boomer'],
    RS: ['Speedster', 'Elusive', 'Decisive', 'Power Runner', 'Balanced']
};

const PositionHeightRanges = {
    QB: { min: 70, max: 78 },   // 5'10" - 6'6"
    RB: { min: 66, max: 74 },   // 5'6" - 6'2"
    WR: { min: 68, max: 78 },   // 5'8" - 6'6"
    TE: { min: 74, max: 80 },   // 6'2" - 6'8"
    OL: { min: 74, max: 80 },   // 6'2" - 6'8"
    DL: { min: 72, max: 80 },   // 6'0" - 6'8"
    LB: { min: 70, max: 76 },   // 5'10" - 6'4"
    CB: { min: 68, max: 74 },   // 5'8" - 6'2"
    S: { min: 70, max: 76 },    // 5'10" - 6'4"
    K: { min: 68, max: 76 },    // 5'8" - 6'4"
    P: { min: 70, max: 78 }     // 5'10" - 6'6"
};

const PositionWeightRanges = {
    QB: { min: 180, max: 235 },
    RB: { min: 175, max: 230 },
    WR: { min: 165, max: 215 },
    TE: { min: 225, max: 270 },
    OL: { min: 260, max: 330 },
    DL: { min: 240, max: 310 },
    LB: { min: 210, max: 255 },
    CB: { min: 170, max: 205 },
    S: { min: 185, max: 220 },
    K: { min: 170, max: 210 },
    P: { min: 180, max: 220 }
};

// Key attributes by position for weighted generation
const PositionKeyAttributes = {
    QB: ['throwPower', 'shortAccuracy', 'mediumAccuracy', 'deepAccuracy', 'speed', 'playAction'],
    RB: ['speed', 'ballCarrierVision', 'carrying', 'jukingMoves', 'stiffArm', 'catching'],
    WR: ['speed', 'catching', 'routeRunning', 'release', 'jumping', 'acceleration'],
    TE: ['catching', 'runBlocking', 'passBlocking', 'speed', 'strength', 'routeRunning'],
    OL: ['runBlocking', 'passBlocking', 'strength', 'impactBlocking', 'leadBlocking', 'awareness'],
    DL: ['blockShedding', 'tackling', 'pursuit', 'passRush', 'strength', 'speed'],
    LB: ['blockShedding', 'tackling', 'pursuit', 'zoneCoverage', 'speed', 'hitPower'],
    CB: ['manCoverage', 'zoneCoverage', 'speed', 'playRecognition', 'tackling', 'jumping'],
    S: ['zoneCoverage', 'tackling', 'hitPower', 'pursuit', 'speed', 'playRecognition'],
    K: ['kickPower', 'kickAccuracy', 'fieldGoalAccuracy', 'kickoffPower'],
    P: ['puntPower', 'puntAccuracy', 'hangTime', 'directional'],
    RS: ['speed', 'acceleration', 'ballCarrierVision', 'jukingMoves', 'catching', 'ballSecurity']
};

// =============================================
// POTENTIAL & GRADES
// =============================================

const PotentialGrades = ['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D', 'F'];
const PotentialWeights = [2, 5, 8, 12, 18, 20, 15, 10, 5, 3, 2]; // Distribution weights

const DurabilityGrades = ['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D', 'F'];
const DurabilityWeights = [5, 10, 15, 18, 20, 15, 8, 5, 2, 1, 1];

// =============================================
// UTILITY FUNCTIONS
// =============================================

function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFloat(min, max) {
    return Math.random() * (max - min) + min;
}

function randomElement(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function weightedRandom(items, weights) {
    const totalWeight = weights.reduce((a, b) => a + b, 0);
    let random = Math.random() * totalWeight;
    for (let i = 0; i < items.length; i++) {
        random -= weights[i];
        if (random <= 0) return items[i];
    }
    return items[items.length - 1];
}

function formatHeight(inches) {
    const feet = Math.floor(inches / 12);
    const remainingInches = inches % 12;
    return `${feet}' ${remainingInches}"`;
}

function generateId(prefix, name, year) {
    const cleanName = name.toLowerCase().replace(/[^a-z]/g, '_');
    return `${prefix}_${year}_${cleanName}`;
}

// =============================================
// ATTRIBUTE GENERATION
// =============================================

/**
 * Generate base attribute value with variance
 */
function generateAttribute(base, variance = 15, min = 1, max = 99) {
    const value = base + randomInt(-variance, variance);
    return Math.max(min, Math.min(max, value));
}

/**
 * Generate attributes for a specific position
 */
function generatePositionAttributes(position, overallTarget, potential) {
    const keyAttrs = PositionKeyAttributes[position] || [];
    const potentialBonus = getPotentialBonus(potential);

    // Base attribute level based on overall target
    const baseLevel = overallTarget - 10;

    const attributes = {
        athleticism: {
            speed: generateAttribute(baseLevel, 15, 40, position === 'OL' ? 75 : 120),
            acceleration: generateAttribute(baseLevel, 12, 45, 99),
            agility: generateAttribute(baseLevel, 12, 45, 99),
            evasion: generateAttribute(baseLevel - 5, 15, 30, 99),
            strength: generateAttribute(baseLevel, 12, 40, 99),
            jumping: generateAttribute(baseLevel - 5, 15, 35, 99),
            stamina: generateAttribute(baseLevel + 5, 10, 50, 99)
        },
        ballSkills: {
            ballCarrierVision: generateAttribute(baseLevel - 10, 20, 20, 120),
            ballSecurity: generateAttribute(baseLevel, 12, 40, 99),
            catching: generateAttribute(baseLevel - 10, 18, 20, 99),
            routeRunning: generateAttribute(baseLevel - 10, 18, 20, 99),
            catchInTraffic: generateAttribute(baseLevel - 15, 18, 15, 99),
            spectacularCatch: generateAttribute(baseLevel - 20, 20, 10, 99),
            release: generateAttribute(baseLevel - 10, 15, 20, 99)
        },
        passing: {
            armStrength: generateAttribute(baseLevel - 30, 20, 5, 99),
            accuracy: generateAttribute(baseLevel - 30, 20, 5, 99),
            shortAccuracy: generateAttribute(baseLevel - 30, 20, 5, 99),
            mediumAccuracy: generateAttribute(baseLevel - 30, 20, 5, 99),
            deepAccuracy: generateAttribute(baseLevel - 35, 20, 5, 99),
            throwOnRun: generateAttribute(baseLevel - 35, 20, 5, 99),
            throwUnderPressure: generateAttribute(baseLevel - 35, 20, 5, 99),
            quarterbackIQ: generateAttribute(baseLevel - 30, 20, 5, 99),
            playAction: generateAttribute(baseLevel - 30, 20, 5, 99)
        },
        defense: {
            tackling: generateAttribute(baseLevel - 15, 18, 20, 99),
            hitPower: generateAttribute(baseLevel - 20, 18, 15, 99),
            blockShedding: generateAttribute(baseLevel - 20, 18, 15, 99),
            pursuit: generateAttribute(baseLevel - 15, 15, 20, 99),
            manCoverage: generateAttribute(baseLevel - 25, 20, 10, 99),
            zoneCoverage: generateAttribute(baseLevel - 25, 20, 10, 99),
            defensiveIQ: generateAttribute(baseLevel - 20, 15, 15, 99),
            passRush: generateAttribute(baseLevel - 25, 20, 10, 99),
            finesseMoves: generateAttribute(baseLevel - 25, 20, 10, 99),
            powerMoves: generateAttribute(baseLevel - 25, 20, 10, 99),
            playRecognition: generateAttribute(baseLevel - 15, 15, 20, 99)
        },
        blocking: {
            runBlocking: generateAttribute(baseLevel - 20, 18, 15, 99),
            passBlocking: generateAttribute(baseLevel - 20, 18, 15, 99),
            impactBlocking: generateAttribute(baseLevel - 25, 18, 10, 99),
            leadBlocking: generateAttribute(baseLevel - 25, 18, 10, 99)
        },
        kickingPunting: {
            kickPower: generateAttribute(baseLevel - 40, 25, 5, 99),
            kickAccuracy: generateAttribute(baseLevel - 40, 25, 5, 99),
            puntPower: generateAttribute(baseLevel - 40, 25, 5, 99),
            puntAccuracy: generateAttribute(baseLevel - 40, 25, 5, 99)
        },
        intangibles: {
            awareness: generateAttribute(baseLevel, 10, 40, 99),
            clutch: generateAttribute(baseLevel - 5, 15, 30, 99),
            leadership: generateAttribute(baseLevel - 10, 20, 20, 99),
            discipline: generateAttribute(baseLevel, 12, 40, 99),
            workEthic: generateAttribute(baseLevel, 12, 40, 99),
            coachability: generateAttribute(baseLevel + 5, 10, 45, 99)
        }
    };

    // Boost key attributes for position
    keyAttrs.forEach(attr => {
        for (const category of Object.values(attributes)) {
            if (category[attr] !== undefined) {
                category[attr] = Math.min(category[attr] === 'speed' || attr === 'ballCarrierVision' ? 120 : 99,
                    category[attr] + randomInt(10, 25));
            }
        }
    });

    // Position-specific adjustments
    applyPositionAdjustments(attributes, position, overallTarget);

    return attributes;
}

/**
 * Apply position-specific attribute adjustments
 */
function applyPositionAdjustments(attrs, position, overall) {
    switch (position) {
        case 'QB':
            attrs.passing.armStrength = generateAttribute(overall, 8, 50, 99);
            attrs.passing.accuracy = generateAttribute(overall, 8, 50, 99);
            attrs.passing.shortAccuracy = generateAttribute(overall, 8, 50, 99);
            attrs.passing.mediumAccuracy = generateAttribute(overall - 3, 10, 45, 99);
            attrs.passing.deepAccuracy = generateAttribute(overall - 8, 12, 40, 99);
            attrs.passing.quarterbackIQ = generateAttribute(overall - 5, 10, 40, 99);
            break;

        case 'RB':
            attrs.athleticism.speed = generateAttribute(overall + 5, 8, 70, 120);
            attrs.athleticism.evasion = generateAttribute(overall, 8, 60, 99);
            attrs.ballSkills.ballCarrierVision = generateAttribute(overall + 5, 10, 60, 120);
            attrs.ballSkills.ballSecurity = generateAttribute(overall - 5, 10, 55, 99);
            break;

        case 'WR':
            attrs.athleticism.speed = generateAttribute(overall + 5, 8, 75, 120);
            attrs.ballSkills.catching = generateAttribute(overall, 8, 60, 99);
            attrs.ballSkills.routeRunning = generateAttribute(overall - 3, 10, 55, 99);
            attrs.ballSkills.release = generateAttribute(overall - 5, 10, 50, 99);
            break;

        case 'TE':
            attrs.ballSkills.catching = generateAttribute(overall - 5, 10, 50, 99);
            attrs.blocking.runBlocking = generateAttribute(overall - 8, 12, 45, 99);
            attrs.athleticism.strength = generateAttribute(overall - 3, 10, 55, 99);
            break;

        case 'OL':
            attrs.blocking.runBlocking = generateAttribute(overall, 8, 55, 99);
            attrs.blocking.passBlocking = generateAttribute(overall, 8, 55, 99);
            attrs.athleticism.strength = generateAttribute(overall + 5, 8, 65, 99);
            attrs.athleticism.speed = generateAttribute(overall - 25, 10, 40, 75);
            break;

        case 'DL':
            attrs.defense.passRush = generateAttribute(overall - 3, 10, 50, 99);
            attrs.defense.blockShedding = generateAttribute(overall, 8, 55, 99);
            attrs.athleticism.strength = generateAttribute(overall, 8, 60, 99);
            attrs.defense.tackling = generateAttribute(overall - 5, 10, 50, 99);
            break;

        case 'LB':
            attrs.defense.tackling = generateAttribute(overall, 8, 60, 99);
            attrs.defense.pursuit = generateAttribute(overall - 3, 10, 55, 99);
            attrs.defense.playRecognition = generateAttribute(overall - 5, 10, 50, 99);
            break;

        case 'CB':
            attrs.defense.manCoverage = generateAttribute(overall, 8, 55, 99);
            attrs.athleticism.speed = generateAttribute(overall + 5, 8, 75, 120);
            attrs.athleticism.agility = generateAttribute(overall, 8, 60, 99);
            break;

        case 'S':
            attrs.defense.zoneCoverage = generateAttribute(overall - 3, 10, 50, 99);
            attrs.defense.tackling = generateAttribute(overall - 5, 10, 50, 99);
            attrs.athleticism.speed = generateAttribute(overall, 10, 70, 110);
            break;

        case 'K':
            attrs.kickingPunting.kickPower = generateAttribute(overall, 8, 55, 99);
            attrs.kickingPunting.kickAccuracy = generateAttribute(overall, 8, 55, 99);
            break;

        case 'P':
            attrs.kickingPunting.puntPower = generateAttribute(overall, 8, 55, 99);
            attrs.kickingPunting.puntAccuracy = generateAttribute(overall, 8, 55, 99);
            break;
    }
}

function getPotentialBonus(potential) {
    const bonuses = {
        'A+': 15, 'A': 12, 'A-': 10, 'B+': 8, 'B': 5,
        'B-': 3, 'C+': 2, 'C': 1, 'C-': 0, 'D': -2, 'F': -5
    };
    return bonuses[potential] || 0;
}

// =============================================
// PLAYER GENERATOR
// =============================================

/**
 * Generate a complete player
 */
function generatePlayer(options = {}) {
    const {
        position = randomElement(Positions.all),
        classYear = randomElement(['Fr', 'So', 'Jr', 'Sr']),
        overallMin = 55,
        overallMax = 85,
        schoolId = null,
        year = new Date().getFullYear()
    } = options;

    const firstName = randomElement(FirstNames.male);
    const lastName = randomElement(LastNames);
    const fullName = `${firstName} ${lastName}`;

    // Determine overall based on class year (upperclassmen tend to be higher)
    const classBonus = { 'Fr': 0, 'So': 5, 'Jr': 10, 'Sr': 15 }[classYear] || 0;
    const baseOverall = randomInt(overallMin, overallMax);
    const overall = Math.min(99, baseOverall + classBonus);

    // Generate potential (higher potential for younger players)
    const potentialIndex = classYear === 'Fr' ? randomInt(0, 4) :
                          classYear === 'So' ? randomInt(1, 6) :
                          classYear === 'Jr' ? randomInt(2, 7) : randomInt(3, 9);
    const potential = PotentialGrades[Math.min(potentialIndex, PotentialGrades.length - 1)];

    // Durability
    const durability = weightedRandom(DurabilityGrades, DurabilityWeights);

    // Physical attributes
    const heightRange = PositionHeightRanges[position];
    const weightRange = PositionWeightRanges[position];
    const heightInches = randomInt(heightRange.min, heightRange.max);
    const weight = randomInt(weightRange.min, weightRange.max);

    // Archetype
    const archetype = randomElement(PositionArchetypes[position]);

    // Star rating based on overall and potential
    const starRating = calculateStarRating(overall, potential);

    // Generate attributes
    const attributes = generatePositionAttributes(position, overall, potential);

    // Rankings (only for high-rated players)
    // State rank - more common (top players in state)
    const stateRank = overall >= 70 ? randomInt(1, 100) : (overall >= 60 ? randomInt(100, 250) : null);
    // National rank - only elite players
    const nationalRank = overall >= 85 ? randomInt(1, 100) : (overall >= 80 ? randomInt(100, 500) : null);
    const positionRank = overall >= 75 ? randomInt(1, 100) : null;

    const player = {
        id: generateId('player', `${firstName}_${lastName}`, year),
        schoolId: schoolId,

        header: {
            position,
            firstName,
            lastName,
            class: classYear,
            height: formatHeight(heightInches),
            heightInches,
            weight,
            archetype,
            overall,
            potential,
            durability,
            starRating,
            stateRank,
            nationalRank,
            positionRank,
            hometown: randomElement(Cities),
            recruitingClass: year - ({ 'Fr': 0, 'So': 1, 'Jr': 2, 'Sr': 3 }[classYear] || 0),
            graduationYear: year + ({ 'Fr': 4, 'So': 3, 'Jr': 2, 'Sr': 1 }[classYear] || 1),
            schoolRecordHolder: false,
            recordsHeld: 0
        },

        attributes,

        seasonStats: {},
        careerStats: initializeCareerStats(position),
        schoolRecords: [],

        recruiting: {
            offers: [],
            commitment: null
        },

        development: {
            overallHistory: [
                { season: year, class: classYear, overall, potential }
            ]
        },

        status: 'active', // active, injured, suspended, graduated
        injuryWeeksRemaining: 0
    };

    return player;
}

/**
 * Calculate star rating from overall and potential
 */
function calculateStarRating(overall, potential) {
    const potentialBonus = {
        'A+': 0.5, 'A': 0.4, 'A-': 0.3, 'B+': 0.2, 'B': 0.1,
        'B-': 0, 'C+': -0.1, 'C': -0.2, 'C-': -0.3, 'D': -0.4, 'F': -0.5
    }[potential] || 0;

    let stars = 1.0;
    if (overall >= 90) stars = 5.0;
    else if (overall >= 85) stars = 4.5;
    else if (overall >= 80) stars = 4.0;
    else if (overall >= 75) stars = 3.5;
    else if (overall >= 70) stars = 3.0;
    else if (overall >= 65) stars = 2.5;
    else if (overall >= 60) stars = 2.0;
    else if (overall >= 55) stars = 1.5;

    return Math.max(1.0, Math.min(5.0, stars + potentialBonus));
}

/**
 * Initialize empty career stats structure
 */
function initializeCareerStats(position) {
    const stats = {
        gamesPlayed: 0,
        gamesStarted: 0
    };

    if (['QB'].includes(position)) {
        stats.passing = { attempts: 0, completions: 0, yards: 0, touchdowns: 0, interceptions: 0 };
        stats.rushing = { attempts: 0, yards: 0, touchdowns: 0 };
    }

    if (['RB', 'WR', 'TE'].includes(position)) {
        stats.rushing = { attempts: 0, yards: 0, touchdowns: 0, fumbles: 0 };
        stats.receiving = { targets: 0, receptions: 0, yards: 0, touchdowns: 0 };
    }

    if (['DL', 'LB', 'CB', 'S'].includes(position)) {
        stats.defense = { tackles: 0, tacklesForLoss: 0, sacks: 0, interceptions: 0, passDeflections: 0, forcedFumbles: 0 };
    }

    if (['K'].includes(position)) {
        stats.kicking = { fgAttempts: 0, fgMade: 0, longFG: 0, xpAttempts: 0, xpMade: 0 };
    }

    if (['P'].includes(position)) {
        stats.punting = { punts: 0, yards: 0, average: 0, inside20: 0, touchbacks: 0 };
    }

    return stats;
}

// =============================================
// COACH GENERATOR
// =============================================

const CoachTitles = [
    'Rookie Coach', 'Rising Coach', 'Established Coach', 'Veteran Coach',
    'Offensive Guru', 'Defensive Mastermind', 'QB Whisperer', 'Player Developer',
    'Recruiter Elite', 'Championship Coach', 'Dynasty Builder', 'Program Savior', 'Legend'
];

const OffensiveSchemes = [
    'Balanced', 'Pass First', 'Run Heavy', 'Spread', 'Air Raid',
    'West Coast', 'Pro Style', 'Triple Option', 'Pistol', 'Power Run'
];

const DefensiveSchemes = ['4-3', '3-4', '4-2-5', '3-3-5', '5-2', '46'];
const DefensiveStyles = ['Aggressive Man', 'Zone', 'Blitz Heavy', 'Bend Don\'t Break', 'Balanced', 'Press Man'];

/**
 * Generate a complete coach
 */
function generateCoach(options = {}) {
    const {
        role = 'HC',
        ageMin = 28,
        ageMax = 65,
        experienceYears = null,
        schoolId = null
    } = options;

    const firstName = randomElement(FirstNames.male);
    const lastName = randomElement(LastNames);
    const age = randomInt(ageMin, ageMax);

    // Experience based on age
    const maxExperience = Math.max(1, age - 25);
    const experience = experienceYears !== null ? experienceYears : randomInt(1, maxExperience);

    // Level based on experience and some randomness
    const baseLevel = Math.min(50, Math.floor(experience * 1.5) + randomInt(1, 10));
    const level = Math.max(1, Math.min(50, baseLevel));

    // Title based on level and achievements
    const titleIndex = Math.min(Math.floor(level / 5), CoachTitles.length - 1);
    const title = CoachTitles[titleIndex];

    // Attribute base scales with level
    const attrBase = 40 + level;

    const coach = {
        id: generateId('coach', `${firstName}_${lastName}`, new Date().getFullYear()),

        header: {
            role,
            firstName,
            lastName,
            title,
            level,
            age,
            hometown: randomElement(Cities),
            offensiveScheme: randomElement(OffensiveSchemes),
            defensiveScheme: randomElement(DefensiveSchemes),
            defensiveStyle: randomElement(DefensiveStyles)
        },

        attributes: {
            offense: {
                playDesign: generateAttribute(attrBase, 15, 30, 99),
                playCalling: generateAttribute(attrBase, 15, 30, 99),
                qbDevelopment: generateAttribute(attrBase, 18, 25, 99),
                rbDevelopment: generateAttribute(attrBase, 18, 25, 99),
                wrDevelopment: generateAttribute(attrBase, 18, 25, 99),
                olDevelopment: generateAttribute(attrBase, 18, 25, 99)
            },
            defense: {
                schemeDesign: generateAttribute(attrBase, 15, 30, 99),
                adjustments: generateAttribute(attrBase, 15, 30, 99),
                dlDevelopment: generateAttribute(attrBase, 18, 25, 99),
                lbDevelopment: generateAttribute(attrBase, 18, 25, 99),
                dbDevelopment: generateAttribute(attrBase, 18, 25, 99)
            },
            specialTeams: {
                kickingDevelopment: generateAttribute(attrBase - 10, 18, 20, 99),
                returnGame: generateAttribute(attrBase - 5, 18, 25, 99),
                coverage: generateAttribute(attrBase - 5, 18, 25, 99)
            },
            management: {
                recruiting: generateAttribute(attrBase, 15, 30, 99),
                programBuilding: generateAttribute(attrBase, 15, 30, 99),
                discipline: generateAttribute(attrBase, 12, 35, 99),
                motivation: generateAttribute(attrBase, 12, 35, 99),
                gameManagement: generateAttribute(attrBase, 15, 30, 99),
                mediaRelations: generateAttribute(attrBase - 5, 18, 25, 99)
            }
        },

        careerStats: {
            headCoaching: {
                overallRecord: { wins: 0, losses: 0, percentage: 0 },
                leagueRecord: { wins: 0, losses: 0, percentage: 0 },
                playoffRecord: { wins: 0, losses: 0, percentage: 0 },
                stateChampionshipRecord: { wins: 0, losses: 0, percentage: 0 },
                leagueChampionships: 0,
                stateChampionships: 0
            },
            legacyScore: 0
        },

        awards: {
            leagueCoachOfYear: [],
            stateCoachOfYear: [],
            nationalCoachOfYear: []
        },

        playersDeveloped: {
            playerOfTheYear: 0,
            defensivePlayerOfTheYear: 0,
            freshmanOfTheYear: 0,
            allAmericans: 0,
            allConference: 0,
            collegeSignees: 0,
            d1Signees: 0,
            nflDraftPicks: 0,
            firstRoundPicks: 0
        },

        careerHistory: [],
        coachingTree: [],

        trophyRoom: {
            stateChampionships: [],
            leagueChampionships: 0
        },

        xp: level * 5000, // Approximate XP based on level
        schoolId
    };

    // Generate some career history if experienced
    if (experience > 0) {
        generateCoachHistory(coach, experience);
    }

    return coach;
}

/**
 * Generate historical career data for a coach
 */
function generateCoachHistory(coach, years) {
    const currentYear = new Date().getFullYear();
    let totalWins = 0;
    let totalLosses = 0;
    let leagueWins = 0;
    let leagueLosses = 0;
    let playoffWins = 0;
    let playoffLosses = 0;
    let championships = 0;
    let leagueChampionships = 0;

    for (let i = years - 1; i >= 0; i--) {
        const year = currentYear - i - 1;
        const seasonAge = coach.header.age - i - 1;

        // Win expectation based on attributes
        const avgAttr = (coach.attributes.offense.playCalling +
                        coach.attributes.defense.adjustments +
                        coach.attributes.management.recruiting) / 3;

        const baseWins = Math.floor(avgAttr / 10);
        const wins = Math.max(0, Math.min(16, baseWins + randomInt(-3, 3)));
        const losses = Math.max(0, 10 - wins + randomInt(0, 6)); // Max 16 games

        const leagueW = Math.min(wins, 9);
        const leagueL = Math.max(0, Math.min(9 - leagueW, losses));

        // Playoff chance based on wins
        const madePlayoffs = wins >= 6 && Math.random() < (wins / 10);
        let playoffRound = null;
        let stateChamp = false;
        let leagueChamp = leagueW >= 7 && Math.random() < 0.5;

        if (madePlayoffs) {
            const rounds = ['P1', 'P2', 'QF', 'SF', 'SC'];
            const maxRound = Math.min(rounds.length - 1, Math.floor((wins - 6) / 2) + randomInt(0, 2));
            playoffRound = rounds[randomInt(0, maxRound)];

            const roundIndex = rounds.indexOf(playoffRound);
            playoffWins += roundIndex;
            if (playoffRound !== 'SC') playoffLosses++;

            if (playoffRound === 'SC' && Math.random() < 0.5) {
                stateChamp = true;
                championships++;
            }
        }

        if (leagueChamp) leagueChampionships++;

        totalWins += wins;
        totalLosses += losses;
        leagueWins += leagueW;
        leagueLosses += leagueL;

        coach.careerHistory.push({
            year,
            age: seasonAge,
            role: 'HC',
            team: { schoolId: 'generated', schoolName: 'Previous School', nationalRank: wins >= 10 ? randomInt(1, 25) : null },
            achievements: {
                stateChampion: stateChamp,
                leagueChampion: leagueChamp,
                playoffRound
            },
            record: {
                overall: { wins, losses },
                league: { wins: leagueW, losses: leagueL }
            },
            stats: {
                pointsPerGame: randomInt(20, 45),
                opposingPPG: randomInt(12, 30)
            },
            recruiting: { classRank: randomInt(1, 50), signees: randomInt(3, 15) },
            adExpectations: wins >= 8 ? 'Exceeded' : wins >= 5 ? 'Met' : 'Below',
            adOpinion: Math.min(100, 50 + wins * 5)
        });
    }

    // Update career stats
    coach.careerStats.headCoaching = {
        overallRecord: { wins: totalWins, losses: totalLosses, percentage: totalWins / (totalWins + totalLosses) || 0 },
        leagueRecord: { wins: leagueWins, losses: leagueLosses, percentage: leagueWins / (leagueWins + leagueLosses) || 0 },
        playoffRecord: { wins: playoffWins, losses: playoffLosses, percentage: playoffWins / (playoffWins + playoffLosses) || 0 },
        stateChampionshipRecord: { wins: championships, losses: Math.max(0, playoffLosses - (5 - championships)), percentage: 0 },
        leagueChampionships,
        stateChampionships: championships
    };

    // Calculate legacy score
    coach.careerStats.legacyScore =
        (totalWins * 10) +
        (leagueChampionships * 100) +
        (championships * 500) +
        (coach.awards.leagueCoachOfYear.length * 200);
}

// =============================================
// ROSTER GENERATOR
// =============================================

const RosterTemplate = {
    QB: 2,
    RB: 3,
    WR: 5,
    TE: 2,
    OL: 8,
    DL: 6,
    LB: 5,
    CB: 4,
    S: 3,
    K: 1,
    P: 1
};

/**
 * Generate a complete roster
 */
function generateRoster(options = {}) {
    const {
        schoolId = null,
        teamOverall = 75,
        year = new Date().getFullYear()
    } = options;

    const roster = [];
    const overallVariance = 15;

    for (const [position, count] of Object.entries(RosterTemplate)) {
        for (let i = 0; i < count; i++) {
            // Starters are generally higher rated
            const isStarter = i === 0 || (i === 1 && position !== 'K' && position !== 'P');
            const overallMin = isStarter ? teamOverall - 5 : teamOverall - 20;
            const overallMax = isStarter ? teamOverall + 10 : teamOverall;

            // Class distribution
            const classWeights = isStarter ?
                { Fr: 5, So: 15, Jr: 35, Sr: 45 } :
                { Fr: 30, So: 30, Jr: 25, Sr: 15 };
            const classYear = weightedRandom(
                Object.keys(classWeights),
                Object.values(classWeights)
            );

            const player = generatePlayer({
                position,
                classYear,
                overallMin,
                overallMax,
                schoolId,
                year
            });

            player.isStarter = isStarter;
            player.depthChartPosition = i + 1;

            roster.push(player);
        }
    }

    return roster;
}

/**
 * Generate coaching staff
 */
function generateCoachingStaff(options = {}) {
    const {
        schoolId = null,
        prestige = 70
    } = options;

    // Higher prestige = better coaches
    const ageBonus = Math.floor((prestige - 50) / 10);

    return {
        headCoach: generateCoach({
            role: 'HC',
            ageMin: 35 + ageBonus,
            ageMax: 60,
            schoolId
        }),
        offensiveCoordinator: generateCoach({
            role: 'OC',
            ageMin: 30,
            ageMax: 55,
            schoolId
        }),
        defensiveCoordinator: generateCoach({
            role: 'DC',
            ageMin: 30,
            ageMax: 55,
            schoolId
        })
    };
}

// =============================================
// EXPORTS
// =============================================

window.generatePlayer = generatePlayer;
window.generateCoach = generateCoach;
window.generateRoster = generateRoster;
window.generateCoachingStaff = generateCoachingStaff;
window.calculateStarRating = calculateStarRating;
window.formatHeight = formatHeight;
window.Positions = Positions;
window.PositionArchetypes = PositionArchetypes;
window.PositionKeyAttributes = PositionKeyAttributes;

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        generatePlayer,
        generateCoach,
        generateRoster,
        generateCoachingStaff,
        calculateStarRating,
        formatHeight
    };
}
