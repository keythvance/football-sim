/**
 * High School Football Sim - Campus Configuration
 * Defines campus tiers, bonuses, and gameplay advantages
 *
 * Campus quality affects:
 * - Recruiting appeal (attracts better recruits)
 * - Coach attraction (quality of available coaches)
 * - Booster engagement (donations, fundraising)
 * - Player morale and retention
 * - Media coverage and exposure
 * - Community support
 */

const CAMPUS_CONFIG = {
    version: '1.0',

    // ===========================================
    // TIER DEFINITIONS
    // ===========================================
    tiers: {
        1: {
            name: 'Basic',
            description: 'Run-down rural school, portable classrooms, minimal facilities',
            features: ['single_building', 'gravel_parking', 'portable_classrooms', 'basic_field'],

            // Gameplay bonuses (negative = penalty, 0 = neutral, positive = bonus)
            bonuses: {
                // Recruiting - affects quality/quantity of interested recruits
                recruitingAppeal: -15,
                // Chance to land a recruit who has multiple offers
                recruitingClose: -10,
                // Local recruiting radius bonus
                localRecruitBonus: 5,
                // Out-of-area recruiting penalty/bonus
                outOfAreaRecruit: -20,

                // Coaching - affects coach hiring
                coachAttraction: -15,
                coachRetention: -10,
                assistantQuality: -10,

                // Boosters and funding
                boosterEngagement: -20,
                fundraisingBonus: -15,
                donationChance: -10,
                boosterPatience: -5,

                // Player effects
                playerMorale: -5,
                playerRetention: -5,
                transferAppeal: -15,

                // Exposure and prestige
                mediaExposure: -20,
                prestigeGain: -10,
                communitySupport: -5
            },

            // Recruiting star limits (max star recruit interested)
            maxRecruitStars: 3,

            // Coach quality range available
            coachQualityRange: { min: 40, max: 65 },

            // Booster donation range per season
            boosterDonationRange: { min: 5000, max: 25000 },

            // Asset
            asset: 'campus-tier1.png',

            // Upgrade info
            upgradeCost: 500000,
            upgradeRequirements: {
                minPrestige: 30,
                minWins: 20,
                constructionWeeks: 52 // 1 year
            }
        },

        2: {
            name: 'Modest',
            description: 'Small-town school, basic facilities, Friday Night Lights feel',
            features: ['two_story_building', 'paved_parking', 'practice_field', 'small_gym'],

            bonuses: {
                recruitingAppeal: -5,
                recruitingClose: -5,
                localRecruitBonus: 10,
                outOfAreaRecruit: -10,

                coachAttraction: -5,
                coachRetention: 0,
                assistantQuality: -5,

                boosterEngagement: -5,
                fundraisingBonus: -5,
                donationChance: 0,
                boosterPatience: 0,

                playerMorale: 0,
                playerRetention: 0,
                transferAppeal: -5,

                mediaExposure: -10,
                prestigeGain: -5,
                communitySupport: 5
            },

            maxRecruitStars: 4,
            coachQualityRange: { min: 50, max: 72 },
            boosterDonationRange: { min: 15000, max: 75000 },
            asset: 'campus-tier2.png',

            upgradeCost: 2000000,
            upgradeRequirements: {
                minPrestige: 45,
                minWins: 50,
                playoffAppearances: 2,
                constructionWeeks: 78 // 1.5 years
            }
        },

        3: {
            name: 'Standard',
            description: 'Suburban school, good facilities, athletic complex',
            features: ['multi_building', 'large_parking', 'athletic_complex', 'field_house', 'track'],

            bonuses: {
                recruitingAppeal: 5,
                recruitingClose: 5,
                localRecruitBonus: 10,
                outOfAreaRecruit: 0,

                coachAttraction: 5,
                coachRetention: 5,
                assistantQuality: 5,

                boosterEngagement: 5,
                fundraisingBonus: 5,
                donationChance: 5,
                boosterPatience: 5,

                playerMorale: 5,
                playerRetention: 5,
                transferAppeal: 5,

                mediaExposure: 5,
                prestigeGain: 5,
                communitySupport: 10
            },

            maxRecruitStars: 4,
            coachQualityRange: { min: 55, max: 80 },
            boosterDonationRange: { min: 50000, max: 200000 },
            asset: 'campus-tier3.png',

            upgradeCost: 5000000,
            upgradeRequirements: {
                minPrestige: 60,
                minWins: 100,
                playoffAppearances: 5,
                stateChampionships: 1,
                constructionWeeks: 104 // 2 years
            }
        },

        4: {
            name: 'Premium',
            description: 'Wealthy suburban school, modern architecture, excellent facilities',
            features: ['modern_campus', 'expansive_parking', 'indoor_facility', 'multiple_fields', 'aquatic_center'],

            bonuses: {
                recruitingAppeal: 12,
                recruitingClose: 10,
                localRecruitBonus: 15,
                outOfAreaRecruit: 10,

                coachAttraction: 12,
                coachRetention: 10,
                assistantQuality: 10,

                boosterEngagement: 15,
                fundraisingBonus: 12,
                donationChance: 10,
                boosterPatience: 10,

                playerMorale: 10,
                playerRetention: 10,
                transferAppeal: 12,

                mediaExposure: 12,
                prestigeGain: 10,
                communitySupport: 15
            },

            maxRecruitStars: 5,
            coachQualityRange: { min: 65, max: 88 },
            boosterDonationRange: { min: 150000, max: 500000 },
            asset: 'campus-tier4.png',

            upgradeCost: 15000000,
            upgradeRequirements: {
                minPrestige: 75,
                minWins: 200,
                playoffAppearances: 10,
                stateChampionships: 2,
                constructionWeeks: 130 // 2.5 years
            }
        },

        5: {
            name: 'Elite',
            description: 'Private prep or top public school, college-level facilities',
            features: ['collegiate_campus', 'premium_everything', 'football_ops_building', 'indoor_practice', 'sports_medicine'],

            bonuses: {
                recruitingAppeal: 20,
                recruitingClose: 18,
                localRecruitBonus: 20,
                outOfAreaRecruit: 20,

                coachAttraction: 20,
                coachRetention: 18,
                assistantQuality: 15,

                boosterEngagement: 25,
                fundraisingBonus: 20,
                donationChance: 18,
                boosterPatience: 15,

                playerMorale: 15,
                playerRetention: 15,
                transferAppeal: 20,

                mediaExposure: 20,
                prestigeGain: 18,
                communitySupport: 20
            },

            maxRecruitStars: 5,
            coachQualityRange: { min: 75, max: 99 },
            boosterDonationRange: { min: 500000, max: 2000000 },
            asset: 'campus-tier5.png',

            // Max tier - no upgrade
            upgradeCost: null,
            upgradeRequirements: null
        }
    },

    // ===========================================
    // BONUS DESCRIPTIONS (for UI display)
    // ===========================================
    bonusDescriptions: {
        recruitingAppeal: {
            name: 'Recruiting Appeal',
            icon: 'fas fa-user-plus',
            description: 'How attractive your school is to potential recruits',
            category: 'recruiting'
        },
        recruitingClose: {
            name: 'Recruiting Close Rate',
            icon: 'fas fa-handshake',
            description: 'Ability to land recruits with multiple offers',
            category: 'recruiting'
        },
        localRecruitBonus: {
            name: 'Local Recruiting',
            icon: 'fas fa-map-marker-alt',
            description: 'Bonus when recruiting players from your area',
            category: 'recruiting'
        },
        outOfAreaRecruit: {
            name: 'Out-of-Area Recruiting',
            icon: 'fas fa-plane',
            description: 'Ability to attract recruits from outside your region',
            category: 'recruiting'
        },
        coachAttraction: {
            name: 'Coach Attraction',
            icon: 'fas fa-user-tie',
            description: 'Quality of coaches interested in your program',
            category: 'coaching'
        },
        coachRetention: {
            name: 'Coach Retention',
            icon: 'fas fa-anchor',
            description: 'Likelihood of keeping successful coaches',
            category: 'coaching'
        },
        assistantQuality: {
            name: 'Assistant Quality',
            icon: 'fas fa-users',
            description: 'Quality of assistant coaches available',
            category: 'coaching'
        },
        boosterEngagement: {
            name: 'Booster Engagement',
            icon: 'fas fa-hand-holding-usd',
            description: 'How active and involved your boosters are',
            category: 'boosters'
        },
        fundraisingBonus: {
            name: 'Fundraising Success',
            icon: 'fas fa-donate',
            description: 'Effectiveness of fundraising campaigns',
            category: 'boosters'
        },
        donationChance: {
            name: 'Donation Likelihood',
            icon: 'fas fa-gift',
            description: 'Chance of receiving unsolicited donations',
            category: 'boosters'
        },
        boosterPatience: {
            name: 'Booster Patience',
            icon: 'fas fa-hourglass-half',
            description: 'How patient boosters are during losing seasons',
            category: 'boosters'
        },
        playerMorale: {
            name: 'Player Morale',
            icon: 'fas fa-smile',
            description: 'Overall team happiness and motivation',
            category: 'players'
        },
        playerRetention: {
            name: 'Player Retention',
            icon: 'fas fa-user-check',
            description: 'Likelihood of players staying vs. transferring',
            category: 'players'
        },
        transferAppeal: {
            name: 'Transfer Appeal',
            icon: 'fas fa-exchange-alt',
            description: 'Attractiveness to potential transfer students',
            category: 'players'
        },
        mediaExposure: {
            name: 'Media Exposure',
            icon: 'fas fa-tv',
            description: 'Amount of media coverage and attention',
            category: 'exposure'
        },
        prestigeGain: {
            name: 'Prestige Growth',
            icon: 'fas fa-chart-line',
            description: 'Rate of prestige increase from wins',
            category: 'exposure'
        },
        communitySupport: {
            name: 'Community Support',
            icon: 'fas fa-heart',
            description: 'Local community engagement and support',
            category: 'exposure'
        }
    },

    // ===========================================
    // HELPER FUNCTIONS
    // ===========================================

    /**
     * Get campus tier from level (1-10 -> tier 1-5)
     */
    levelToTier(level) {
        return Math.ceil(level / 2);
    },

    /**
     * Get campus data for a given tier
     */
    getTierData(tier) {
        return this.tiers[tier] || this.tiers[1];
    },

    /**
     * Get campus asset path
     */
    getAsset(tier) {
        const tierData = this.getTierData(tier);
        return `assets/campus/${tierData.asset}`;
    },

    /**
     * Get all bonuses for a campus tier
     */
    getBonuses(tier) {
        const tierData = this.getTierData(tier);
        return tierData.bonuses;
    },

    /**
     * Calculate recruiting modifier
     * @param {number} tier - Campus tier
     * @param {object} recruit - Recruit object
     * @param {boolean} isLocal - Whether recruit is local
     * @returns {number} - Modifier percentage
     */
    getRecruitingModifier(tier, recruit, isLocal = false) {
        const bonuses = this.getBonuses(tier);
        let modifier = bonuses.recruitingAppeal;

        if (isLocal) {
            modifier += bonuses.localRecruitBonus;
        } else {
            modifier += bonuses.outOfAreaRecruit;
        }

        // Check star rating limit
        const tierData = this.getTierData(tier);
        if (recruit && recruit.stars > tierData.maxRecruitStars) {
            modifier -= (recruit.stars - tierData.maxRecruitStars) * 15;
        }

        return modifier;
    },

    /**
     * Calculate coach hiring modifier
     * @param {number} tier - Campus tier
     * @param {object} coach - Coach object
     * @returns {object} - Modifier info
     */
    getCoachingModifier(tier, coach = null) {
        const bonuses = this.getBonuses(tier);
        const tierData = this.getTierData(tier);

        return {
            attraction: bonuses.coachAttraction,
            retention: bonuses.coachRetention,
            assistantQuality: bonuses.assistantQuality,
            qualityRange: tierData.coachQualityRange
        };
    },

    /**
     * Calculate booster donation
     * @param {number} tier - Campus tier
     * @param {number} wins - Season wins
     * @param {boolean} madePlayoffs - Made playoffs
     * @returns {number} - Donation amount
     */
    calculateBoosterDonation(tier, wins = 0, madePlayoffs = false) {
        const bonuses = this.getBonuses(tier);
        const tierData = this.getTierData(tier);
        const range = tierData.boosterDonationRange;

        // Base donation
        let baseDonation = range.min + Math.random() * (range.max - range.min);

        // Modify by engagement
        baseDonation *= (1 + bonuses.boosterEngagement / 100);

        // Bonus for wins
        baseDonation *= (1 + wins * 0.03);

        // Playoff bonus
        if (madePlayoffs) {
            baseDonation *= 1.5;
        }

        return Math.round(baseDonation);
    },

    /**
     * Get player morale modifier
     * @param {number} tier - Campus tier
     * @returns {object} - Morale modifiers
     */
    getPlayerModifiers(tier) {
        const bonuses = this.getBonuses(tier);
        return {
            morale: bonuses.playerMorale,
            retention: bonuses.playerRetention,
            transferAppeal: bonuses.transferAppeal
        };
    },

    /**
     * Get prestige modifier for wins
     * @param {number} tier - Campus tier
     * @param {string} winType - Type of win (regular, playoff, championship)
     * @returns {number} - Prestige points to add
     */
    getPrestigeModifier(tier, winType = 'regular') {
        const bonuses = this.getBonuses(tier);
        const basePrestige = {
            regular: 1,
            playoff: 3,
            stateChampionship: 10,
            nationalChampionship: 25
        };

        const base = basePrestige[winType] || 1;
        return Math.round(base * (1 + bonuses.prestigeGain / 100));
    },

    /**
     * Check if team can upgrade campus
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
     * Get complete campus info for display
     */
    getCampusInfo(level) {
        const tier = this.levelToTier(level);
        const tierData = this.getTierData(tier);

        return {
            level,
            tier,
            tierName: tierData.name,
            description: tierData.description,
            features: tierData.features,
            bonuses: tierData.bonuses,
            maxRecruitStars: tierData.maxRecruitStars,
            coachQualityRange: tierData.coachQualityRange,
            boosterDonationRange: tierData.boosterDonationRange,
            asset: tierData.asset,
            assetPath: `assets/campus/${tierData.asset}`,
            upgradeCost: tierData.upgradeCost,
            upgradeRequirements: tierData.upgradeRequirements
        };
    },

    /**
     * Get bonuses by category
     */
    getBonusesByCategory(tier, category) {
        const bonuses = this.getBonuses(tier);
        const result = {};

        Object.entries(this.bonusDescriptions).forEach(([key, desc]) => {
            if (desc.category === category) {
                result[key] = {
                    ...desc,
                    value: bonuses[key]
                };
            }
        });

        return result;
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
    window.CAMPUS_CONFIG = CAMPUS_CONFIG;
    console.log(`[Campus Config] v${CAMPUS_CONFIG.version} loaded`);
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = CAMPUS_CONFIG;
}
