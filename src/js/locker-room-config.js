/**
 * High School Football Sim - Locker Room Configuration
 * Defines locker room tiers, bonuses, and gameplay advantages
 *
 * Locker room quality affects:
 * - Player morale and team chemistry
 * - Pregame preparation and focus
 * - Halftime recovery and adjustments
 * - Injury recovery and player durability
 * - Team unity and leadership development
 */

const LOCKER_ROOM_CONFIG = {
    version: '1.0',

    // ===========================================
    // TIER DEFINITIONS
    // ===========================================
    tiers: {
        1: {
            name: 'Basic',
            description: 'Concrete floors, rusty lockers, exposed pipes, single shower area',
            capacity: 40,
            features: ['metal_lockers', 'wooden_benches', 'single_shower', 'chalkboard', 'bare_bulbs'],

            // Gameplay bonuses (negative = penalty, 0 = neutral, positive = bonus)
            bonuses: {
                // Team morale - overall team spirit
                teamMorale: -8,
                // Chemistry - how well players work together
                teamChemistry: -5,
                // Pregame focus - mental preparation
                pregameFocus: -6,
                // Halftime recovery - physical and mental reset
                halftimeRecovery: -8,
                // Injury prevention - player durability
                injuryPrevention: -5,
                // Leadership development - captain effectiveness
                leadershipDev: -4,
                // Recruit impression - impact on visiting recruits
                recruitImpression: -15,
                // Player retention - keeping players from transferring
                playerRetention: -8
            },

            // Recovery and preparation multipliers
            staminaRecoveryRate: 0.85,
            injuryRecoveryBonus: -10,

            // Asset
            asset: 'locker-room-tier1.png',

            // Upgrade info
            upgradeCost: 50000,
            upgradeRequirements: {
                minPrestige: 20,
                minWins: 8,
                constructionWeeks: 3
            }
        },

        2: {
            name: 'Modest',
            description: 'Painted lockers, tile floors, basic amenities, team photos on walls',
            capacity: 50,
            features: ['painted_lockers', 'tile_floor', 'multiple_showers', 'whiteboard', 'team_photos', 'basic_ventilation'],

            bonuses: {
                teamMorale: -3,
                teamChemistry: -2,
                pregameFocus: -2,
                halftimeRecovery: -3,
                injuryPrevention: -2,
                leadershipDev: 0,
                recruitImpression: -8,
                playerRetention: -3
            },

            staminaRecoveryRate: 0.92,
            injuryRecoveryBonus: -5,
            asset: 'locker-room-tier2.png',

            upgradeCost: 150000,
            upgradeRequirements: {
                minPrestige: 35,
                minWins: 25,
                constructionWeeks: 5
            }
        },

        3: {
            name: 'Standard',
            description: 'Individual lockers with nameplates, carpet areas, flat screen TV, trophy display',
            capacity: 60,
            features: ['individual_lockers', 'nameplates', 'carpet_areas', 'flat_screen_tv', 'trophy_case', 'ac_heating', 'speaker_system'],

            bonuses: {
                teamMorale: 3,
                teamChemistry: 3,
                pregameFocus: 2,
                halftimeRecovery: 3,
                injuryPrevention: 2,
                leadershipDev: 3,
                recruitImpression: 0,
                playerRetention: 2
            },

            staminaRecoveryRate: 1.0,
            injuryRecoveryBonus: 0,
            asset: 'locker-room-tier3.png',

            upgradeCost: 400000,
            upgradeRequirements: {
                minPrestige: 50,
                minWins: 50,
                playoffAppearances: 2,
                constructionWeeks: 7
            }
        },

        4: {
            name: 'Premium',
            description: 'Custom wooden lockers, LED lighting, multiple screens, player lounge area',
            capacity: 70,
            features: ['custom_wooden_lockers', 'led_lighting', 'multi_screens', 'player_lounge', 'premium_carpet', 'surround_sound', 'climate_control', 'hydration_station'],

            bonuses: {
                teamMorale: 6,
                teamChemistry: 6,
                pregameFocus: 5,
                halftimeRecovery: 6,
                injuryPrevention: 4,
                leadershipDev: 5,
                recruitImpression: 8,
                playerRetention: 6
            },

            staminaRecoveryRate: 1.08,
            injuryRecoveryBonus: 5,
            asset: 'locker-room-tier4.png',

            upgradeCost: 900000,
            upgradeRequirements: {
                minPrestige: 65,
                minWins: 100,
                playoffAppearances: 6,
                stateChampionships: 1,
                constructionWeeks: 9
            }
        },

        5: {
            name: 'Elite',
            description: 'NFL-caliber facility, individual pods, recovery bays, media room, executive finishes',
            capacity: 85,
            features: ['individual_pods', 'recovery_bays', 'media_room', 'executive_finishes', 'smart_lockers', 'personal_screens', 'massage_chairs', 'cryo_chamber', 'nutrition_bar', 'steam_room'],

            bonuses: {
                teamMorale: 10,
                teamChemistry: 10,
                pregameFocus: 8,
                halftimeRecovery: 10,
                injuryPrevention: 8,
                leadershipDev: 8,
                recruitImpression: 18,
                playerRetention: 12
            },

            staminaRecoveryRate: 1.15,
            injuryRecoveryBonus: 12,
            asset: 'locker-room-tier5.png',

            // Max tier - no upgrade
            upgradeCost: null,
            upgradeRequirements: null
        }
    },

    // ===========================================
    // BONUS DESCRIPTIONS (for UI display)
    // ===========================================
    bonusDescriptions: {
        teamMorale: {
            name: 'Team Morale',
            icon: 'fas fa-heart',
            description: 'Overall team spirit and motivation',
            affects: ['performance', 'effort', 'resilience']
        },
        teamChemistry: {
            name: 'Team Chemistry',
            icon: 'fas fa-users',
            description: 'How well players work together on and off the field',
            affects: ['coordination', 'communication', 'trust']
        },
        pregameFocus: {
            name: 'Pregame Focus',
            icon: 'fas fa-crosshairs',
            description: 'Mental preparation and concentration before games',
            affects: ['first_quarter', 'early_execution', 'penalties']
        },
        halftimeRecovery: {
            name: 'Halftime Recovery',
            icon: 'fas fa-battery-half',
            description: 'Physical and mental reset during halftime',
            affects: ['second_half_stamina', 'adjustments', 'focus']
        },
        injuryPrevention: {
            name: 'Injury Prevention',
            icon: 'fas fa-shield-alt',
            description: 'Reduces injury risk through better facilities',
            affects: ['durability', 'recovery_time', 'player_availability']
        },
        leadershipDev: {
            name: 'Leadership Development',
            icon: 'fas fa-crown',
            description: 'Environment for developing team leaders',
            affects: ['captain_effectiveness', 'mentoring', 'team_culture']
        },
        recruitImpression: {
            name: 'Recruit Impression',
            icon: 'fas fa-star',
            description: 'Impact on visiting recruits during tours',
            affects: ['recruit_interest', 'commitment_rate', 'visit_success']
        },
        playerRetention: {
            name: 'Player Retention',
            icon: 'fas fa-handshake',
            description: 'Keeping players happy and preventing transfers',
            affects: ['transfer_rate', 'player_satisfaction', 'loyalty']
        }
    },

    // ===========================================
    // HELPER FUNCTIONS
    // ===========================================

    /**
     * Get locker room tier from level (1-10 -> tier 1-5)
     */
    levelToTier(level) {
        return Math.ceil(level / 2);
    },

    /**
     * Get locker room data for a given tier
     */
    getTierData(tier) {
        return this.tiers[tier] || this.tiers[1];
    },

    /**
     * Get locker room asset path
     */
    getAsset(tier) {
        const tierData = this.getTierData(tier);
        return `assets/locker-room/${tierData.asset}`;
    },

    /**
     * Get all bonuses for a locker room tier
     */
    getBonuses(tier) {
        const tierData = this.getTierData(tier);
        return tierData.bonuses;
    },

    /**
     * Calculate pregame advantage based on locker room
     * @param {number} tier - Locker room tier (1-5)
     * @param {boolean} isHome - Whether playing at home
     * @returns {object} - Pregame modifiers
     */
    getPregameModifiers(tier, isHome = true) {
        const bonuses = this.getBonuses(tier);
        const tierData = this.getTierData(tier);

        // Home teams get full benefit, away teams get reduced
        const multiplier = isHome ? 1.0 : 0.3;

        return {
            morale: bonuses.teamMorale * multiplier,
            focus: bonuses.pregameFocus * multiplier,
            chemistry: bonuses.teamChemistry * multiplier,
            firstQuarterBonus: (bonuses.pregameFocus + bonuses.teamMorale) / 4 * multiplier
        };
    },

    /**
     * Calculate halftime recovery bonus
     * @param {number} tier - Locker room tier (1-5)
     * @param {boolean} isHome - Whether playing at home
     * @returns {object} - Halftime recovery modifiers
     */
    getHalftimeModifiers(tier, isHome = true) {
        const bonuses = this.getBonuses(tier);
        const tierData = this.getTierData(tier);

        const multiplier = isHome ? 1.0 : 0.25;

        return {
            staminaRecovery: tierData.staminaRecoveryRate * (isHome ? 1.0 : 0.9),
            adjustmentBonus: bonuses.halftimeRecovery * multiplier,
            moraleBoost: bonuses.teamMorale / 2 * multiplier,
            secondHalfBonus: bonuses.halftimeRecovery / 2 * multiplier
        };
    },

    /**
     * Calculate injury modifier
     * @param {number} tier - Locker room tier (1-5)
     * @returns {number} - Injury chance modifier (negative = less injuries)
     */
    getInjuryModifier(tier) {
        const bonuses = this.getBonuses(tier);
        return bonuses.injuryPrevention;
    },

    /**
     * Calculate recruit visit impact
     * @param {number} tier - Locker room tier (1-5)
     * @param {number} recruitStars - Recruit's star rating (1-5)
     * @returns {number} - Interest modifier
     */
    getRecruitVisitImpact(tier, recruitStars) {
        const bonuses = this.getBonuses(tier);

        // Higher star recruits have higher expectations
        const expectationPenalty = (recruitStars - 3) * 3;

        return bonuses.recruitImpression - expectationPenalty;
    },

    /**
     * Calculate player retention modifier
     * @param {number} tier - Locker room tier (1-5)
     * @param {number} playerOverall - Player's overall rating
     * @returns {number} - Transfer risk modifier (positive = less likely to transfer)
     */
    getRetentionModifier(tier, playerOverall) {
        const bonuses = this.getBonuses(tier);

        // Better players have higher expectations
        const expectationPenalty = playerOverall > 80 ? (playerOverall - 80) / 2 : 0;

        return bonuses.playerRetention - expectationPenalty;
    },

    /**
     * Check if team can upgrade locker room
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
     * Get complete locker room info for display
     */
    getLockerRoomInfo(level) {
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
            staminaRecoveryRate: tierData.staminaRecoveryRate,
            injuryRecoveryBonus: tierData.injuryRecoveryBonus,
            asset: tierData.asset,
            assetPath: `assets/locker-room/${tierData.asset}`,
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
    window.LOCKER_ROOM_CONFIG = LOCKER_ROOM_CONFIG;
    console.log(`[Locker Room Config] v${LOCKER_ROOM_CONFIG.version} loaded`);
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = LOCKER_ROOM_CONFIG;
}
