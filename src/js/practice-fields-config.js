/**
 * High School Football Sim - Practice Fields Configuration
 * Defines practice field tiers, bonuses, and gameplay advantages
 *
 * Practice fields affect:
 * - Player development rate
 * - Injury prevention during practice
 * - Practice efficiency (weekly preparation)
 * - Scheme installation speed
 * - Conditioning development
 * - Recruiting impression
 */

const PRACTICE_FIELDS_CONFIG = {
    version: '1.0',

    // ===========================================
    // TIER DEFINITIONS
    // ===========================================
    tiers: {
        1: {
            name: 'Basic',
            description: 'Patchy grass field with rusty equipment, small stadium visible',
            capacity: 30,
            features: ['patchy_grass', 'rusty_sled', 'old_dummies', 'basic_cones', 'single_water_cooler'],

            // Gameplay bonuses (negative = penalty, 0 = neutral, positive = bonus)
            bonuses: {
                // Player development - how fast skills improve
                playerDev: -10,
                // Injury prevention during practice
                practiceInjuryPrev: -12,
                // Practice efficiency - weekly prep quality
                practiceEfficiency: -8,
                // Scheme installation - learning plays faster
                schemeInstall: -6,
                // Conditioning development
                conditioningDev: -8,
                // Scout team quality - better game prep
                scoutTeam: -10,
                // Recruit impression
                recruitImpression: -15,
                // Coach effectiveness
                coachBonus: -8
            },

            // Development multipliers
            developmentMultiplier: 0.85,
            practiceQuality: 0.80,

            // Asset
            asset: 'practice-fields-tier1.png',

            // Upgrade info
            upgradeCost: 55000,
            upgradeRequirements: {
                minPrestige: 20,
                minWins: 8,
                constructionWeeks: 5
            }
        },

        2: {
            name: 'Modest',
            description: 'Decent grass field with working equipment, modest stadium beyond fence',
            capacity: 45,
            features: ['decent_grass', 'working_sled', 'tackling_dummies', 'cone_set', 'water_station', 'shade_tent'],

            bonuses: {
                playerDev: -4,
                practiceInjuryPrev: -5,
                practiceEfficiency: -3,
                schemeInstall: -2,
                conditioningDev: -3,
                scoutTeam: -4,
                recruitImpression: -8,
                coachBonus: -3
            },

            developmentMultiplier: 0.94,
            practiceQuality: 0.92,
            asset: 'practice-fields-tier2.png',

            upgradeCost: 150000,
            upgradeRequirements: {
                minPrestige: 35,
                minWins: 25,
                constructionWeeks: 6
            }
        },

        3: {
            name: 'Standard',
            description: 'Quality practice area with professional equipment, nice stadium visible',
            capacity: 60,
            features: ['quality_grass', 'professional_sleds', 'dummy_racks', 'agility_station', 'coaches_tower', 'hydration_station', 'covered_area'],

            bonuses: {
                playerDev: 4,
                practiceInjuryPrev: 3,
                practiceEfficiency: 4,
                schemeInstall: 3,
                conditioningDev: 4,
                scoutTeam: 3,
                recruitImpression: 2,
                coachBonus: 4
            },

            developmentMultiplier: 1.05,
            practiceQuality: 1.06,
            asset: 'practice-fields-tier3.png',

            upgradeCost: 380000,
            upgradeRequirements: {
                minPrestige: 50,
                minWins: 52,
                playoffAppearances: 3,
                constructionWeeks: 8
            }
        },

        4: {
            name: 'Premium',
            description: 'Multi-field complex with state-of-the-art equipment, impressive stadium beyond',
            capacity: 80,
            features: ['turf_field', 'smart_sleds', 'video_tower', 'gps_tracking', 'speed_gates', 'full_equipment', 'covered_sideline', 'nutrition_tent'],

            bonuses: {
                playerDev: 8,
                practiceInjuryPrev: 7,
                practiceEfficiency: 8,
                schemeInstall: 6,
                conditioningDev: 7,
                scoutTeam: 7,
                recruitImpression: 12,
                coachBonus: 8
            },

            developmentMultiplier: 1.12,
            practiceQuality: 1.12,
            asset: 'practice-fields-tier4.png',

            upgradeCost: 850000,
            upgradeRequirements: {
                minPrestige: 65,
                minWins: 90,
                playoffAppearances: 6,
                stateChampionships: 1,
                constructionWeeks: 10
            }
        },

        5: {
            name: 'Elite',
            description: 'College-caliber facility with multiple fields, elite stadium complex visible',
            capacity: 100,
            features: ['multiple_turfs', 'robotic_dummies', 'drone_footage', 'biometric_tracking', 'position_pods', 'full_video_suite', 'climate_pavilion', 'nutrition_bar'],

            bonuses: {
                playerDev: 14,
                practiceInjuryPrev: 12,
                practiceEfficiency: 14,
                schemeInstall: 10,
                conditioningDev: 12,
                scoutTeam: 12,
                recruitImpression: 20,
                coachBonus: 14
            },

            developmentMultiplier: 1.20,
            practiceQuality: 1.20,
            asset: 'practice-fields-tier5.png',

            // Max tier - no upgrade
            upgradeCost: null,
            upgradeRequirements: null
        }
    },

    // ===========================================
    // BONUS DESCRIPTIONS (for UI display)
    // ===========================================
    bonusDescriptions: {
        playerDev: {
            name: 'Player Development',
            icon: 'fas fa-chart-line',
            description: 'How quickly players improve their skills',
            affects: ['all_attributes', 'growth_rate']
        },
        practiceInjuryPrev: {
            name: 'Practice Safety',
            icon: 'fas fa-shield-alt',
            description: 'Reduces injury risk during practice',
            affects: ['practice_injuries', 'player_health']
        },
        practiceEfficiency: {
            name: 'Practice Efficiency',
            icon: 'fas fa-bullseye',
            description: 'Quality of weekly preparation',
            affects: ['game_readiness', 'execution']
        },
        schemeInstall: {
            name: 'Scheme Installation',
            icon: 'fas fa-book-open',
            description: 'Speed of learning new plays',
            affects: ['playbook_mastery', 'complexity']
        },
        conditioningDev: {
            name: 'Conditioning',
            icon: 'fas fa-running',
            description: 'Stamina and endurance development',
            affects: ['stamina', 'fourth_quarter']
        },
        scoutTeam: {
            name: 'Scout Team',
            icon: 'fas fa-binoculars',
            description: 'Quality of opponent simulation',
            affects: ['game_prep', 'opponent_tendencies']
        },
        recruitImpression: {
            name: 'Recruit Impression',
            icon: 'fas fa-star',
            description: 'Impact when recruits visit practice',
            affects: ['recruit_interest', 'commitment_rate']
        },
        coachBonus: {
            name: 'Coach Effectiveness',
            icon: 'fas fa-chalkboard-teacher',
            description: 'Coaching staff capability boost',
            affects: ['teaching', 'preparation']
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
        return `assets/practice-fields/${tierData.asset}`;
    },

    getBonuses(tier) {
        const tierData = this.getTierData(tier);
        return tierData.bonuses;
    },

    /**
     * Calculate player development modifier for practice
     * @param {number} tier - Facility tier (1-5)
     * @param {number} baseGain - Base attribute gain
     * @returns {number} - Modified attribute gain
     */
    getDevelopmentGain(tier, baseGain) {
        const tierData = this.getTierData(tier);
        return Math.round(baseGain * tierData.developmentMultiplier);
    },

    /**
     * Calculate practice injury chance modifier
     * @param {number} tier - Facility tier (1-5)
     * @returns {number} - Injury chance modifier (negative = safer)
     */
    getPracticeInjuryModifier(tier) {
        const bonuses = this.getBonuses(tier);
        return bonuses.practiceInjuryPrev;
    },

    /**
     * Calculate weekly preparation bonus
     * @param {number} tier - Facility tier (1-5)
     * @returns {object} - Preparation modifiers
     */
    getWeeklyPrepBonus(tier) {
        const bonuses = this.getBonuses(tier);
        const tierData = this.getTierData(tier);

        return {
            efficiency: bonuses.practiceEfficiency,
            schemeBonus: bonuses.schemeInstall,
            scoutingBonus: bonuses.scoutTeam,
            qualityMultiplier: tierData.practiceQuality
        };
    },

    /**
     * Get recruit visit impact
     */
    getRecruitVisitImpact(tier, recruitStars) {
        const bonuses = this.getBonuses(tier);
        const expectationPenalty = (recruitStars - 3) * 4;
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
    getPracticeFieldsInfo(level) {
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
            developmentMultiplier: tierData.developmentMultiplier,
            practiceQuality: tierData.practiceQuality,
            asset: tierData.asset,
            assetPath: `assets/practice-fields/${tierData.asset}`,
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
    window.PRACTICE_FIELDS_CONFIG = PRACTICE_FIELDS_CONFIG;
    console.log(`[Practice Fields Config] v${PRACTICE_FIELDS_CONFIG.version} loaded`);
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = PRACTICE_FIELDS_CONFIG;
}
