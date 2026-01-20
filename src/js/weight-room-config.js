/**
 * High School Football Sim - Weight Room Configuration
 * Defines weight room tiers, bonuses, and gameplay advantages
 *
 * Weight room quality affects:
 * - Player strength and conditioning development
 * - Injury prevention and durability
 * - Speed and agility training
 * - Off-season player improvement
 * - Recruiting appeal (athletes want good facilities)
 */

const WEIGHT_ROOM_CONFIG = {
    version: '1.0',

    // ===========================================
    // TIER DEFINITIONS
    // ===========================================
    tiers: {
        1: {
            name: 'Basic',
            description: 'Rusty equipment, cracked floors, bare bulbs, mismatched weights',
            capacity: 15,
            features: ['rusty_dumbbells', 'old_bench_press', 'cracked_mirrors', 'box_fan', 'rubber_mats'],

            // Gameplay bonuses (negative = penalty, 0 = neutral, positive = bonus)
            bonuses: {
                // Strength development - how fast players gain strength
                strengthDev: -8,
                // Conditioning - stamina and endurance gains
                conditioningDev: -6,
                // Speed training - agility and speed improvements
                speedDev: -5,
                // Injury prevention - reduces injury risk
                injuryPrevention: -10,
                // Off-season gains - summer workout effectiveness
                offseasonGains: -12,
                // Recruit impression - impact on visiting recruits
                recruitImpression: -15,
                // Player durability - in-game fatigue resistance
                durability: -8,
                // Weight gain potential - for linemen bulking
                weightGain: -5
            },

            // Development multipliers
            strengthMultiplier: 0.85,
            conditioningMultiplier: 0.88,

            // Asset
            asset: 'weight-room-tier1.png',

            // Upgrade info
            upgradeCost: 40000,
            upgradeRequirements: {
                minPrestige: 20,
                minWins: 5,
                constructionWeeks: 3
            }
        },

        2: {
            name: 'Modest',
            description: 'Basic equipment in working order, organized space, adequate lighting',
            capacity: 25,
            features: ['working_dumbbells', 'bench_stations', 'squat_rack', 'basic_cardio', 'wall_mirrors', 'water_fountain'],

            bonuses: {
                strengthDev: -3,
                conditioningDev: -2,
                speedDev: -2,
                injuryPrevention: -4,
                offseasonGains: -5,
                recruitImpression: -8,
                durability: -3,
                weightGain: -2
            },

            strengthMultiplier: 0.94,
            conditioningMultiplier: 0.95,
            asset: 'weight-room-tier2.png',

            upgradeCost: 120000,
            upgradeRequirements: {
                minPrestige: 35,
                minWins: 20,
                constructionWeeks: 5
            }
        },

        3: {
            name: 'Standard',
            description: 'Full equipment selection, multiple stations, proper ventilation and climate control',
            capacity: 35,
            features: ['full_dumbbell_rack', 'multiple_benches', 'squat_racks', 'cable_machines', 'cardio_section', 'mirrors', 'ac_heating', 'sound_system', 'hydration_station'],

            bonuses: {
                strengthDev: 3,
                conditioningDev: 3,
                speedDev: 2,
                injuryPrevention: 2,
                offseasonGains: 3,
                recruitImpression: 0,
                durability: 3,
                weightGain: 2
            },

            strengthMultiplier: 1.03,
            conditioningMultiplier: 1.03,
            asset: 'weight-room-tier3.png',

            upgradeCost: 300000,
            upgradeRequirements: {
                minPrestige: 50,
                minWins: 45,
                playoffAppearances: 2,
                constructionWeeks: 7
            }
        },

        4: {
            name: 'Premium',
            description: 'Commercial-grade equipment, Olympic platforms, dedicated cardio and agility zones',
            capacity: 50,
            features: ['commercial_equipment', 'olympic_platforms', 'bumper_plates', 'turf_area', 'sled_track', 'agility_zone', 'multiple_tvs', 'premium_cardio', 'supplement_station', 'personal_lockers'],

            bonuses: {
                strengthDev: 6,
                conditioningDev: 6,
                speedDev: 5,
                injuryPrevention: 5,
                offseasonGains: 8,
                recruitImpression: 10,
                durability: 6,
                weightGain: 5
            },

            strengthMultiplier: 1.08,
            conditioningMultiplier: 1.08,
            asset: 'weight-room-tier4.png',

            upgradeCost: 750000,
            upgradeRequirements: {
                minPrestige: 65,
                minWins: 80,
                playoffAppearances: 5,
                stateChampionships: 1,
                constructionWeeks: 9
            }
        },

        5: {
            name: 'Elite',
            description: 'NFL-caliber facility with every piece of equipment imaginable, recovery bays, and performance tracking',
            capacity: 70,
            features: ['nfl_grade_equipment', 'competition_platforms', 'calibrated_plates', 'full_turf_area', 'versa_climbers', 'assault_bikes', 'rowing_machines', 'performance_tracking', 'body_composition_scanner', 'nutrition_bar', 'personal_screens', 'climate_zones', 'recovery_corner'],

            bonuses: {
                strengthDev: 10,
                conditioningDev: 10,
                speedDev: 8,
                injuryPrevention: 10,
                offseasonGains: 15,
                recruitImpression: 20,
                durability: 10,
                weightGain: 8
            },

            strengthMultiplier: 1.15,
            conditioningMultiplier: 1.15,
            asset: 'weight-room-tier5.png',

            // Max tier - no upgrade
            upgradeCost: null,
            upgradeRequirements: null
        }
    },

    // ===========================================
    // BONUS DESCRIPTIONS (for UI display)
    // ===========================================
    bonusDescriptions: {
        strengthDev: {
            name: 'Strength Dev',
            icon: 'fas fa-dumbbell',
            description: 'How quickly players develop strength attributes',
            affects: ['strength', 'blocking', 'tackling', 'power']
        },
        conditioningDev: {
            name: 'Conditioning',
            icon: 'fas fa-heartbeat',
            description: 'Stamina and endurance development rate',
            affects: ['stamina', 'endurance', 'fourth_quarter']
        },
        speedDev: {
            name: 'Speed Training',
            icon: 'fas fa-bolt',
            description: 'Speed and agility improvement rate',
            affects: ['speed', 'agility', 'acceleration']
        },
        injuryPrevention: {
            name: 'Injury Prevention',
            icon: 'fas fa-shield-alt',
            description: 'Reduces risk of injuries through proper training',
            affects: ['injury_chance', 'muscle_strains', 'durability']
        },
        offseasonGains: {
            name: 'Off-Season Gains',
            icon: 'fas fa-calendar-alt',
            description: 'Effectiveness of summer workout programs',
            affects: ['summer_development', 'preseason_readiness']
        },
        recruitImpression: {
            name: 'Recruit Impression',
            icon: 'fas fa-star',
            description: 'Impact on visiting recruits during facility tours',
            affects: ['recruit_interest', 'commitment_rate']
        },
        durability: {
            name: 'Durability',
            icon: 'fas fa-fist-raised',
            description: 'In-game fatigue resistance and physical resilience',
            affects: ['fatigue_rate', 'late_game_performance']
        },
        weightGain: {
            name: 'Weight Gain',
            icon: 'fas fa-weight',
            description: 'Ability for players to add functional mass',
            affects: ['lineman_development', 'body_composition']
        }
    },

    // ===========================================
    // HELPER FUNCTIONS
    // ===========================================

    /**
     * Get weight room tier from level (1-10 -> tier 1-5)
     */
    levelToTier(level) {
        return Math.ceil(level / 2);
    },

    /**
     * Get weight room data for a given tier
     */
    getTierData(tier) {
        return this.tiers[tier] || this.tiers[1];
    },

    /**
     * Get weight room asset path
     */
    getAsset(tier) {
        const tierData = this.getTierData(tier);
        return `assets/weight-room/${tierData.asset}`;
    },

    /**
     * Get all bonuses for a weight room tier
     */
    getBonuses(tier) {
        const tierData = this.getTierData(tier);
        return tierData.bonuses;
    },

    /**
     * Calculate player development modifier
     * @param {number} tier - Weight room tier (1-5)
     * @param {string} attribute - Which attribute is being developed
     * @returns {number} - Development multiplier
     */
    getDevelopmentModifier(tier, attribute) {
        const bonuses = this.getBonuses(tier);
        const tierData = this.getTierData(tier);

        switch (attribute) {
            case 'strength':
            case 'power':
            case 'blocking':
            case 'tackling':
                return tierData.strengthMultiplier + (bonuses.strengthDev / 100);

            case 'speed':
            case 'agility':
            case 'acceleration':
                return 1 + (bonuses.speedDev / 100);

            case 'stamina':
            case 'endurance':
                return tierData.conditioningMultiplier + (bonuses.conditioningDev / 100);

            default:
                return 1.0;
        }
    },

    /**
     * Calculate off-season development bonus
     * @param {number} tier - Weight room tier (1-5)
     * @param {number} baseGain - Base attribute gain
     * @returns {number} - Modified attribute gain
     */
    getOffseasonGain(tier, baseGain) {
        const bonuses = this.getBonuses(tier);
        const modifier = 1 + (bonuses.offseasonGains / 100);
        return Math.round(baseGain * modifier);
    },

    /**
     * Calculate injury prevention modifier
     * @param {number} tier - Weight room tier (1-5)
     * @returns {number} - Injury chance modifier (negative = fewer injuries)
     */
    getInjuryModifier(tier) {
        const bonuses = this.getBonuses(tier);
        return bonuses.injuryPrevention;
    },

    /**
     * Calculate fatigue resistance
     * @param {number} tier - Weight room tier (1-5)
     * @returns {number} - Fatigue resistance modifier
     */
    getFatigueResistance(tier) {
        const bonuses = this.getBonuses(tier);
        return bonuses.durability;
    },

    /**
     * Calculate recruit visit impact
     * @param {number} tier - Weight room tier (1-5)
     * @param {number} recruitStars - Recruit's star rating (1-5)
     * @returns {number} - Interest modifier
     */
    getRecruitVisitImpact(tier, recruitStars) {
        const bonuses = this.getBonuses(tier);

        // Higher star recruits have higher expectations
        const expectationPenalty = (recruitStars - 3) * 4;

        return bonuses.recruitImpression - expectationPenalty;
    },

    /**
     * Calculate lineman weight gain potential
     * @param {number} tier - Weight room tier (1-5)
     * @param {number} baseGain - Base weight gain in lbs
     * @returns {number} - Modified weight gain
     */
    getWeightGainPotential(tier, baseGain) {
        const bonuses = this.getBonuses(tier);
        const modifier = 1 + (bonuses.weightGain / 100);
        return Math.round(baseGain * modifier);
    },

    /**
     * Check if team can upgrade weight room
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
     * Get complete weight room info for display
     */
    getWeightRoomInfo(level) {
        const tier = this.levelToTier(level);
        const tierData = this.getTierData(tier);

        return {
            level,
            tier,
            tierName: tierData.name,
            description: tierData.description,
            capacity: tierData.capacity,
            features: tierData.features,
            bonuses: tierData.bonuses,
            strengthMultiplier: tierData.strengthMultiplier,
            conditioningMultiplier: tierData.conditioningMultiplier,
            asset: tierData.asset,
            assetPath: `assets/weight-room/${tierData.asset}`,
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
    window.WEIGHT_ROOM_CONFIG = WEIGHT_ROOM_CONFIG;
    console.log(`[Weight Room Config] v${WEIGHT_ROOM_CONFIG.version} loaded`);
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = WEIGHT_ROOM_CONFIG;
}
