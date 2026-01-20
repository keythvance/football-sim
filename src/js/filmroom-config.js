/**
 * High School Football Sim - Film Room Configuration
 * Defines film room tiers, bonuses, and gameplay advantages
 *
 * Film room quality affects:
 * - Defensive IQ (reading plays, coverage adjustments)
 * - Offensive preparation (play recognition, audibles)
 * - Game planning bonuses (matchup advantages)
 * - Turnover generation/prevention
 * - Situational awareness (red zone, 3rd down)
 */

const FILMROOM_CONFIG = {
    version: '1.0',

    // ===========================================
    // TIER DEFINITIONS
    // ===========================================
    tiers: {
        1: {
            name: 'Basic',
            description: 'Old TV on a cart, VHS player, chalkboard',
            capacity: 15,
            equipment: ['tube_tv', 'vhs_player', 'chalkboard', 'folding_chairs'],

            // Gameplay bonuses (negative = penalty, 0 = neutral, positive = bonus)
            bonuses: {
                // Defensive IQ - ability to read plays and adjust
                defensiveIQ: -5,
                // Offensive preparation - play recognition
                offensivePrep: -5,
                // Turnover differential modifier
                turnoverMod: -2,
                // Third down conversion/stop rate
                thirdDownMod: -3,
                // Red zone efficiency
                redZoneMod: -2,
                // First half adjustments (halftime prep)
                halftimeAdjustment: -5,
                // Opponent tendency recognition
                tendencyRead: -10,
                // Blitz pickup / protection
                blitzRecognition: -8
            },

            // Weekly preparation hours available
            prepHoursMax: 5,

            // Scouting report quality (affects opponent info accuracy)
            scoutingAccuracy: 0.60,

            // Asset
            asset: 'filmroom-tier1.png',

            // Upgrade info
            upgradeCost: 75000,
            upgradeRequirements: {
                minPrestige: 25,
                minWins: 10,
                constructionWeeks: 4
            }
        },

        2: {
            name: 'Modest',
            description: 'CRT TV, DVD player, whiteboard, team posters',
            capacity: 25,
            equipment: ['crt_tv', 'dvd_player', 'whiteboard', 'plastic_chairs', 'basic_projector'],

            bonuses: {
                defensiveIQ: 0,
                offensivePrep: 0,
                turnoverMod: 0,
                thirdDownMod: 0,
                redZoneMod: 0,
                halftimeAdjustment: 0,
                tendencyRead: -5,
                blitzRecognition: -3
            },

            prepHoursMax: 8,
            scoutingAccuracy: 0.70,
            asset: 'filmroom-tier2.png',

            upgradeCost: 200000,
            upgradeRequirements: {
                minPrestige: 40,
                minWins: 30,
                constructionWeeks: 6
            }
        },

        3: {
            name: 'Standard',
            description: 'Flat screen TV, projector, Hudl access, trophy cases',
            capacity: 40,
            equipment: ['flat_screen_50', 'projector', 'hudl_basic', 'padded_chairs', 'whiteboard_large', 'laptop'],

            bonuses: {
                defensiveIQ: 3,
                offensivePrep: 3,
                turnoverMod: 1,
                thirdDownMod: 2,
                redZoneMod: 2,
                halftimeAdjustment: 3,
                tendencyRead: 0,
                blitzRecognition: 2
            },

            prepHoursMax: 12,
            scoutingAccuracy: 0.80,
            asset: 'filmroom-tier3.png',

            upgradeCost: 500000,
            upgradeRequirements: {
                minPrestige: 55,
                minWins: 60,
                playoffAppearances: 3,
                constructionWeeks: 8
            }
        },

        4: {
            name: 'Premium',
            description: 'Multiple 4K screens, theater seating, Hudl Sideline, interactive whiteboard',
            capacity: 55,
            equipment: ['smart_tv_65', 'multi_screen', 'hudl_sideline', 'theater_seats', 'digital_whiteboard', 'surround_sound', 'tablets'],

            bonuses: {
                defensiveIQ: 6,
                offensivePrep: 6,
                turnoverMod: 2,
                thirdDownMod: 4,
                redZoneMod: 4,
                halftimeAdjustment: 6,
                tendencyRead: 5,
                blitzRecognition: 5
            },

            prepHoursMax: 18,
            scoutingAccuracy: 0.90,
            asset: 'filmroom-tier4.png',

            upgradeCost: 1200000,
            upgradeRequirements: {
                minPrestige: 70,
                minWins: 120,
                playoffAppearances: 8,
                stateChampionships: 1,
                constructionWeeks: 10
            }
        },

        5: {
            name: 'Elite',
            description: '85" 4K display, individual tablets, analytics software, NFL-caliber',
            capacity: 75,
            equipment: ['display_85_4k', 'auxiliary_screens', 'individual_tablets', 'analytics_software', 'reclining_seats', 'dolby_surround', 'touchscreen_tactical', 'command_center', 'climate_control'],

            bonuses: {
                defensiveIQ: 10,
                offensivePrep: 10,
                turnoverMod: 4,
                thirdDownMod: 6,
                redZoneMod: 6,
                halftimeAdjustment: 10,
                tendencyRead: 10,
                blitzRecognition: 8
            },

            prepHoursMax: 25,
            scoutingAccuracy: 0.98,
            asset: 'filmroom-tier5.png',

            // Max tier - no upgrade
            upgradeCost: null,
            upgradeRequirements: null
        }
    },

    // ===========================================
    // BONUS DESCRIPTIONS (for UI display)
    // ===========================================
    bonusDescriptions: {
        defensiveIQ: {
            name: 'Defensive IQ',
            icon: 'fas fa-brain',
            description: 'Ability to read offensive plays and make coverage adjustments',
            affects: ['pass_defense', 'run_stop', 'coverage']
        },
        offensivePrep: {
            name: 'Offensive Preparation',
            icon: 'fas fa-chess',
            description: 'Play recognition against defensive schemes',
            affects: ['play_calling', 'audibles', 'protection']
        },
        turnoverMod: {
            name: 'Turnover Differential',
            icon: 'fas fa-exchange-alt',
            description: 'Affects interception and fumble recovery chances',
            affects: ['interceptions', 'fumble_recovery', 'ball_security']
        },
        thirdDownMod: {
            name: 'Third Down Efficiency',
            icon: 'fas fa-flag-checkered',
            description: 'Conversion rate on third downs (offense and defense)',
            affects: ['third_down_conversion', 'third_down_stops']
        },
        redZoneMod: {
            name: 'Red Zone Efficiency',
            icon: 'fas fa-bullseye',
            description: 'Scoring efficiency inside the 20-yard line',
            affects: ['red_zone_td', 'red_zone_defense']
        },
        halftimeAdjustment: {
            name: 'Halftime Adjustments',
            icon: 'fas fa-sync-alt',
            description: 'Ability to make effective second-half adjustments',
            affects: ['second_half_scoring', 'second_half_defense']
        },
        tendencyRead: {
            name: 'Tendency Recognition',
            icon: 'fas fa-chart-line',
            description: 'Reading opponent tendencies and play patterns',
            affects: ['play_prediction', 'defensive_alignment']
        },
        blitzRecognition: {
            name: 'Blitz Recognition',
            icon: 'fas fa-shield-alt',
            description: 'Identifying and picking up blitzes',
            affects: ['sack_prevention', 'hot_routes', 'protection']
        }
    },

    // ===========================================
    // HELPER FUNCTIONS
    // ===========================================

    /**
     * Get film room tier from level (1-10 -> tier 1-5)
     */
    levelToTier(level) {
        return Math.ceil(level / 2);
    },

    /**
     * Get film room data for a given tier
     */
    getTierData(tier) {
        return this.tiers[tier] || this.tiers[1];
    },

    /**
     * Get film room asset path
     */
    getAsset(tier) {
        const tierData = this.getTierData(tier);
        return `assets/filmroom/${tierData.asset}`;
    },

    /**
     * Get all bonuses for a film room tier
     */
    getBonuses(tier) {
        const tierData = this.getTierData(tier);
        return tierData.bonuses;
    },

    /**
     * Calculate game simulation modifier based on film room
     * @param {number} tier - Film room tier (1-5)
     * @param {string} situation - Game situation type
     * @returns {number} - Modifier to apply to simulation
     */
    getGameModifier(tier, situation) {
        const bonuses = this.getBonuses(tier);

        switch (situation) {
            case 'third_down_offense':
                return bonuses.thirdDownMod + bonuses.offensivePrep / 2;
            case 'third_down_defense':
                return bonuses.thirdDownMod + bonuses.defensiveIQ / 2;
            case 'red_zone_offense':
                return bonuses.redZoneMod + bonuses.offensivePrep / 2;
            case 'red_zone_defense':
                return bonuses.redZoneMod + bonuses.defensiveIQ / 2;
            case 'turnover_offense':
                return bonuses.turnoverMod + bonuses.blitzRecognition / 2;
            case 'turnover_defense':
                return bonuses.turnoverMod + bonuses.tendencyRead / 2;
            case 'second_half':
                return bonuses.halftimeAdjustment;
            case 'blitz_pickup':
                return bonuses.blitzRecognition + bonuses.offensivePrep / 2;
            case 'pass_defense':
                return bonuses.defensiveIQ + bonuses.tendencyRead / 2;
            case 'run_defense':
                return bonuses.defensiveIQ + bonuses.tendencyRead / 3;
            default:
                return (bonuses.defensiveIQ + bonuses.offensivePrep) / 2;
        }
    },

    /**
     * Calculate matchup advantage between two teams' film rooms
     * @param {number} homeTier - Home team film room tier
     * @param {number} awayTier - Away team film room tier
     * @returns {object} - Advantage breakdown
     */
    calculateMatchupAdvantage(homeTier, awayTier) {
        const homeBonuses = this.getBonuses(homeTier);
        const awayBonuses = this.getBonuses(awayTier);

        const advantage = {
            home: {
                offensive: homeBonuses.offensivePrep - awayBonuses.defensiveIQ,
                defensive: homeBonuses.defensiveIQ - awayBonuses.offensivePrep,
                turnovers: homeBonuses.turnoverMod - awayBonuses.turnoverMod,
                adjustments: homeBonuses.halftimeAdjustment - awayBonuses.halftimeAdjustment
            },
            away: {
                offensive: awayBonuses.offensivePrep - homeBonuses.defensiveIQ,
                defensive: awayBonuses.defensiveIQ - homeBonuses.offensivePrep,
                turnovers: awayBonuses.turnoverMod - homeBonuses.turnoverMod,
                adjustments: awayBonuses.halftimeAdjustment - homeBonuses.halftimeAdjustment
            }
        };

        // Overall advantage (positive = home advantage)
        advantage.overall = (
            (advantage.home.offensive - advantage.away.offensive) +
            (advantage.home.defensive - advantage.away.defensive) +
            (advantage.home.turnovers - advantage.away.turnovers)
        ) / 3;

        return advantage;
    },

    /**
     * Get scouting report accuracy for opponent tendencies
     * @param {number} tier - Film room tier
     * @param {number} prepWeeks - Weeks spent preparing for opponent
     * @returns {number} - Accuracy 0-1
     */
    getScoutingAccuracy(tier, prepWeeks = 1) {
        const tierData = this.getTierData(tier);
        const baseAccuracy = tierData.scoutingAccuracy;

        // Additional prep weeks improve accuracy (diminishing returns)
        const prepBonus = Math.min(0.10, prepWeeks * 0.03);

        return Math.min(0.99, baseAccuracy + prepBonus);
    },

    /**
     * Check if team can upgrade film room
     */
    canUpgrade(team, currentTier, funds = 0) {
        const tierData = this.tiers[currentTier];

        if (!tierData.upgradeCost) {
            return { canUpgrade: false, reason: 'Already at maximum tier' };
        }

        const req = tierData.upgradeRequirements;
        const issues = [];

        if (team.prestige < req.minPrestige) {
            issues.push(`Need ${req.minPrestige} prestige (have ${team.prestige})`);
        }
        if ((team.totalWins || 0) < req.minWins) {
            issues.push(`Need ${req.minWins} career wins (have ${team.totalWins || 0})`);
        }
        if (req.playoffAppearances && (team.playoffAppearances || 0) < req.playoffAppearances) {
            issues.push(`Need ${req.playoffAppearances} playoff appearances`);
        }
        if (req.stateChampionships && (team.stateChampionships || 0) < req.stateChampionships) {
            issues.push(`Need ${req.stateChampionships} state championship(s)`);
        }
        if (funds < tierData.upgradeCost) {
            issues.push(`Need $${tierData.upgradeCost.toLocaleString()} (have $${funds.toLocaleString()})`);
        }

        if (issues.length > 0) {
            return { canUpgrade: false, reason: issues.join('; '), issues };
        }

        return {
            canUpgrade: true,
            cost: tierData.upgradeCost,
            constructionWeeks: req.constructionWeeks,
            nextTier: currentTier + 1
        };
    },

    /**
     * Get complete film room info for display
     */
    getFilmRoomInfo(level) {
        const tier = this.levelToTier(level);
        const tierData = this.getTierData(tier);

        return {
            level,
            tier,
            tierName: tierData.name,
            description: tierData.description,
            capacity: tierData.capacity,
            equipment: tierData.equipment,
            bonuses: tierData.bonuses,
            prepHoursMax: tierData.prepHoursMax,
            scoutingAccuracy: tierData.scoutingAccuracy,
            asset: tierData.asset,
            assetPath: `assets/filmroom/${tierData.asset}`,
            upgradeCost: tierData.upgradeCost,
            upgradeRequirements: tierData.upgradeRequirements
        };
    },

    /**
     * Format bonus value for display
     */
    formatBonus(value) {
        if (value > 0) return `+${value}%`;
        if (value < 0) return `${value}%`;
        return '0%';
    }
};

// ===========================================
// EXPORTS
// ===========================================
if (typeof window !== 'undefined') {
    window.FILMROOM_CONFIG = FILMROOM_CONFIG;
    console.log(`[Film Room Config] v${FILMROOM_CONFIG.version} loaded`);
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = FILMROOM_CONFIG;
}
