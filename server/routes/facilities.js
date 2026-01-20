/**
 * Facilities API Routes (v2.2)
 * Manages school facilities with economic integration
 *
 * Facility Types:
 * - stadium: Main stadium (affects revenue, home field advantage)
 * - campus: School campus (affects recruiting, prestige)
 * - locker_room: Locker room (affects morale, chemistry, recovery)
 * - weight_room: Weight room (affects player development)
 * - film_room: Film room (affects coaching effectiveness)
 * - track_recovery: Track/Training room (affects injury recovery, speed development)
 * - practice_fields: Practice fields (affects practice quality, player development)
 * - equipment: Equipment quality (affects player performance)
 */

const express = require('express');
const router = express.Router();
const { query, queryOne, run, saveDatabase } = require('../database');

// ============================================
// FACILITY DEFINITIONS
// ============================================
const FACILITY_TYPES = {
    stadium: {
        name: 'Stadium',
        icon: 'fa-building',
        description: 'Home field facility - affects revenue and home field advantage',
        maxLevel: 10,
        affects: ['revenue', 'home_advantage', 'recruit_appeal', 'prestige']
    },
    campus: {
        name: 'Campus',
        icon: 'fa-school',
        description: 'School campus quality - affects recruiting and prestige',
        maxLevel: 10,
        affects: ['recruiting', 'prestige', 'booster_engagement']
    },
    locker_room: {
        name: 'Locker Room',
        icon: 'fa-door-open',
        description: 'Team facility - affects morale and recovery',
        maxLevel: 10,
        affects: ['morale', 'chemistry', 'halftime_recovery', 'injury_prevention']
    },
    weight_room: {
        name: 'Weight Room',
        icon: 'fa-dumbbell',
        description: 'Training facility - affects player development',
        maxLevel: 10,
        affects: ['strength_dev', 'conditioning', 'offseason_gains']
    },
    film_room: {
        name: 'Film Room',
        icon: 'fa-film',
        description: 'Analysis facility - affects coaching effectiveness',
        maxLevel: 10,
        affects: ['gameplan', 'adjustments', 'scouting']
    },
    track_recovery: {
        name: 'Track / Recovery',
        icon: 'fa-running',
        description: 'Track and training facility - affects injury recovery and speed development',
        maxLevel: 10,
        affects: ['injury_recovery', 'fatigue_recovery', 'speed_development', 'availability']
    },
    practice_fields: {
        name: 'Practice Fields',
        icon: 'fa-football-ball',
        description: 'Practice facilities - affects practice quality and player development',
        maxLevel: 10,
        affects: ['practice_quality', 'player_development', 'scheme_installation', 'injury_prevention']
    },
    equipment: {
        name: 'Equipment',
        icon: 'fa-tshirt',
        description: 'Gear and equipment quality - affects performance',
        maxLevel: 10,
        affects: ['safety', 'performance', 'recruit_impression']
    }
};

// Upgrade costs by level (from design document)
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

// Level to tier mapping (levels 1-10 → tiers 1-5)
function levelToTier(level) {
    return Math.ceil(level / 2);
}

// ============================================
// API ENDPOINTS
// ============================================

/**
 * GET /api/facilities/types
 * Get all facility type definitions
 */
router.get('/types', (req, res) => {
    res.json({
        types: FACILITY_TYPES,
        upgrade_costs: UPGRADE_COSTS,
        total_facility_types: Object.keys(FACILITY_TYPES).length
    });
});

/**
 * GET /api/facilities/:schoolId
 * Get all facilities for a school
 */
router.get('/:schoolId', (req, res) => {
    try {
        const schoolId = req.params.schoolId;

        // Get school info
        const school = queryOne('SELECT * FROM schools WHERE id = ?', [schoolId]);
        if (!school) {
            return res.status(404).json({ error: 'School not found' });
        }

        // Get all facilities for this school
        const facilities = query(`
            SELECT * FROM school_facilities
            WHERE school_id = ?
            ORDER BY facility_type
        `, [schoolId]);

        // Build facility map with types
        const facilityMap = {};
        Object.keys(FACILITY_TYPES).forEach(type => {
            const existing = facilities.find(f => f.facility_type === type);
            facilityMap[type] = {
                ...FACILITY_TYPES[type],
                facility_type: type,
                current_level: existing ? existing.current_level : 1,
                tier: existing ? existing.tier : 1,
                condition: existing ? existing.condition : 100,
                upgrade_in_progress: existing ? existing.upgrade_in_progress : 0,
                last_upgrade: existing ? existing.last_upgrade : null,
                next_upgrade_cost: existing && existing.current_level < 10
                    ? UPGRADE_COSTS[existing.current_level]
                    : (UPGRADE_COSTS[1] || null)
            };
        });

        // Get pending upgrades
        const pendingUpgrades = query(`
            SELECT * FROM facility_upgrades
            WHERE school_id = ? AND status IN ('in_progress', 'planned')
            ORDER BY started_at DESC
        `, [schoolId]);

        // Calculate totals
        const totalLevels = Object.values(facilityMap).reduce((sum, f) => sum + f.current_level, 0);
        const maxPossible = Object.keys(FACILITY_TYPES).length * 10;
        const averageLevel = totalLevels / Object.keys(FACILITY_TYPES).length;

        res.json({
            school_id: schoolId,
            school_name: school.name,
            facilities: facilityMap,
            facility_list: Object.values(facilityMap),
            pending_upgrades: pendingUpgrades,
            summary: {
                total_levels: totalLevels,
                max_possible: maxPossible,
                average_level: Math.round(averageLevel * 10) / 10,
                facilities_at_max: Object.values(facilityMap).filter(f => f.current_level >= 10).length
            },
            upgrade_costs: UPGRADE_COSTS
        });
    } catch (error) {
        console.error('Error fetching facilities:', error);
        res.status(500).json({ error: 'Failed to fetch facilities' });
    }
});

/**
 * GET /api/facilities/:schoolId/:facilityType
 * Get specific facility details
 */
router.get('/:schoolId/:facilityType', (req, res) => {
    try {
        const { schoolId, facilityType } = req.params;

        if (!FACILITY_TYPES[facilityType]) {
            return res.status(400).json({
                error: 'Invalid facility type',
                valid_types: Object.keys(FACILITY_TYPES)
            });
        }

        // Get facility
        const facility = queryOne(`
            SELECT * FROM school_facilities
            WHERE school_id = ? AND facility_type = ?
        `, [schoolId, facilityType]);

        const currentLevel = facility ? facility.current_level : 1;
        const currentTier = levelToTier(currentLevel);

        // Get upgrade history
        const history = query(`
            SELECT * FROM facility_upgrades
            WHERE school_id = ? AND facility_type = ?
            ORDER BY completed_at DESC
            LIMIT 10
        `, [schoolId, facilityType]);

        // Get school economy for balance check
        const economy = queryOne(`
            SELECT balance FROM school_economies
            WHERE school_id = ?
            ORDER BY season_year DESC
            LIMIT 1
        `, [schoolId]);

        const balance = economy ? economy.balance : 0;
        const upgradeCost = currentLevel < 10 ? UPGRADE_COSTS[currentLevel] : null;
        const canAfford = upgradeCost ? balance >= upgradeCost : false;

        res.json({
            school_id: schoolId,
            ...FACILITY_TYPES[facilityType],
            facility_type: facilityType,
            current_level: currentLevel,
            tier: currentTier,
            condition: facility ? facility.condition : 100,
            upgrade_in_progress: facility ? facility.upgrade_in_progress : 0,
            last_upgrade: facility ? facility.last_upgrade : null,
            next_upgrade: currentLevel < 10 ? {
                to_level: currentLevel + 1,
                to_tier: levelToTier(currentLevel + 1),
                cost: upgradeCost,
                can_afford: canAfford,
                current_balance: balance
            } : null,
            history
        });
    } catch (error) {
        console.error('Error fetching facility:', error);
        res.status(500).json({ error: 'Failed to fetch facility' });
    }
});

/**
 * POST /api/facilities/:schoolId/:facilityType/upgrade
 * Initiate a facility upgrade
 */
router.post('/:schoolId/:facilityType/upgrade', (req, res) => {
    try {
        const { schoolId, facilityType } = req.params;
        const { week } = req.body;

        if (!FACILITY_TYPES[facilityType]) {
            return res.status(400).json({
                error: 'Invalid facility type',
                valid_types: Object.keys(FACILITY_TYPES)
            });
        }

        // Get current facility level
        let facility = queryOne(`
            SELECT * FROM school_facilities
            WHERE school_id = ? AND facility_type = ?
        `, [schoolId, facilityType]);

        const currentLevel = facility ? facility.current_level : 1;

        if (currentLevel >= 10) {
            return res.status(400).json({ error: 'Facility already at maximum level' });
        }

        // Check if upgrade already in progress
        if (facility && facility.upgrade_in_progress) {
            return res.status(400).json({ error: 'Upgrade already in progress for this facility' });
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

        // Deduct cost
        run(`
            UPDATE school_economies
            SET balance = balance - ?,
                annual_expenses = annual_expenses + ?
            WHERE id = ?
        `, [cost, cost, economy.id]);

        // Create or update facility record
        if (!facility) {
            run(`
                INSERT INTO school_facilities (school_id, facility_type, current_level, tier, upgrade_in_progress)
                VALUES (?, ?, 1, 1, 1)
            `, [schoolId, facilityType]);
        } else {
            run(`
                UPDATE school_facilities
                SET upgrade_in_progress = 1, updated_at = CURRENT_TIMESTAMP
                WHERE school_id = ? AND facility_type = ?
            `, [schoolId, facilityType]);
        }

        // Create upgrade record
        run(`
            INSERT INTO facility_upgrades
            (school_id, facility_type, from_level, to_level, cost, started_at, status)
            VALUES (?, ?, ?, ?, ?, ?, 'in_progress')
        `, [schoolId, facilityType, currentLevel, currentLevel + 1, cost, week]);

        saveDatabase();

        res.json({
            success: true,
            school_id: schoolId,
            facility_type: facilityType,
            from_level: currentLevel,
            to_level: currentLevel + 1,
            cost,
            new_balance: economy.balance - cost,
            status: 'in_progress'
        });
    } catch (error) {
        console.error('Error initiating upgrade:', error);
        res.status(500).json({ error: 'Failed to initiate upgrade' });
    }
});

/**
 * POST /api/facilities/:schoolId/:facilityType/complete
 * Complete a facility upgrade (called when upgrade finishes)
 */
router.post('/:schoolId/:facilityType/complete', (req, res) => {
    try {
        const { schoolId, facilityType } = req.params;
        const { week } = req.body;

        // Get pending upgrade
        const upgrade = queryOne(`
            SELECT * FROM facility_upgrades
            WHERE school_id = ? AND facility_type = ? AND status = 'in_progress'
            ORDER BY started_at DESC
            LIMIT 1
        `, [schoolId, facilityType]);

        if (!upgrade) {
            return res.status(400).json({ error: 'No upgrade in progress for this facility' });
        }

        // Update facility to new level
        run(`
            UPDATE school_facilities
            SET current_level = ?,
                tier = ?,
                upgrade_in_progress = 0,
                last_upgrade = ?,
                updated_at = CURRENT_TIMESTAMP
            WHERE school_id = ? AND facility_type = ?
        `, [upgrade.to_level, levelToTier(upgrade.to_level), week, schoolId, facilityType]);

        // Mark upgrade as completed
        run(`
            UPDATE facility_upgrades
            SET status = 'completed', completed_at = ?
            WHERE id = ?
        `, [week, upgrade.id]);

        saveDatabase();

        res.json({
            success: true,
            school_id: schoolId,
            facility_type: facilityType,
            new_level: upgrade.to_level,
            new_tier: levelToTier(upgrade.to_level)
        });
    } catch (error) {
        console.error('Error completing upgrade:', error);
        res.status(500).json({ error: 'Failed to complete upgrade' });
    }
});

/**
 * POST /api/facilities/initialize/:schoolId
 * Initialize all facilities for a school at level 1
 * Called when starting a new game
 */
router.post('/initialize/:schoolId', (req, res) => {
    try {
        const schoolId = req.params.schoolId;

        let initialized = 0;
        Object.keys(FACILITY_TYPES).forEach(facilityType => {
            const existing = queryOne(`
                SELECT id FROM school_facilities
                WHERE school_id = ? AND facility_type = ?
            `, [schoolId, facilityType]);

            if (!existing) {
                run(`
                    INSERT INTO school_facilities (school_id, facility_type, current_level, tier)
                    VALUES (?, ?, 1, 1)
                `, [schoolId, facilityType]);
                initialized++;
            }
        });

        if (initialized > 0) {
            saveDatabase();
        }

        res.json({
            success: true,
            school_id: schoolId,
            facilities_initialized: initialized,
            total_facility_types: Object.keys(FACILITY_TYPES).length
        });
    } catch (error) {
        console.error('Error initializing facilities:', error);
        res.status(500).json({ error: 'Failed to initialize facilities' });
    }
});

/**
 * POST /api/facilities/initialize-all
 * Initialize facilities for all schools
 * Called when setting up a new game
 */
router.post('/initialize-all', (req, res) => {
    try {
        const schools = query('SELECT id FROM schools');
        let totalInitialized = 0;

        schools.forEach(school => {
            Object.keys(FACILITY_TYPES).forEach(facilityType => {
                const existing = queryOne(`
                    SELECT id FROM school_facilities
                    WHERE school_id = ? AND facility_type = ?
                `, [school.id, facilityType]);

                if (!existing) {
                    run(`
                        INSERT INTO school_facilities (school_id, facility_type, current_level, tier)
                        VALUES (?, ?, 1, 1)
                    `, [school.id, facilityType]);
                    totalInitialized++;
                }
            });
        });

        if (totalInitialized > 0) {
            saveDatabase();
        }

        res.json({
            success: true,
            schools_processed: schools.length,
            facilities_initialized: totalInitialized,
            facility_types: Object.keys(FACILITY_TYPES).length
        });
    } catch (error) {
        console.error('Error initializing all facilities:', error);
        res.status(500).json({ error: 'Failed to initialize facilities' });
    }
});

/**
 * GET /api/facilities/:schoolId/bonuses
 * Calculate combined bonuses from all facilities
 */
router.get('/:schoolId/bonuses', (req, res) => {
    try {
        const schoolId = req.params.schoolId;

        const facilities = query(`
            SELECT * FROM school_facilities
            WHERE school_id = ?
        `, [schoolId]);

        // Build facility levels map
        const levels = {};
        Object.keys(FACILITY_TYPES).forEach(type => {
            const f = facilities.find(fac => fac.facility_type === type);
            levels[type] = f ? f.current_level : 1;
        });

        // Calculate combined bonuses (simplified - real calculation would use config files)
        const bonuses = {
            recruiting_appeal: calculateBonus(levels.stadium, levels.campus, levels.locker_room),
            player_development: calculateBonus(levels.weight_room, levels.practice_fields, levels.equipment),
            game_day: calculateBonus(levels.stadium, levels.locker_room, levels.track_recovery),
            coaching_effectiveness: calculateBonus(levels.film_room, levels.practice_fields),
            injury_prevention: calculateBonus(levels.track_recovery, levels.weight_room, levels.equipment),
            speed_development: calculateBonus(levels.track_recovery, levels.practice_fields, levels.weight_room),
            revenue_multiplier: 1 + (levels.stadium - 1) * 0.15
        };

        res.json({
            school_id: schoolId,
            facility_levels: levels,
            combined_bonuses: bonuses
        });
    } catch (error) {
        console.error('Error calculating bonuses:', error);
        res.status(500).json({ error: 'Failed to calculate bonuses' });
    }
});

// Helper function to calculate combined bonus
function calculateBonus(...levels) {
    const avg = levels.reduce((a, b) => a + b, 0) / levels.length;
    // Convert level (1-10) to bonus percentage (-15% to +20%)
    return Math.round((avg - 5.5) * 7);
}

module.exports = router;
