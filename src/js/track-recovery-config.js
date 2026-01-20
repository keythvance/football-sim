/**
 * High School Football Sim - Track / Recovery Configuration
 * Defines track and training room tiers, bonuses, and gameplay advantages
 *
 * Track/Recovery facility affects:
 * - Injury recovery speed
 * - In-game and weekly fatigue recovery
 * - Player availability (fewer games missed)
 * - Speed and conditioning development
 * - Recruiting appeal
 */

const TRACK_RECOVERY_CONFIG = {
    version: '1.0',

    // ===========================================
    // TIER DEFINITIONS
    // ===========================================
    tiers: {
        1: {
            name: 'Basic',
            description: 'Old training room with basic supplies, weathered outdoor track',
            capacity: 10,
            features: ['single_treatment_table', 'basic_ice_cooler', 'athletic_tape', 'old_whirlpool', 'cracked_track'],

            // Gameplay bonuses (negative = penalty, 0 = neutral, positive = bonus)
            bonuses: {
                // Injury recovery - how fast injured players heal
                injuryRecovery: -12,
                // Fatigue recovery - in-game stamina restoration
                fatigueRecovery: -8,
                // Weekly recovery - between-game rest effectiveness
                weeklyRecovery: -10,
                // Player availability - reducing games missed
                availability: -8,
                // Speed development - track training effectiveness
                speedDev: -6,
                // Conditioning development
                conditioningDev: -5,
                // Recruit impression
                recruitImpression: -12,
                // Trainer effectiveness
                trainerBonus: -10
            },

            // Recovery multipliers
            injuryHealingRate: 0.80,
            staminaRecoveryRate: 0.85,

            // Asset
            asset: 'track-recovery-tier1.png',

            // Upgrade info
            upgradeCost: 45000,
            upgradeRequirements: {
                minPrestige: 20,
                minWins: 6,
                constructionWeeks: 4
            }
        },

        2: {
            name: 'Modest',
            description: 'Functional training room with proper supplies, maintained track',
            capacity: 18,
            features: ['two_treatment_tables', 'ice_machine', 'tape_station', 'whirlpool_tub', 'functional_track', 'water_fountain'],

            bonuses: {
                injuryRecovery: -5,
                fatigueRecovery: -3,
                weeklyRecovery: -4,
                availability: -3,
                speedDev: -2,
                conditioningDev: -2,
                recruitImpression: -6,
                trainerBonus: -4
            },

            injuryHealingRate: 0.92,
            staminaRecoveryRate: 0.94,
            asset: 'track-recovery-tier2.png',

            upgradeCost: 130000,
            upgradeRequirements: {
                minPrestige: 35,
                minWins: 22,
                constructionWeeks: 5
            }
        },

        3: {
            name: 'Standard',
            description: 'Well-equipped training room with hydrotherapy, quality 8-lane track',
            capacity: 28,
            features: ['four_treatment_tables', 'commercial_ice_machine', 'hot_cold_tubs', 'e_stim_machine', 'ultrasound', 'quality_track', 'timing_system'],

            bonuses: {
                injuryRecovery: 3,
                fatigueRecovery: 3,
                weeklyRecovery: 4,
                availability: 3,
                speedDev: 3,
                conditioningDev: 3,
                recruitImpression: 2,
                trainerBonus: 3
            },

            injuryHealingRate: 1.05,
            staminaRecoveryRate: 1.05,
            asset: 'track-recovery-tier3.png',

            upgradeCost: 320000,
            upgradeRequirements: {
                minPrestige: 50,
                minWins: 48,
                playoffAppearances: 3,
                constructionWeeks: 7
            }
        },

        4: {
            name: 'Premium',
            description: 'Professional training facility with compression therapy, elite track complex',
            capacity: 40,
            features: ['six_treatment_tables', 'normatec_boots', 'contrast_therapy', 'professional_equipment', 'elite_track', 'electronic_timing', 'video_analysis'],

            bonuses: {
                injuryRecovery: 7,
                fatigueRecovery: 6,
                weeklyRecovery: 7,
                availability: 6,
                speedDev: 6,
                conditioningDev: 5,
                recruitImpression: 10,
                trainerBonus: 7
            },

            injuryHealingRate: 1.12,
            staminaRecoveryRate: 1.10,
            asset: 'track-recovery-tier4.png',

            upgradeCost: 780000,
            upgradeRequirements: {
                minPrestige: 65,
                minWins: 85,
                playoffAppearances: 6,
                stateChampionships: 1,
                constructionWeeks: 9
            }
        },

        5: {
            name: 'Elite',
            description: 'NFL-caliber facility with cryotherapy, Olympic-quality track',
            capacity: 55,
            features: ['ten_treatment_tables', 'cryotherapy_chamber', 'hyperbaric_chamber', 'full_hydrotherapy_suite', 'anti_gravity_treadmill', 'olympic_track', 'sports_science_lab'],

            bonuses: {
                injuryRecovery: 12,
                fatigueRecovery: 10,
                weeklyRecovery: 12,
                availability: 10,
                speedDev: 10,
                conditioningDev: 8,
                recruitImpression: 18,
                trainerBonus: 12
            },

            injuryHealingRate: 1.20,
            staminaRecoveryRate: 1.18,
            asset: 'track-recovery-tier5.png',

            // Max tier - no upgrade
            upgradeCost: null,
            upgradeRequirements: null
        }
    },

    // ===========================================
    // BONUS DESCRIPTIONS (for UI display)
    // ===========================================
    bonusDescriptions: {
        injuryRecovery: {
            name: 'Injury Recovery',
            icon: 'fas fa-band-aid',
            description: 'How quickly injured players return to action',
            affects: ['recovery_time', 'healing_rate']
        },
        fatigueRecovery: {
            name: 'Fatigue Recovery',
            icon: 'fas fa-battery-half',
            description: 'In-game stamina restoration rate',
            affects: ['halftime_recovery', 'timeout_rest']
        },
        weeklyRecovery: {
            name: 'Weekly Recovery',
            icon: 'fas fa-calendar-check',
            description: 'Between-game rest and recuperation',
            affects: ['week_to_week', 'soreness']
        },
        availability: {
            name: 'Availability',
            icon: 'fas fa-user-check',
            description: 'Keeps players healthy and reduces games missed',
            affects: ['games_missed', 'injury_prevention']
        },
        speedDev: {
            name: 'Speed Training',
            icon: 'fas fa-bolt',
            description: 'Track training improves speed development',
            affects: ['speed', 'acceleration']
        },
        conditioningDev: {
            name: 'Conditioning',
            icon: 'fas fa-running',
            description: 'Track work improves endurance',
            affects: ['stamina', 'endurance']
        },
        recruitImpression: {
            name: 'Recruit Impression',
            icon: 'fas fa-star',
            description: 'Impact on visiting recruits',
            affects: ['recruit_interest', 'commitment_rate']
        },
        trainerBonus: {
            name: 'Trainer Effectiveness',
            icon: 'fas fa-user-md',
            description: 'Athletic trainer capability boost',
            affects: ['diagnosis', 'treatment_quality']
        }
    },

    // ===========================================
    // HELPER FUNCTIONS
    // ===========================================

    levelToTier(level) {
        return Math.ceil(level / 2);
    },

    getTierData(tier) {
        return this.tiers[tier] || this.tiers[1];
    },

    getAsset(tier) {
        const tierData = this.getTierData(tier);
        return `assets/track-recovery/${tierData.asset}`;
    },

    getBonuses(tier) {
        const tierData = this.getTierData(tier);
        return tierData.bonuses;
    },

    /**
     * Calculate injury recovery time modifier
     * @param {number} tier - Facility tier (1-5)
     * @param {number} baseWeeks - Base injury recovery time in weeks
     * @returns {number} - Modified recovery time
     */
    getInjuryRecoveryTime(tier, baseWeeks) {
        const tierData = this.getTierData(tier);
        return Math.max(1, Math.round(baseWeeks / tierData.injuryHealingRate));
    },

    /**
     * Calculate halftime stamina recovery
     * @param {number} tier - Facility tier (1-5)
     * @param {number} currentStamina - Player's current stamina (0-100)
     * @returns {number} - Stamina after halftime recovery
     */
    getHalftimeRecovery(tier, currentStamina) {
        const tierData = this.getTierData(tier);
        const bonuses = tierData.bonuses;
        const baseRecovery = 25; // Base stamina recovery at halftime
        const modifiedRecovery = baseRecovery * tierData.staminaRecoveryRate;
        return Math.min(100, currentStamina + modifiedRecovery);
    },

    /**
     * Calculate weekly availability chance
     * @param {number} tier - Facility tier (1-5)
     * @param {string} injuryStatus - Player's injury status
     * @returns {number} - Chance player is available (0-100)
     */
    getAvailabilityChance(tier, injuryStatus) {
        const bonuses = this.getBonuses(tier);

        let baseChance = 100;
        if (injuryStatus === 'questionable') baseChance = 50;
        else if (injuryStatus === 'doubtful') baseChance = 25;
        else if (injuryStatus === 'out') baseChance = 0;

        return Math.min(100, baseChance + bonuses.availability);
    },

    /**
     * Get recruit visit impact
     */
    getRecruitVisitImpact(tier, recruitStars) {
        const bonuses = this.getBonuses(tier);
        const expectationPenalty = (recruitStars - 3) * 3;
        return bonuses.recruitImpression - expectationPenalty;
    },

    /**
     * Check upgrade requirements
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
     * Get complete facility info for display
     */
    getTrackRecoveryInfo(level) {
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
            injuryHealingRate: tierData.injuryHealingRate,
            staminaRecoveryRate: tierData.staminaRecoveryRate,
            asset: tierData.asset,
            assetPath: `assets/track-recovery/${tierData.asset}`,
            upgradeCost: tierData.upgradeCost,
            upgradeRequirements: tierData.upgradeRequirements
        };
    },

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
    window.TRACK_RECOVERY_CONFIG = TRACK_RECOVERY_CONFIG;
    console.log(`[Track/Recovery Config] v${TRACK_RECOVERY_CONFIG.version} loaded`);
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = TRACK_RECOVERY_CONFIG;
}
