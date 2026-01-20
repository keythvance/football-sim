/**
 * Economy API Routes (v2.1)
 * Handles state economies, school budgets, and economic events
 */

const express = require('express');
const router = express.Router();
const { query, queryOne, run, saveDatabase } = require('../database');

// ============================================
// STATE ECONOMIC PROFILES
// ============================================
const STATE_PROFILES = {
  CA: {
    name: 'California',
    drivers: ['Tech', 'entertainment', 'real estate'],
    boomEvents: ['Tech IPO wave hits Valley', 'Film production boom in LA', 'Real estate prices soar'],
    bustEvents: ['Tech layoffs spread', 'Wildfire devastates communities', 'Housing market crashes']
  },
  GA: {
    name: 'Georgia',
    drivers: ['Logistics', 'agriculture', 'film'],
    boomEvents: ['Film production relocates to Atlanta', 'Port expansion creates jobs', 'Agriculture exports boom'],
    bustEvents: ['Drought hits farmers hard', 'Major company relocates HQ', 'Port delays hurt economy']
  },
  TX: {
    name: 'Texas',
    drivers: ['Oil/gas', 'tech', 'ranching'],
    boomEvents: ['Oil prices surge', 'Tech companies migrate from CA', 'Cattle prices at record high'],
    bustEvents: ['Oil price crash hurts region', 'Hurricane devastates coast', 'Drought affects ranchers']
  },
  FL: {
    name: 'Florida',
    drivers: ['Tourism', 'retirees', 'real estate'],
    boomEvents: ['Tourist season breaks records', 'Housing boom continues', 'Retirement migration surges'],
    bustEvents: ['Hurricane season devastates coast', 'Housing market collapses', 'Tourism drops sharply']
  },
  MD: {
    name: 'Maryland',
    drivers: ['Government', 'defense', 'healthcare'],
    boomEvents: ['Federal budget increase', 'Defense contracts awarded', 'Medical research funding grows'],
    bustEvents: ['Base closure announced', 'Budget cuts hit contractors', 'Government shutdown effects']
  },
  AL: {
    name: 'Alabama',
    drivers: ['Auto manufacturing', 'aerospace'],
    boomEvents: ['Auto plant expansion announced', 'NASA contract awarded', 'New factory opens'],
    bustEvents: ['Plant layoffs announced', 'Steel tariffs hurt industry', 'Factory closes']
  },
  LA: {
    name: 'Louisiana',
    drivers: ['Oil/gas', 'shipping', 'tourism'],
    boomEvents: ['Port expansion brings jobs', 'Mardi Gras tourism surges', 'Oil prices recover'],
    bustEvents: ['Hurricane devastates region', 'Oil spill affects coast', 'Flooding damages infrastructure']
  },
  TN: {
    name: 'Tennessee',
    drivers: ['Auto manufacturing', 'music'],
    boomEvents: ['Auto plant expansion', 'Nashville tourism booms', 'Music industry grows'],
    bustEvents: ['Plant closure announced', 'Flooding damages region', 'Manufacturing slowdown']
  },
  OK: {
    name: 'Oklahoma',
    drivers: ['Oil/gas', 'agriculture'],
    boomEvents: ['Oil boom returns', 'Wind energy investment grows', 'Agriculture prices rise'],
    bustEvents: ['Oil bust hits hard', 'Tornado devastates region', 'Drought affects farmers']
  },
  OH: {
    name: 'Ohio',
    drivers: ['Manufacturing', 'healthcare'],
    boomEvents: ['Manufacturing plant opens', 'Medical hub expansion', 'Tech investment grows'],
    bustEvents: ['Plant closure announced', 'Population decline continues', 'Manufacturing moves overseas']
  },
  NV: {
    name: 'Nevada',
    drivers: ['Gaming', 'tourism', 'mining'],
    boomEvents: ['Casino expansion approved', 'Convention business booms', 'Mining prices surge'],
    bustEvents: ['Water shortage crisis', 'Tourism drops sharply', 'Gaming revenue declines']
  },
  NC: {
    name: 'North Carolina',
    drivers: ['Banking', 'tech'],
    boomEvents: ['Tech industry grows', 'Bank HQ expansion', 'Research Triangle booms'],
    bustEvents: ['Hurricane hits coast', 'Company relocates away', 'Banking sector shrinks']
  },
  IN: {
    name: 'Indiana',
    drivers: ['Auto', 'agriculture', 'logistics'],
    boomEvents: ['Auto plant expansion', 'Logistics hub grows', 'Agriculture exports rise'],
    bustEvents: ['Plant closure announced', 'Manufacturing slowdown', 'Farm prices drop']
  },
  AZ: {
    name: 'Arizona',
    drivers: ['Real estate', 'tech', 'mining'],
    boomEvents: ['Housing boom continues', 'Semiconductor plant announced', 'Mining investment grows'],
    bustEvents: ['Housing market crashes', 'Water crisis worsens', 'Tech layoffs spread']
  }
};

// Economic cycle phases and their properties
const CYCLE_PHASES = {
  recession: { minMod: 0.70, maxMod: 0.85, minDuration: 1, maxDuration: 2, news: 'Local businesses struggle' },
  recovery: { minMod: 0.85, maxMod: 1.00, minDuration: 1, maxDuration: 2, news: 'Signs of hope downtown' },
  expansion: { minMod: 1.00, maxMod: 1.20, minDuration: 2, maxDuration: 3, news: 'Unemployment hits 10-year low' },
  peak: { minMod: 1.20, maxMod: 1.30, minDuration: 1, maxDuration: 1, news: 'Record tax revenues' },
  decline: { minMod: 0.85, maxMod: 1.00, minDuration: 1, maxDuration: 2, news: 'Factory announces layoffs' },
  stable: { minMod: 0.95, maxMod: 1.05, minDuration: 1, maxDuration: 2, news: 'Economy holds steady' }
};

// Phase transitions
const PHASE_TRANSITIONS = {
  recession: 'recovery',
  recovery: 'expansion',
  expansion: 'peak',
  peak: 'decline',
  decline: 'recession',
  stable: 'expansion'
};

// Earnings structure from design document
const EARNINGS = {
  regular_win: 2000,
  rivalry_win: 5000,
  playoff_appearance: 10000,
  playoff_win: 15000,
  division_championship: 30000,
  state_semifinal: 35000,
  state_championship: 75000,
  national_championship: 150000
};

// Facility upgrade costs
const UPGRADE_COSTS = {
  1: 100000,   // 1 → 2
  2: 150000,   // 2 → 3
  3: 250000,   // 3 → 4
  4: 400000,   // 4 → 5
  5: 600000,   // 5 → 6
  6: 850000,   // 6 → 7
  7: 1200000,  // 7 → 8
  8: 1600000,  // 8 → 9
  9: 2000000   // 9 → 10
};

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Calculate savings protection level
 */
function getSavingsProtection(savings, budget) {
  if (budget === 0) return 0;
  const ratio = savings / budget;

  if (ratio >= 0.75) return 1.0;      // Fully protected
  if (ratio >= 0.50) return 0.75;     // Weather almost anything
  if (ratio >= 0.25) return 0.50;     // Major events reduced by half
  if (ratio >= 0.10) return 0.25;     // Absorb minor events
  return 0;                            // No protection
}

/**
 * Roll for economic event (d100)
 */
function rollForEvent() {
  const roll = Math.floor(Math.random() * 100) + 1;
  if (roll <= 15) return 'negative';
  if (roll <= 30) return 'positive';
  return null;  // No event
}

/**
 * Generate random event for a state
 */
function generateStateEvent(stateCode, isPositive) {
  const profile = STATE_PROFILES[stateCode];
  if (!profile) return null;

  const events = isPositive ? profile.boomEvents : profile.bustEvents;
  const headline = events[Math.floor(Math.random() * events.length)];
  const severity = Math.floor(Math.random() * 3) + 2;  // 2-4
  const modifier = isPositive
    ? 1 + (severity * 0.05)  // +5% to +20%
    : 1 - (severity * 0.05); // -5% to -20%

  return {
    headline,
    severity,
    modifier,
    is_positive: isPositive ? 1 : 0,
    state: stateCode,
    event_type: 'state_economy',
    event_subtype: profile.drivers[Math.floor(Math.random() * profile.drivers.length)]
  };
}

// ============================================
// API ENDPOINTS
// ============================================

/**
 * GET /api/economy/states
 * Get all state economies with their current status
 */
router.get('/states', (req, res) => {
  try {
    const states = query(`
      SELECT se.*,
        (SELECT COUNT(*) FROM schools s WHERE s.state = se.state) as school_count
      FROM state_economies se
      ORDER BY se.state
    `);

    // Add profile info to each state
    const statesWithProfiles = states.map(state => ({
      ...state,
      profile: STATE_PROFILES[state.state] || null,
      phase_info: CYCLE_PHASES[state.cycle_phase] || CYCLE_PHASES.stable
    }));

    res.json({
      states: statesWithProfiles,
      profiles: STATE_PROFILES,
      phases: CYCLE_PHASES
    });
  } catch (error) {
    console.error('Error fetching state economies:', error);
    res.status(500).json({ error: 'Failed to fetch state economies' });
  }
});

/**
 * GET /api/economy/state/:stateCode
 * Get economy for a specific state
 */
router.get('/state/:stateCode', (req, res) => {
  try {
    const stateCode = req.params.stateCode.toUpperCase();

    const economy = queryOne(
      'SELECT * FROM state_economies WHERE state = ?',
      [stateCode]
    );

    if (!economy) {
      return res.status(404).json({ error: 'State economy not found' });
    }

    // Get recent events for this state
    const events = query(`
      SELECT * FROM economic_events
      WHERE state = ? AND is_active = 1
      ORDER BY triggered_at DESC
      LIMIT 10
    `, [stateCode]);

    // Get schools in this state with their economies
    const schools = query(`
      SELECT s.id, s.name, s.city, se.balance, se.savings, se.reputation_score
      FROM schools s
      LEFT JOIN school_economies se ON s.id = se.school_id
      WHERE s.state = ?
      ORDER BY se.reputation_score DESC
    `, [stateCode]);

    res.json({
      state: stateCode,
      economy,
      profile: STATE_PROFILES[stateCode] || null,
      phase_info: CYCLE_PHASES[economy.cycle_phase] || CYCLE_PHASES.stable,
      active_events: events,
      schools
    });
  } catch (error) {
    console.error('Error fetching state economy:', error);
    res.status(500).json({ error: 'Failed to fetch state economy' });
  }
});

/**
 * GET /api/economy/school/:schoolId
 * Get economy for a specific school
 */
router.get('/school/:schoolId', (req, res) => {
  try {
    const schoolId = req.params.schoolId;

    // Get school info
    const school = queryOne('SELECT * FROM schools WHERE id = ?', [schoolId]);
    if (!school) {
      return res.status(404).json({ error: 'School not found' });
    }

    // Get school economy (current season)
    let economy = queryOne(`
      SELECT * FROM school_economies
      WHERE school_id = ?
      ORDER BY season_year DESC
      LIMIT 1
    `, [schoolId]);

    // Get state economy
    const stateEconomy = queryOne(
      'SELECT * FROM state_economies WHERE state = ?',
      [school.state]
    );

    // Get facility upgrades
    const upgrades = query(`
      SELECT * FROM facility_upgrades
      WHERE school_id = ?
      ORDER BY completed_at DESC
    `, [schoolId]);

    // Get relationships summary
    const relationships = query(`
      SELECT r.*, n.name, n.role, n.wealth_tier, n.influence_tier
      FROM relationships r
      JOIN npcs n ON r.npc_id = n.id
      WHERE r.school_id = ?
      ORDER BY r.loyalty DESC
    `, [schoolId]);

    // Calculate totals
    const totalDonations = relationships.reduce((sum, r) => sum + (r.total_donations || 0), 0);
    const avgLoyalty = relationships.length > 0
      ? relationships.reduce((sum, r) => sum + r.loyalty, 0) / relationships.length
      : 50;

    res.json({
      school,
      economy: economy || { balance: 50000, savings: 0, debt: 0, reputation_score: 50 },
      state_economy: stateEconomy,
      state_profile: STATE_PROFILES[school.state] || null,
      facility_upgrades: upgrades,
      relationships: {
        list: relationships,
        total_count: relationships.length,
        total_donations: totalDonations,
        average_loyalty: Math.round(avgLoyalty)
      },
      earnings_structure: EARNINGS,
      upgrade_costs: UPGRADE_COSTS
    });
  } catch (error) {
    console.error('Error fetching school economy:', error);
    res.status(500).json({ error: 'Failed to fetch school economy' });
  }
});

/**
 * POST /api/economy/tick
 * Advance the economic simulation by one week
 * Called as part of the weekly game loop
 */
router.post('/tick', (req, res) => {
  try {
    const { week, season_year } = req.body;

    if (!week || !season_year) {
      return res.status(400).json({ error: 'Week and season_year required' });
    }

    const weekKey = `${season_year}-W${week}`;
    const results = {
      week: weekKey,
      state_updates: [],
      events_generated: [],
      relationship_decays: 0
    };

    // 1. Update state economic cycles (quarterly - weeks 1, 4, 7, 10)
    if ([1, 4, 7, 10].includes(parseInt(week))) {
      const states = query('SELECT * FROM state_economies');

      states.forEach(state => {
        let updated = false;
        let newPhase = state.cycle_phase;
        let newModifier = state.modifier;
        let newCycleYear = state.cycle_year;
        let newNextPhaseIn = state.next_phase_in - 1;

        // Check if phase should transition
        if (newNextPhaseIn <= 0) {
          newPhase = PHASE_TRANSITIONS[state.cycle_phase] || 'stable';
          const phaseInfo = CYCLE_PHASES[newPhase];
          newNextPhaseIn = phaseInfo.minDuration +
            Math.floor(Math.random() * (phaseInfo.maxDuration - phaseInfo.minDuration + 1));
          updated = true;
        }

        // Adjust modifier within phase range
        const phaseInfo = CYCLE_PHASES[newPhase];
        newModifier = phaseInfo.minMod +
          Math.random() * (phaseInfo.maxMod - phaseInfo.minMod);
        newModifier = Math.round(newModifier * 100) / 100;

        // Update state economy
        run(`
          UPDATE state_economies
          SET cycle_phase = ?, cycle_year = ?, modifier = ?,
              next_phase_in = ?, updated_at = CURRENT_TIMESTAMP
          WHERE state = ?
        `, [newPhase, newCycleYear, newModifier, newNextPhaseIn, state.state]);

        results.state_updates.push({
          state: state.state,
          old_phase: state.cycle_phase,
          new_phase: newPhase,
          modifier: newModifier,
          phase_changed: updated
        });

        // 2. Roll for random events (quarterly)
        const eventType = rollForEvent();
        if (eventType) {
          const event = generateStateEvent(state.state, eventType === 'positive');
          if (event) {
            run(`
              INSERT INTO economic_events
              (event_type, event_subtype, state, severity, modifier, is_positive, headline, triggered_at)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            `, [event.event_type, event.event_subtype, event.state, event.severity,
                event.modifier, event.is_positive, event.headline, weekKey]);

            results.events_generated.push(event);
          }
        }
      });
    }

    // 3. Decay relationships that haven't been contacted (weekly)
    const decayResult = run(`
      UPDATE relationships
      SET loyalty = MAX(0, loyalty - 1),
          updated_at = CURRENT_TIMESTAMP
      WHERE last_contact IS NULL
         OR last_contact < date('now', '-4 weeks')
    `);
    results.relationship_decays = decayResult.changes || 0;

    // 4. Expire old events
    run(`
      UPDATE economic_events
      SET is_active = 0
      WHERE expires_at IS NOT NULL AND expires_at < ?
    `, [weekKey]);

    saveDatabase();

    res.json({
      success: true,
      results
    });
  } catch (error) {
    console.error('Error processing economic tick:', error);
    res.status(500).json({ error: 'Failed to process economic tick' });
  }
});

/**
 * POST /api/economy/school/:schoolId/award
 * Award funds to a school for achievements
 */
router.post('/school/:schoolId/award', (req, res) => {
  try {
    const schoolId = req.params.schoolId;
    const { achievement, season_year } = req.body;

    if (!achievement || !EARNINGS[achievement]) {
      return res.status(400).json({
        error: 'Invalid achievement',
        valid_achievements: Object.keys(EARNINGS)
      });
    }

    const amount = EARNINGS[achievement];

    // Get or create school economy
    let economy = queryOne(`
      SELECT * FROM school_economies
      WHERE school_id = ? AND season_year = ?
    `, [schoolId, season_year]);

    if (!economy) {
      run(`
        INSERT INTO school_economies (school_id, season_year, balance)
        VALUES (?, ?, 50000)
      `, [schoolId, season_year]);
      economy = { balance: 50000, annual_revenue: 0 };
    }

    // Update balance
    run(`
      UPDATE school_economies
      SET balance = balance + ?,
          annual_revenue = annual_revenue + ?
      WHERE school_id = ? AND season_year = ?
    `, [amount, amount, schoolId, season_year]);

    saveDatabase();

    res.json({
      success: true,
      school_id: schoolId,
      achievement,
      amount_awarded: amount,
      new_balance: economy.balance + amount
    });
  } catch (error) {
    console.error('Error awarding funds:', error);
    res.status(500).json({ error: 'Failed to award funds' });
  }
});

/**
 * POST /api/economy/school/:schoolId/upgrade
 * Initiate a facility upgrade
 */
router.post('/school/:schoolId/upgrade', (req, res) => {
  try {
    const schoolId = req.params.schoolId;
    const { facility_type, current_level, week } = req.body;

    if (!facility_type || current_level === undefined) {
      return res.status(400).json({ error: 'facility_type and current_level required' });
    }

    const currentLevel = parseInt(current_level);
    if (currentLevel < 1 || currentLevel >= 10) {
      return res.status(400).json({ error: 'Invalid current level (must be 1-9)' });
    }

    const cost = UPGRADE_COSTS[currentLevel];

    // Get school economy
    const economy = queryOne(`
      SELECT * FROM school_economies
      WHERE school_id = ?
      ORDER BY season_year DESC
      LIMIT 1
    `, [schoolId]);

    if (!economy || economy.balance < cost) {
      return res.status(400).json({
        error: 'Insufficient funds',
        required: cost,
        available: economy ? economy.balance : 0
      });
    }

    // Deduct cost and create upgrade record
    run(`
      UPDATE school_economies
      SET balance = balance - ?,
          annual_expenses = annual_expenses + ?
      WHERE id = ?
    `, [cost, cost, economy.id]);

    run(`
      INSERT INTO facility_upgrades
      (school_id, facility_type, from_level, to_level, cost, started_at, status)
      VALUES (?, ?, ?, ?, ?, ?, 'in_progress')
    `, [schoolId, facility_type, currentLevel, currentLevel + 1, cost, week]);

    saveDatabase();

    res.json({
      success: true,
      school_id: schoolId,
      facility_type,
      from_level: currentLevel,
      to_level: currentLevel + 1,
      cost,
      new_balance: economy.balance - cost
    });
  } catch (error) {
    console.error('Error initiating upgrade:', error);
    res.status(500).json({ error: 'Failed to initiate upgrade' });
  }
});

/**
 * POST /api/economy/initialize
 * Initialize economic data for all states and schools
 * Called once when setting up a new game
 */
router.post('/initialize', (req, res) => {
  try {
    const { season_year } = req.body;

    // Initialize state economies
    const states = Object.keys(STATE_PROFILES);
    let statesInitialized = 0;

    states.forEach(stateCode => {
      const existing = queryOne('SELECT id FROM state_economies WHERE state = ?', [stateCode]);
      if (!existing) {
        const phase = 'stable';
        const phaseInfo = CYCLE_PHASES[phase];
        const modifier = phaseInfo.minMod + Math.random() * (phaseInfo.maxMod - phaseInfo.minMod);
        const nextPhaseIn = phaseInfo.minDuration +
          Math.floor(Math.random() * (phaseInfo.maxDuration - phaseInfo.minDuration + 1));

        run(`
          INSERT INTO state_economies (state, cycle_phase, cycle_year, modifier, next_phase_in)
          VALUES (?, ?, 1, ?, ?)
        `, [stateCode, phase, Math.round(modifier * 100) / 100, nextPhaseIn]);
        statesInitialized++;
      }
    });

    // Initialize school economies
    const schools = query('SELECT id, state FROM schools');
    let schoolsInitialized = 0;

    schools.forEach(school => {
      const existing = queryOne(
        'SELECT id FROM school_economies WHERE school_id = ? AND season_year = ?',
        [school.id, season_year]
      );

      if (!existing) {
        run(`
          INSERT INTO school_economies (school_id, season_year, balance, savings, reputation_score)
          VALUES (?, ?, 50000, 0, 50)
        `, [school.id, season_year]);
        schoolsInitialized++;
      }
    });

    saveDatabase();

    res.json({
      success: true,
      states_initialized: statesInitialized,
      schools_initialized: schoolsInitialized,
      total_states: states.length,
      total_schools: schools.length
    });
  } catch (error) {
    console.error('Error initializing economy:', error);
    res.status(500).json({ error: 'Failed to initialize economy' });
  }
});

/**
 * GET /api/economy/earnings
 * Get the earnings structure
 */
router.get('/earnings', (req, res) => {
  res.json({
    earnings: EARNINGS,
    upgrade_costs: UPGRADE_COSTS,
    total_to_max_one_facility: Object.values(UPGRADE_COSTS).reduce((a, b) => a + b, 0),
    total_to_max_all_facilities: Object.values(UPGRADE_COSTS).reduce((a, b) => a + b, 0) * 8
  });
});

module.exports = router;
