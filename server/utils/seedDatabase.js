/**
 * Database Seeding Script v2.0
 * Run with: npm run seed
 *
 * ROSTER STRUCTURE:
 * - Varsity: 55-60 players (starters + depth)
 * - JV: 40 players
 * - Freshman: 40 players
 * Total: ~140 players per school
 *
 * POSITION DISTRIBUTION (Real Football):
 * OFFENSE:
 * - QB: 1 starter
 * - RB: 1-2 starters
 * - WR: 2-4 starters
 * - OL: 5 starters (LT, LG, C, RG, RT)
 *
 * DEFENSE:
 * - DL: 4 starters (DE, DT, DT, DE)
 * - LB: 3 starters
 * - DB: 4 starters (2 CB, 2 S)
 *
 * ETHNICITY-FACE MATCHING:
 * Face images are organized into ranges:
 * - 1-43000: African American
 * - 43001-76000: White
 * - 76001-90000: Hispanic
 * - 90001-96303: Asian/Other
 */

const fs = require('fs');
const path = require('path');
const { initDatabase, initializeSchema, run, query, queryOne, saveDatabase } = require('../database');

// ============================================
// CONFIGURATION
// ============================================
const STARTING_SEASON = 2024;

// Roster sizes per level
const ROSTER_CONFIG = {
  varsity: { min: 55, max: 60 },
  jv: { size: 40 },
  freshman: { size: 40 }
};

// Face image pools with ethnicity ranges
const FACE_CONFIG = {
  players: {
    count: 96303,
    path: 'assets/faces/players',
    ethnicityRanges: {
      african_american: { start: 1, end: 43000 },      // ~45%
      white: { start: 43001, end: 76000 },             // ~34%
      hispanic: { start: 76001, end: 90000 },          // ~15%
      asian: { start: 90001, end: 96303 }              // ~6%
    }
  },
  coaches: { count: 2000, path: 'assets/faces/coaches', prefix: 's' },
  admin: { count: 177, path: 'assets/faces/admin' }
};

// Track used face IDs by ethnicity
let usedPlayerFaces = {
  african_american: new Set(),
  white: new Set(),
  hispanic: new Set(),
  asian: new Set()
};
let usedCoachFaces = new Set();

/**
 * Get a random face matching the player's ethnicity
 */
function getRandomPlayerFace(ethnicity) {
  const ranges = FACE_CONFIG.players.ethnicityRanges;
  const range = ranges[ethnicity] || ranges.white;
  const usedSet = usedPlayerFaces[ethnicity] || usedPlayerFaces.white;

  const rangeSize = range.end - range.start + 1;

  // Reset if we've used all faces in this range
  if (usedSet.size >= rangeSize) {
    usedSet.clear();
  }

  let faceId;
  let attempts = 0;
  do {
    faceId = Math.floor(Math.random() * rangeSize) + range.start;
    attempts++;
  } while (usedSet.has(faceId) && attempts < 1000);

  usedSet.add(faceId);
  return `${FACE_CONFIG.players.path}/${faceId}.png`;
}

function getRandomCoachFace() {
  if (usedCoachFaces.size >= FACE_CONFIG.coaches.count) {
    usedCoachFaces.clear();
  }

  let faceId;
  do {
    faceId = Math.floor(Math.random() * FACE_CONFIG.coaches.count) + 1;
  } while (usedCoachFaces.has(faceId));

  usedCoachFaces.add(faceId);
  return `${FACE_CONFIG.coaches.path}/${FACE_CONFIG.coaches.prefix}${faceId}.png`;
}

// Fresno State default offer college
const FRESNO_STATE = {
  id: 'FRES',
  name: 'Fresno State',
  full_name: 'Fresno State Bulldogs',
  abbreviation: 'FRES',
  city: 'Fresno',
  state: 'CA',
  conference: 'Pac-12',
  division: 'FBS',
  prestige: 6,
  primary_color: '#CC0033',
  secondary_color: '#002E5D'
};

// ============================================
// REALISTIC POSITION DISTRIBUTION
// ============================================

// Varsity roster (55-60 players)
const VARSITY_POSITIONS = {
  // OFFENSE (26-28 players)
  'QB': 3,    // 1 starter + 2 backups
  'RB': 4,    // 2 starters + 2 backups
  'WR': 6,    // 4 starters + 2 backups
  'TE': 3,    // 1-2 starters + depth
  'OL': 10,   // 5 starters + 5 backups (OT, OG, C)

  // DEFENSE (24-26 players)
  'DL': 8,    // 4 starters + 4 backups (DE, DT)
  'LB': 6,    // 3 starters + 3 backups
  'DB': 8,    // 4 starters + 4 backups (CB, S)

  // SPECIAL TEAMS (4-6 players)
  'K': 1,
  'P': 1,
  'LS': 1,
  'ATH': 2    // Athletes who can play multiple positions
};

// JV/Freshman roster (40 players each)
const JV_FRESHMAN_POSITIONS = {
  'QB': 2,
  'RB': 4,
  'WR': 6,
  'TE': 2,
  'OL': 8,
  'DL': 6,
  'LB': 4,
  'DB': 6,
  'K': 1,
  'P': 1
};

// Detailed position breakdown for display
const POSITION_DETAILS = {
  'OL': ['LT', 'LG', 'C', 'RG', 'RT'],
  'DL': ['DE', 'DT'],
  'DB': ['CB', 'S', 'FS', 'SS'],
  'LB': ['MLB', 'OLB', 'ILB']
};

// ============================================
// LOAD NAME AND HOMETOWN DATA
// ============================================
let NAMES_DB = null;
let HOMETOWNS_DB = { ALL: [] };

function loadNameDatabase() {
  const namesPath = path.join(__dirname, '../../data/generator/names.json');
  if (fs.existsSync(namesPath)) {
    NAMES_DB = JSON.parse(fs.readFileSync(namesPath, 'utf8'));
    console.log('  Loaded names database:');
    let totalFirst = 0, totalLast = 0;
    for (const [ethnicity, data] of Object.entries(NAMES_DB)) {
      console.log(`    ${ethnicity}: ${data.first_names?.length || 0} first, ${data.last_names?.length || 0} last`);
      totalFirst += data.first_names?.length || 0;
      totalLast += data.last_names?.length || 0;
    }
    console.log(`    Total: ${totalFirst} first names, ${totalLast} last names`);
  } else {
    console.log('  Warning: names.json not found, using fallback names');
  }
}

function loadHometownDatabase() {
  const zipPath = path.join(__dirname, '../../data/generator/us_zip_codes.csv');
  if (fs.existsSync(zipPath)) {
    const content = fs.readFileSync(zipPath, 'utf8');
    const lines = content.split('\n').slice(1);
    const stateCounts = {};

    lines.forEach(line => {
      const parts = line.split(',');
      if (parts.length >= 5) {
        const [zip, city, state, lat, lng] = parts;
        if (!state || !city) return;

        const hometown = { city, state, zip, lat: parseFloat(lat), lng: parseFloat(lng) };
        HOMETOWNS_DB.ALL.push(hometown);

        if (!HOMETOWNS_DB[state]) {
          HOMETOWNS_DB[state] = [];
        }
        HOMETOWNS_DB[state].push(hometown);
        stateCounts[state] = (stateCounts[state] || 0) + 1;
      }
    });

    const sortedStates = Object.entries(stateCounts).sort((a, b) => b[1] - a[1]);
    console.log('  Loaded hometown database:');
    console.log(`    Total: ${HOMETOWNS_DB.ALL.length} cities across ${Object.keys(stateCounts).length} states`);
    console.log(`    Top states: ${sortedStates.slice(0, 5).map(([s, c]) => `${s}(${c})`).join(', ')}`);
  } else {
    console.log('  Warning: us_zip_codes.csv not found, hometowns will be empty');
  }
}

// Ethnicity distribution for realistic player generation
const ETHNICITY_WEIGHTS = [
  { ethnicity: 'african_american', weight: 0.45 },
  { ethnicity: 'white', weight: 0.35 },
  { ethnicity: 'hispanic', weight: 0.15 },
  { ethnicity: 'asian', weight: 0.05 }
];

function getRandomEthnicity() {
  const rand = Math.random();
  let cumulative = 0;
  for (const { ethnicity, weight } of ETHNICITY_WEIGHTS) {
    cumulative += weight;
    if (rand < cumulative) return ethnicity;
  }
  return 'white';
}

function getRandomName(ethnicity = null) {
  if (!NAMES_DB) {
    const fallbackFirst = ['Marcus', 'Jaylen', 'Tyler', 'Michael', 'Brandon', 'Jordan', 'Isaiah', 'Caleb'];
    const fallbackLast = ['Johnson', 'Williams', 'Smith', 'Brown', 'Davis', 'Miller', 'Wilson'];
    return {
      firstName: fallbackFirst[Math.floor(Math.random() * fallbackFirst.length)],
      lastName: fallbackLast[Math.floor(Math.random() * fallbackLast.length)],
      ethnicity: ethnicity || getRandomEthnicity()
    };
  }

  const eth = ethnicity || getRandomEthnicity();
  const nameData = NAMES_DB[eth] || NAMES_DB['white'];

  return {
    firstName: nameData.first_names[Math.floor(Math.random() * nameData.first_names.length)],
    lastName: nameData.last_names[Math.floor(Math.random() * nameData.last_names.length)],
    ethnicity: eth
  };
}

function getRandomHometown(schoolState) {
  const useLocalState = Math.random() < 0.7;
  let pool;

  if (useLocalState && HOMETOWNS_DB[schoolState]?.length > 0) {
    pool = HOMETOWNS_DB[schoolState];
  } else if (HOMETOWNS_DB.ALL.length > 0) {
    pool = HOMETOWNS_DB.ALL;
  } else {
    return { city: 'Unknown', state: schoolState, zip: '00000', lat: 0, lng: 0 };
  }

  return pool[Math.floor(Math.random() * pool.length)];
}

// ============================================
// HELPER FUNCTIONS
// ============================================

function randomChoice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Generate overall rating based on prestige, class, and level
 */
function generateOverall(prestige, playerClass, level) {
  // Base ratings by level
  const levelBase = {
    'varsity': 65,
    'jv': 50,
    'freshman': 42
  };

  // Class adjustments
  const classBonus = {
    'Freshman': -5,
    'Sophomore': 0,
    'Junior': 5,
    'Senior': 10
  };

  // Prestige impact (1-10 scale)
  const prestigeBonus = (prestige - 5) * 2;

  const base = (levelBase[level] || 55) + (classBonus[playerClass] || 0) + prestigeBonus;
  const variance = randomInt(-8, 10);

  return Math.min(99, Math.max(35, base + variance));
}

function calculateStarRating(overall) {
  if (overall >= 90) return 5;
  if (overall >= 80) return 4;
  if (overall >= 70) return 3;
  if (overall >= 60) return 2;
  if (overall >= 50) return 1;
  return 0;
}

function getPositionGroup(position) {
  if (['QB', 'RB', 'FB', 'WR', 'TE', 'OL', 'LT', 'LG', 'C', 'RG', 'RT'].includes(position)) return 'offense';
  if (['DL', 'DE', 'DT', 'LB', 'MLB', 'OLB', 'ILB', 'DB', 'CB', 'S', 'FS', 'SS'].includes(position)) return 'defense';
  if (['K', 'P', 'LS'].includes(position)) return 'special_teams';
  return 'offense';
}

function getGradeFromClass(playerClass) {
  const grades = { 'Freshman': 9, 'Sophomore': 10, 'Junior': 11, 'Senior': 12 };
  return grades[playerClass] || 9;
}

/**
 * Get physical attributes based on position
 */
function getPhysicalAttributes(position) {
  const positionPhysicals = {
    // Linemen - Tall and heavy
    'OL': { heightMin: 74, heightMax: 79, weightMin: 260, weightMax: 320 },
    'LT': { heightMin: 75, heightMax: 79, weightMin: 280, weightMax: 320 },
    'LG': { heightMin: 74, heightMax: 77, weightMin: 290, weightMax: 330 },
    'C': { heightMin: 73, heightMax: 76, weightMin: 280, weightMax: 310 },
    'RG': { heightMin: 74, heightMax: 77, weightMin: 290, weightMax: 330 },
    'RT': { heightMin: 75, heightMax: 79, weightMin: 280, weightMax: 320 },
    'DL': { heightMin: 73, heightMax: 78, weightMin: 250, weightMax: 300 },
    'DE': { heightMin: 74, heightMax: 78, weightMin: 245, weightMax: 280 },
    'DT': { heightMin: 73, heightMax: 76, weightMin: 280, weightMax: 330 },

    // Skill positions
    'QB': { heightMin: 71, heightMax: 77, weightMin: 190, weightMax: 230 },
    'RB': { heightMin: 68, heightMax: 73, weightMin: 185, weightMax: 225 },
    'WR': { heightMin: 69, heightMax: 76, weightMin: 170, weightMax: 210 },
    'TE': { heightMin: 74, heightMax: 78, weightMin: 230, weightMax: 265 },

    // Defense
    'LB': { heightMin: 71, heightMax: 75, weightMin: 215, weightMax: 250 },
    'MLB': { heightMin: 71, heightMax: 75, weightMin: 220, weightMax: 250 },
    'OLB': { heightMin: 72, heightMax: 76, weightMin: 210, weightMax: 245 },
    'CB': { heightMin: 69, heightMax: 74, weightMin: 175, weightMax: 200 },
    'S': { heightMin: 70, heightMax: 74, weightMin: 185, weightMax: 215 },
    'DB': { heightMin: 69, heightMax: 74, weightMin: 175, weightMax: 210 },

    // Special Teams
    'K': { heightMin: 69, heightMax: 74, weightMin: 170, weightMax: 200 },
    'P': { heightMin: 70, heightMax: 75, weightMin: 180, weightMax: 210 },
    'LS': { heightMin: 72, heightMax: 76, weightMin: 220, weightMax: 250 },

    // Athletes
    'ATH': { heightMin: 70, heightMax: 76, weightMin: 180, weightMax: 220 }
  };

  const attrs = positionPhysicals[position] || positionPhysicals['ATH'];
  return {
    height: randomInt(attrs.heightMin, attrs.heightMax),
    weight: randomInt(attrs.weightMin, attrs.weightMax)
  };
}

/**
 * Generate position-specific attributes
 */
function generatePositionAttributes(position, overall) {
  const baseVariance = () => randomInt(-5, 8);
  const base = overall;

  const attrs = {
    speed: base + baseVariance(),
    strength: base + baseVariance(),
    agility: base + baseVariance(),
    awareness: base + baseVariance() - 5,
    stamina: randomInt(70, 95)
  };

  // Position-specific boosts
  switch (position) {
    case 'QB':
      attrs.throwing_power = base + randomInt(0, 10);
      attrs.throwing_accuracy = base + randomInt(0, 10);
      break;
    case 'WR':
    case 'TE':
      attrs.catching = base + randomInt(0, 10);
      attrs.route_running = base + randomInt(0, 10);
      attrs.speed += 5;
      break;
    case 'RB':
      attrs.speed += 3;
      attrs.agility += 5;
      break;
    case 'OL':
    case 'LT':
    case 'LG':
    case 'C':
    case 'RG':
    case 'RT':
      attrs.blocking = base + randomInt(0, 10);
      attrs.strength += 10;
      attrs.speed -= 10;
      break;
    case 'DL':
    case 'DE':
    case 'DT':
      attrs.tackling = base + randomInt(0, 10);
      attrs.strength += 8;
      break;
    case 'LB':
    case 'MLB':
    case 'OLB':
    case 'ILB':
      attrs.tackling = base + randomInt(0, 10);
      attrs.awareness += 5;
      break;
    case 'CB':
    case 'S':
    case 'FS':
    case 'SS':
    case 'DB':
      attrs.coverage = base + randomInt(0, 10);
      attrs.speed += 5;
      break;
    case 'K':
    case 'P':
      attrs.kick_power = base + randomInt(5, 15);
      attrs.kick_accuracy = base + randomInt(0, 15);
      break;
  }

  // Clamp all values
  for (const key of Object.keys(attrs)) {
    attrs[key] = Math.min(99, Math.max(25, attrs[key]));
  }

  return attrs;
}

// ============================================
// SEED FUNCTIONS
// ============================================

function seedColleges() {
  console.log('Seeding colleges...');

  run(`
    INSERT OR REPLACE INTO colleges (id, name, full_name, abbreviation, city, state, conference, division, prestige, primary_color, secondary_color)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [
    FRESNO_STATE.id, FRESNO_STATE.name, FRESNO_STATE.full_name, FRESNO_STATE.abbreviation,
    FRESNO_STATE.city, FRESNO_STATE.state, FRESNO_STATE.conference, FRESNO_STATE.division,
    FRESNO_STATE.prestige, FRESNO_STATE.primary_color, FRESNO_STATE.secondary_color
  ]);

  const collegeDataPath = path.join(__dirname, '../../data/colleges/colleges_200.json');
  if (fs.existsSync(collegeDataPath)) {
    try {
      const collegeData = JSON.parse(fs.readFileSync(collegeDataPath, 'utf8'));
      let colleges = [];

      if (collegeData.conferences) {
        collegeData.conferences.forEach(conf => {
          if (conf.divisions) {
            conf.divisions.forEach(div => {
              if (div.teams) {
                div.teams.forEach(team => {
                  colleges.push({ ...team, conference: conf.name });
                });
              }
            });
          } else if (conf.teams) {
            conf.teams.forEach(team => {
              colleges.push({ ...team, conference: conf.name });
            });
          }
        });
      } else if (Array.isArray(collegeData)) {
        colleges = collegeData;
      }

      colleges.forEach(college => {
        try {
          run(`
            INSERT OR REPLACE INTO colleges (id, name, abbreviation, city, state, conference, prestige, primary_color, secondary_color)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
          `, [
            college.abbreviation || college.id,
            college.name,
            college.abbreviation,
            college.city || '',
            college.state || '',
            college.conference || '',
            college.attributes?.prestige || college.prestige || 5,
            college.primaryColor || college.primary_color || '#000000',
            college.secondaryColor || college.secondary_color || '#FFFFFF'
          ]);
        } catch (e) {}
      });
      console.log(`  Loaded ${colleges.length} colleges from file`);
    } catch (e) {
      console.log(`  Warning: Could not parse college data: ${e.message}`);
    }
  }

  const count = queryOne('SELECT COUNT(*) as count FROM colleges');
  console.log(`  Total colleges in database: ${count?.count || 0}\n`);
}

function seedSchools() {
  console.log('Seeding high schools...');

  const dataDir = path.join(__dirname, '../../data/schools');
  const stateConfigs = [
    { folder: 'texas', code: 'TX' },
    { folder: 'california', code: 'CA' },
    { folder: 'florida', code: 'FL' }
  ];
  let schoolsLoaded = 0;

  stateConfigs.forEach(({ folder: stateName, code: stateCode }) => {
    const stateFile = path.join(dataDir, stateName, `${stateName}_schools.json`);
    if (fs.existsSync(stateFile)) {
      try {
        const data = JSON.parse(fs.readFileSync(stateFile, 'utf8'));
        let schools = [];

        if (data.conferences) {
          data.conferences.forEach(conf => {
            if (conf.divisions) {
              conf.divisions.forEach(div => {
                if (div.teams) {
                  div.teams.forEach(team => {
                    schools.push({
                      ...team,
                      classification: conf.name,
                      region: div.name
                    });
                  });
                }
              });
            } else if (conf.teams) {
              conf.teams.forEach(team => {
                schools.push({ ...team, classification: conf.name });
              });
            }
          });
        } else if (Array.isArray(data)) {
          schools = data;
        }

        let stateLoaded = 0;
        schools.forEach(school => {
          try {
            const abbrev = school.abbreviation || school.name?.substring(0, 4).toUpperCase();
            const id = `${stateCode}_${abbrev}`;
            run(`
              INSERT OR IGNORE INTO schools (id, name, mascot, city, state, classification, prestige, primary_color, secondary_color)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            `, [
              id,
              school.name,
              school.mascot || '',
              school.city || '',
              stateCode,
              school.classification || '6A',
              school.prestige || school.attributes?.prestige || 5,
              school.primaryColor || '#000000',
              school.secondaryColor || '#FFFFFF'
            ]);
            stateLoaded++;
          } catch (e) {}
        });
        schoolsLoaded += stateLoaded;
        console.log(`  Loaded ${stateLoaded} schools from ${stateName}_schools.json`);
      } catch (e) {}
    }
  });

  saveDatabase();

  const finalCount = queryOne('SELECT COUNT(*) as count FROM schools');
  console.log(`  Total schools in database: ${finalCount?.count || 0}\n`);
}

/**
 * Generate players with proper roster structure
 */
function seedPlayers() {
  console.log('Generating players with proper roster structure...');
  console.log('  Varsity: 55-60 players per school');
  console.log('  JV: 40 players per school');
  console.log('  Freshman: 40 players per school\n');

  const schools = query('SELECT id, name, prestige, state FROM schools');
  console.log(`  Found ${schools.length} schools`);

  if (schools.length === 0) {
    console.log('  No schools found! Run seedSchools first.');
    return;
  }

  let totalPlayers = 0;
  let totalVarsity = 0;
  let totalJV = 0;
  let totalFreshman = 0;

  schools.forEach((school, schoolIndex) => {
    // VARSITY ROSTER (55-60 players)
    const varsitySize = randomInt(ROSTER_CONFIG.varsity.min, ROSTER_CONFIG.varsity.max);
    const varsityPlayers = generateRosterForLevel(school, 'varsity', varsitySize, VARSITY_POSITIONS);
    totalVarsity += varsityPlayers;
    totalPlayers += varsityPlayers;

    // JV ROSTER (40 players)
    const jvPlayers = generateRosterForLevel(school, 'jv', ROSTER_CONFIG.jv.size, JV_FRESHMAN_POSITIONS);
    totalJV += jvPlayers;
    totalPlayers += jvPlayers;

    // FRESHMAN ROSTER (40 players)
    const freshmanPlayers = generateRosterForLevel(school, 'freshman', ROSTER_CONFIG.freshman.size, JV_FRESHMAN_POSITIONS);
    totalFreshman += freshmanPlayers;
    totalPlayers += freshmanPlayers;

    // Progress indicator
    if ((schoolIndex + 1) % 20 === 0) {
      console.log(`  Generated players for ${schoolIndex + 1}/${schools.length} schools...`);
      saveDatabase();
    }
  });

  saveDatabase();

  const playerCount = queryOne('SELECT COUNT(*) as count FROM players');
  const recruitingCount = queryOne('SELECT COUNT(*) as count FROM player_recruiting');
  const offersCount = queryOne('SELECT COUNT(*) as count FROM college_offers');

  console.log(`\n  === ROSTER SUMMARY ===`);
  console.log(`  Varsity players: ${totalVarsity} (avg ${Math.round(totalVarsity / schools.length)} per school)`);
  console.log(`  JV players: ${totalJV} (avg ${Math.round(totalJV / schools.length)} per school)`);
  console.log(`  Freshman players: ${totalFreshman} (avg ${Math.round(totalFreshman / schools.length)} per school)`);
  console.log(`  Total players: ${playerCount?.count || 0}`);
  console.log(`  Players with recruiting data: ${recruitingCount?.count || 0}`);
  console.log(`  College offers created: ${offersCount?.count || 0}`);
}

/**
 * Generate roster for a specific level (varsity, jv, freshman)
 */
function generateRosterForLevel(school, level, targetSize, positionConfig) {
  let playerIndex = 0;
  const positions = Object.entries(positionConfig);

  // Determine class distribution based on level
  let classDistribution;
  if (level === 'varsity') {
    // Varsity: Mix of all grades, more upperclassmen
    classDistribution = ['Senior', 'Senior', 'Junior', 'Junior', 'Junior', 'Sophomore', 'Sophomore', 'Freshman'];
  } else if (level === 'jv') {
    // JV: Mostly sophomores and juniors
    classDistribution = ['Junior', 'Sophomore', 'Sophomore', 'Sophomore', 'Freshman', 'Freshman'];
  } else {
    // Freshman: All freshmen
    classDistribution = ['Freshman', 'Freshman', 'Freshman', 'Freshman'];
  }

  // Scale position counts to target size
  const totalPositionSlots = positions.reduce((sum, [_, count]) => sum + count, 0);
  const scale = targetSize / totalPositionSlots;

  positions.forEach(([position, baseCount]) => {
    const count = Math.ceil(baseCount * scale);

    for (let i = 0; i < count && playerIndex < targetSize; i++) {
      const playerClass = randomChoice(classDistribution);
      const overall = generateOverall(school.prestige, playerClass, level);
      const starRating = calculateStarRating(overall);

      // Get name with ethnicity for face matching
      const { firstName, lastName, ethnicity } = getRandomName();

      // Get face that matches ethnicity
      const faceImage = getRandomPlayerFace(ethnicity);

      // Get physical attributes based on position
      const physical = getPhysicalAttributes(position);

      // Get position-specific attributes
      const positionAttrs = generatePositionAttributes(position, overall);

      const playerId = `${school.id}_${level}_${String(playerIndex).padStart(3, '0')}`;
      const jerseyNumber = getJerseyNumberForPosition(position, playerIndex);

      const hometown = getRandomHometown(school.state);

      // Determine if starter (only for varsity)
      const isStarter = level === 'varsity' && playerIndex < 22 ? 1 : 0;

      try {
        run(`
          INSERT INTO players (
            id, school_id, first_name, last_name, position, position_group,
            jersey_number, class, grade, level, height_inches, weight,
            hometown_city, hometown_state, face_image, ethnicity, overall,
            potential, development_trait, speed, strength, agility, awareness,
            stamina, throwing_power, throwing_accuracy, catching, route_running,
            blocking, tackling, coverage, kick_power, kick_accuracy,
            is_starter, is_captain, season_year
          )
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
          playerId, school.id, firstName, lastName, position,
          getPositionGroup(position), jerseyNumber, playerClass,
          getGradeFromClass(playerClass), level, physical.height, physical.weight,
          hometown.city, hometown.state, faceImage, ethnicity, overall,
          randomChoice(['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C']),
          randomChoice(['Elite', 'Star', 'Normal', 'Late']),
          positionAttrs.speed, positionAttrs.strength, positionAttrs.agility,
          positionAttrs.awareness, positionAttrs.stamina,
          positionAttrs.throwing_power || null, positionAttrs.throwing_accuracy || null,
          positionAttrs.catching || null, positionAttrs.route_running || null,
          positionAttrs.blocking || null, positionAttrs.tackling || null,
          positionAttrs.coverage || null, positionAttrs.kick_power || null,
          positionAttrs.kick_accuracy || null,
          isStarter, playerIndex < 4 && level === 'varsity' ? 1 : 0, // First 4 varsity are captains
          STARTING_SEASON
        ]);

        // Add recruiting data for juniors and seniors with 60+ overall on varsity
        if ((playerClass === 'Junior' || playerClass === 'Senior') && overall >= 60 && level === 'varsity') {
          run(`
            INSERT INTO player_recruiting (player_id, star_rating, commitment_status, total_offers)
            VALUES (?, ?, 'uncommitted', 1)
          `, [playerId, starRating]);

          run(`
            INSERT INTO college_offers (player_id, college_id, college_name, college_abbreviation, conference, prestige, offer_date, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, 'active')
          `, [
            playerId, FRESNO_STATE.id, FRESNO_STATE.name, FRESNO_STATE.abbreviation,
            FRESNO_STATE.conference, FRESNO_STATE.prestige,
            `${STARTING_SEASON}-06-01`
          ]);
        }

        playerIndex++;
      } catch (e) {
        // Skip errors
      }
    }
  });

  return playerIndex;
}

/**
 * Get appropriate jersey number for position (following typical conventions)
 */
function getJerseyNumberForPosition(position, index) {
  const positionRanges = {
    'QB': [1, 19],
    'RB': [20, 49],
    'WR': [1, 19, 80, 89],  // 1-19 or 80-89
    'TE': [80, 89],
    'OL': [50, 79],
    'LT': [70, 79],
    'LG': [60, 69],
    'C': [50, 59],
    'RG': [60, 69],
    'RT': [70, 79],
    'DL': [50, 79, 90, 99],
    'DE': [90, 99],
    'DT': [90, 99],
    'LB': [40, 59],
    'MLB': [50, 59],
    'OLB': [40, 49],
    'DB': [1, 49],
    'CB': [20, 39],
    'S': [20, 49],
    'K': [1, 19],
    'P': [1, 19],
    'LS': [40, 59],
    'ATH': [1, 99]
  };

  const ranges = positionRanges[position] || [1, 99];

  // Handle positions with two ranges (like WR: 1-19 or 80-89)
  if (ranges.length === 4) {
    const useFirst = index % 2 === 0;
    const min = useFirst ? ranges[0] : ranges[2];
    const max = useFirst ? ranges[1] : ranges[3];
    return randomInt(min, max);
  }

  return randomInt(ranges[0], ranges[1]);
}

function seedSeasonRecords() {
  console.log('\nInitializing season records...');

  const schools = query('SELECT id FROM schools');

  schools.forEach(school => {
    try {
      run(`
        INSERT OR IGNORE INTO school_season_records (school_id, season_year, wins, losses, ties, points_for, points_against)
        VALUES (?, ?, 0, 0, 0, 0, 0)
      `, [school.id, STARTING_SEASON]);
    } catch (e) {}
  });

  const count = queryOne('SELECT COUNT(*) as count FROM school_season_records');
  console.log(`  Season records initialized: ${count?.count || 0}\n`);
}

/**
 * Seed coaches for all schools
 */
function seedCoaches() {
  console.log('Seeding coaches for all schools...');

  const schools = query('SELECT id, name, prestige, state FROM schools');
  let coachesCreated = 0;

  schools.forEach(school => {
    // Head Coach
    const hcEthnicity = getRandomEthnicity();
    const { firstName: hcFirst, lastName: hcLast } = getRandomName(hcEthnicity);
    const hcFace = getRandomCoachFace();

    run(`
      INSERT OR IGNORE INTO coaches (id, school_id, first_name, last_name, role, age, experience_years, face_image, offense_rating, defense_rating, recruiting_rating)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      `${school.id}_HC`, school.id, hcFirst, hcLast, 'Head Coach',
      randomInt(35, 65), randomInt(5, 30), hcFace,
      school.prestige + randomInt(-2, 3),
      school.prestige + randomInt(-2, 3),
      school.prestige + randomInt(-2, 3)
    ]);
    coachesCreated++;

    // Offensive Coordinator
    const ocEthnicity = getRandomEthnicity();
    const { firstName: ocFirst, lastName: ocLast } = getRandomName(ocEthnicity);
    const ocFace = getRandomCoachFace();

    run(`
      INSERT OR IGNORE INTO coaches (id, school_id, first_name, last_name, role, age, experience_years, face_image, offense_rating)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      `${school.id}_OC`, school.id, ocFirst, ocLast, 'Offensive Coordinator',
      randomInt(30, 55), randomInt(3, 20), ocFace,
      school.prestige + randomInt(0, 4)
    ]);
    coachesCreated++;

    // Defensive Coordinator
    const dcEthnicity = getRandomEthnicity();
    const { firstName: dcFirst, lastName: dcLast } = getRandomName(dcEthnicity);
    const dcFace = getRandomCoachFace();

    run(`
      INSERT OR IGNORE INTO coaches (id, school_id, first_name, last_name, role, age, experience_years, face_image, defense_rating)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      `${school.id}_DC`, school.id, dcFirst, dcLast, 'Defensive Coordinator',
      randomInt(30, 55), randomInt(3, 20), dcFace,
      school.prestige + randomInt(0, 4)
    ]);
    coachesCreated++;
  });

  saveDatabase();
  console.log(`  Created ${coachesCreated} coaches for ${schools.length} schools\n`);
}

// ============================================
// MAIN EXECUTION
// ============================================

async function seed() {
  console.log('='.repeat(50));
  console.log('Football Sim Database Seeding v2.0');
  console.log('='.repeat(50));
  console.log(`Starting season: ${STARTING_SEASON}\n`);

  try {
    await initDatabase();

    // Drop and recreate tables for fresh seed with new schema
    console.log('Dropping existing tables...');
    run('DROP TABLE IF EXISTS player_game_stats');
    run('DROP TABLE IF EXISTS game_stats');
    run('DROP TABLE IF EXISTS play_by_play');
    run('DROP TABLE IF EXISTS games');
    run('DROP TABLE IF EXISTS schedules');
    run('DROP TABLE IF EXISTS school_season_records');
    run('DROP TABLE IF EXISTS college_offers');
    run('DROP TABLE IF EXISTS player_recruiting');
    run('DROP TABLE IF EXISTS players');
    run('DROP TABLE IF EXISTS coaches');
    run('DROP TABLE IF EXISTS schools');
    run('DROP TABLE IF EXISTS colleges');
    saveDatabase();
    console.log('  Done\n');

    console.log('Creating tables with new schema...');
    initializeSchema();

    // Load name and hometown data first
    console.log('Loading generator data...');
    loadNameDatabase();
    loadHometownDatabase();
    console.log('');

    seedColleges();
    seedSchools();
    seedPlayers();
    seedCoaches();
    seedSeasonRecords();

    saveDatabase();

    console.log('='.repeat(50));
    console.log('Database seeding complete!');
    console.log('='.repeat(50));
    console.log('\nNext step: npm start');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seed();
