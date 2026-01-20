/**
 * High School Football Sim - Stadium Configuration
 * Defines stadium tiers, bonuses, and regional variants
 *
 * Stadium attributes affect:
 * - Home field advantage (win probability boost)
 * - Recruit appeal (recruiting bonus)
 * - Game day revenue (funding per home game)
 * - Prestige modifier
 * - Atmosphere rating
 */

const STADIUM_CONFIG = {
    version: '2.0',

    // ===========================================
    // BUDGET SYSTEM
    // ===========================================
    budget: {
        revenueSources: { gateReceipts: 0.40, concessions: 0.20, boosters: 0.20, districtFunding: 0.15, sponsorships: 0.05 },
        expenseCategories: { maintenance: 0.30, equipment: 0.20, travel: 0.15, salaries: 0.25, gameDay: 0.10 },
        tierRevenueMultiplier: { 1: 1.0, 2: 2.5, 3: 5.0, 4: 8.0, 5: 15.0 },
        homeGamesPerSeason: 5,
        playoffMultiplier: 2.5
    },

    // ===========================================
    // FINANCING OPTIONS
    // ===========================================
    financing: {
        options: {
            cash: { name: 'Cash Payment', description: 'Pay full amount from program funds', interestRate: 0, downPayment: 1.0, yearsToPayoff: 0 },
            boosterFundraising: { name: 'Booster Fundraising', description: 'Multi-year fundraising campaign', interestRate: 0, downPayment: 0.30, yearsToPayoff: 5, prestigeBonus: 5 },
            districtBond: { name: 'District Bond', description: 'School district issues bonds', interestRate: 0.04, downPayment: 0.10, yearsToPayoff: 15, minPrestige: 60 },
            privateDonation: { name: 'Private Donation', description: 'Major donor funds upgrade', interestRate: 0, downPayment: 0, yearsToPayoff: 0, minPrestige: 75, namingRights: true }
        }
    },

    // ===========================================
    // TIER DEFINITIONS
    // ===========================================
    tiers: {
        1: {
            name: 'Basic',
            description: 'Bare-bones facility with minimal seating',
            capacity: { min: 500, max: 1500 },
            homeFieldAdvantage: 0.00,
            recruitAppeal: -0.10,
            gameRevenue: 5000,
            prestigeModifier: -5,
            atmosphere: 'Quiet',
            // Budget
            annualBudget: 25000,
            maintenanceCost: 2000,
            equipmentBudget: 5000,
            // Upgrade
            upgradeCost: 500000,
            upgradeRequirements: { minPrestige: 30, minWins: 20, minPlayoffAppearances: 0, constructionYears: 2 },
            // Player development
            playerDevelopment: { injuryRiskModifier: 0.10, conditioningBonus: -0.05, strengthBonus: -0.05, speedBonus: 0.00 },
            features: { pressBox: false, concessions: false, lockerRoom: false, lights: 'basic', scoreboard: 'manual', parking: 'dirt', track: false, videoBoard: false, weightRoom: false, filmRoom: false, trainingRoom: false }
        },
        2: {
            name: 'Small Town',
            description: 'Modest Friday night facility with local charm',
            capacity: { min: 2500, max: 4000 },
            homeFieldAdvantage: 0.03,
            recruitAppeal: 0.00,
            gameRevenue: 15000,
            prestigeModifier: 0,
            atmosphere: 'Friday Night Lights',
            // Budget
            annualBudget: 60000,
            maintenanceCost: 8000,
            equipmentBudget: 12000,
            // Upgrade
            upgradeCost: 1500000,
            upgradeRequirements: { minPrestige: 50, minWins: 50, minPlayoffAppearances: 3, constructionYears: 3 },
            // Player development
            playerDevelopment: { injuryRiskModifier: 0.05, conditioningBonus: 0.00, strengthBonus: 0.00, speedBonus: 0.00 },
            features: { pressBox: true, concessions: true, lockerRoom: 'basic', lights: 'standard', scoreboard: 'electronic-basic', parking: 'gravel', track: false, videoBoard: false, weightRoom: 'basic', filmRoom: false, trainingRoom: false }
        },
        3: {
            name: 'Suburban',
            description: 'Competitive facility with solid amenities',
            capacity: { min: 5000, max: 8000 },
            homeFieldAdvantage: 0.05,
            recruitAppeal: 0.10,
            gameRevenue: 30000,
            prestigeModifier: 5,
            atmosphere: 'Electric',
            // Budget
            annualBudget: 150000,
            maintenanceCost: 25000,
            equipmentBudget: 30000,
            // Upgrade
            upgradeCost: 4000000,
            upgradeRequirements: { minPrestige: 70, minWins: 100, minPlayoffAppearances: 8, constructionYears: 4 },
            // Player development
            playerDevelopment: { injuryRiskModifier: 0.00, conditioningBonus: 0.05, strengthBonus: 0.05, speedBonus: 0.02 },
            features: { pressBox: true, concessions: true, lockerRoom: 'full', lights: 'professional', scoreboard: 'electronic', parking: 'paved', track: true, videoBoard: false, weightRoom: 'standard', filmRoom: true, trainingRoom: 'basic' }
        },
        4: {
            name: 'Powerhouse',
            description: 'Well-funded program with excellent facilities',
            capacity: { min: 8000, max: 12000 },
            homeFieldAdvantage: 0.08,
            recruitAppeal: 0.20,
            gameRevenue: 50000,
            prestigeModifier: 10,
            atmosphere: 'Intense',
            // Budget
            annualBudget: 350000,
            maintenanceCost: 60000,
            equipmentBudget: 75000,
            // Upgrade
            upgradeCost: 10000000,
            upgradeRequirements: { minPrestige: 85, minWins: 200, minPlayoffAppearances: 15, stateChampionships: 1, constructionYears: 5 },
            // Player development
            playerDevelopment: { injuryRiskModifier: -0.05, conditioningBonus: 0.10, strengthBonus: 0.10, speedBonus: 0.05 },
            features: { pressBox: true, concessions: true, lockerRoom: 'premium', lights: 'professional', scoreboard: 'electronic-large', parking: 'paved-large', track: true, videoBoard: false, weightRoom: 'premium', filmRoom: true, trainingRoom: 'full' }
        },
        5: {
            name: 'Elite',
            description: 'State championship caliber facility',
            capacity: { min: 12000, max: 20000 },
            homeFieldAdvantage: 0.12,
            recruitAppeal: 0.35,
            gameRevenue: 80000,
            prestigeModifier: 20,
            atmosphere: 'Deafening',
            // Budget
            annualBudget: 750000,
            maintenanceCost: 150000,
            equipmentBudget: 150000,
            // Max tier - no upgrade
            upgradeCost: null,
            upgradeRequirements: null,
            // Player development
            playerDevelopment: { injuryRiskModifier: -0.10, conditioningBonus: 0.15, strengthBonus: 0.15, speedBonus: 0.10 },
            features: { pressBox: true, concessions: true, lockerRoom: 'elite', lights: 'broadcast-quality', scoreboard: 'video-board', parking: 'multi-lot', track: true, videoBoard: true, weightRoom: 'elite', filmRoom: true, trainingRoom: 'elite', sportsComplex: true }
        }
    },

    // ===========================================
    // REGIONAL VARIANTS
    // ===========================================
    regions: {
        default: {
            name: 'Standard',
            description: 'Green grass, temperate climate',
            states: [], // Fallback for unlisted states
            fieldType: 'grass',
            climate: 'temperate',
            weatherEffects: ['rain', 'wind'],
            visualStyle: 'green'
        },
        desert: {
            name: 'Desert/Southwest',
            description: 'Dry climate, dirt/turf fields',
            states: ['AZ', 'NM'],
            subregions: {
                'TX': ['west', 'panhandle'],
                'CA': ['desert', 'inland-empire', 'coachella']
            },
            fieldType: 'dirt-turf',
            climate: 'arid',
            weatherEffects: ['heat', 'dust', 'wind'],
            visualStyle: 'tan-brown',
            // Desert-specific bonuses
            heatAdvantage: 0.02,           // +2% vs non-desert teams in heat
            recruitAppealLocal: 0.05       // +5% for local desert recruits
        },
        snow: {
            name: 'Snow Belt',
            description: 'Cold climate, potential snow games',
            states: ['MN', 'WI', 'MI', 'MT', 'ND', 'SD', 'WY', 'ME', 'VT', 'NH'],
            fieldType: 'grass-hardy',
            climate: 'cold',
            weatherEffects: ['snow', 'ice', 'wind', 'cold'],
            visualStyle: 'frost-green',
            // Snow-specific bonuses
            coldAdvantage: 0.03,           // +3% vs warm-climate teams in cold
            toughnessBonus: 0.02           // +2% player toughness development
        },
        coastal: {
            name: 'Coastal',
            description: 'Beach/ocean climate',
            states: ['HI'],
            subregions: {
                'FL': ['all'],
                'CA': ['coast', 'bay-area', 'san-diego', 'la']
            },
            fieldType: 'grass-tropical',
            climate: 'coastal',
            weatherEffects: ['humidity', 'rain', 'heat'],
            visualStyle: 'bright-green',
            // Coastal-specific bonuses
            recruitAppealLifestyle: 0.10   // +10% recruit interest (lifestyle)
        },
        plains: {
            name: 'Great Plains',
            description: 'Wide open flatlands',
            states: ['KS', 'NE', 'OK', 'IA'],
            fieldType: 'grass',
            climate: 'continental',
            weatherEffects: ['wind', 'storms', 'heat', 'cold'],
            visualStyle: 'yellow-green',
            // Plains-specific bonuses
            windAdvantage: 0.02            // +2% in high-wind games
        },
        forest: {
            name: 'Pacific Northwest',
            description: 'Rainy, forested region',
            states: ['OR', 'WA'],
            subregions: {
                'CA': ['north', 'redwood']
            },
            fieldType: 'grass-wet',
            climate: 'marine',
            weatherEffects: ['rain', 'fog', 'drizzle'],
            visualStyle: 'deep-green',
            // Forest-specific bonuses
            rainAdvantage: 0.02            // +2% in rainy conditions
        },
        urban: {
            name: 'Urban/Metro',
            description: 'Big city environment',
            states: [],
            subregions: {
                'CA': ['la', 'bay-area'],
                'TX': ['houston', 'dallas', 'austin', 'san-antonio'],
                'FL': ['miami'],
                'NY': ['nyc'],
                'IL': ['chicago']
            },
            fieldType: 'turf',
            climate: 'varies',
            weatherEffects: ['varies'],
            visualStyle: 'standard',
            // Urban-specific bonuses
            recruitPoolBonus: 0.15,        // +15% larger recruit pool
            mediaExposure: 0.10            // +10% media coverage
        }
    },

    // ===========================================
    // STADIUM ASSETS MAPPING
    // ===========================================
    assets: {
        tier1: {
            default: ['stadium-tier1-a.png', 'stadium-tier1-b.png'],
            desert: ['stadium-tier1-a-desert.png'],
            coastal: ['stadium-tier1-a-coastal.png'],
            snow: ['stadium-tier1-a-snow.png'],
            plains: ['stadium-tier1-a-plains.png'],
            forest: ['stadium-tier1-a-forest.png'],
            urban: ['stadium-tier1-a-urban.png']
        },
        tier2: {
            default: ['stadium-tier2-d.png', 'stadium-tier2-c.png', 'stadium-tier2-a.png', 'stadium-tier2-b.png'],
            desert: ['stadium-tier2-a-desert.png'],
            coastal: ['stadium-tier2-a-coastal.png'],
            snow: ['stadium-tier2-a-snow.png'],
            forest: ['stadium-tier2-a-forest.png'],
            plains: ['stadium-tier2-a-plains.png', 'stadium-tier2-b-plains.png'],
            urban: ['stadium-tier2-a-urban.png', 'stadium-tier2-b-urban.png']
        },
        tier3: {
            default: ['stadium-tier3-b.png', 'stadium-tier3.png'],
            coastal: ['stadium-tier3-a-coastal.png'],
            desert: ['stadium-tier3-a-desert.png'],
            snow: ['stadium-tier3-a-snow.png'],
            urban: ['stadium-tier3-a-urban.png'],
            plains: ['stadium-tier3-a-plains.png'],
            forest: ['stadium-tier3-a-forest.png']
        },
        tier4: {
            default: ['stadium-tier4-b.png', 'stadium-tier4.png'],
            desert: ['stadium-tier4-b-desert.png', 'stadium-tier4-a-desert.png'],
            snow: ['stadium-tier4-a-snow.png'],
            coastal: ['stadium-tier4-a-coastal.png'],
            urban: ['stadium-tier4-a-urban.png'],
            forest: ['stadium-tier4-a-forest.png'],
            plains: ['stadium-tier4-a-plains.png']
        },
        tier5: {
            default: ['stadium-tier5-a.png'],
            coastal: ['stadium-tier5-a-coastal.png'],
            snow: ['stadium-tier5-a-snow.png'],
            urban: ['stadium-tier5-a-urban.png'],
            desert: ['stadium-tier5-a-desert.png', 'stadium-tier5-b-desert.png'],
            plains: ['stadium-tier5-a-plains.png'],
            forest: ['stadium-tier5-a-forest.png', 'stadium-tier5-b-forest.png']
        },
        // Championship stadiums (neutral sites)
        championship: {
            divisional: null, // Uses Tier 5 regional stadium
            state: 'stadium-state-championship.png',
            national: 'stadium-national-championship.png'
        }
    },

    // ===========================================
    // CHAMPIONSHIP VENUE SYSTEM
    // ===========================================
    championshipVenues: {
        // Divisional championships use Tier 5 regional stadiums
        divisional: {
            description: 'Divisional Championship',
            capacity: '12,000-20,000',
            getStadium: function(state, subregion) {
                // Returns a Tier 5 stadium for the region
                return STADIUM_CONFIG.getStadiumAsset(5, state, subregion);
            }
        },
        // State championships use the state championship dome
        state: {
            name: 'State Championship Dome',
            description: 'State Championship Game',
            capacity: 25000,
            asset: 'stadium-state-championship.png',
            features: ['dome', 'jumbotron', 'luxury_suites', 'sold_out'],
            atmosphere: 'Electric'
        },
        // National championship uses the mega dome
        national: {
            name: 'National Championship Stadium',
            description: 'National Championship Game',
            capacity: 70000,
            asset: 'stadium-national-championship.png',
            features: ['mega_dome', 'center_hung_jumbotron', 'luxury_suites', 'broadcast_quality', 'sold_out'],
            atmosphere: 'Historic'
        }
    },

    /**
     * Get the appropriate stadium for a playoff/championship game
     * @param {string} roundType - 'regular', 'divisional', 'state', 'national'
     * @param {string} homeState - Home team's state (for regional variant)
     * @param {string} subregion - Optional subregion
     */
    getPlayoffStadium(roundType, homeState = 'TX', subregion = null) {
        switch (roundType) {
            case 'national':
                return {
                    asset: this.assets.championship.national,
                    ...this.championshipVenues.national
                };
            case 'state':
                return {
                    asset: this.assets.championship.state,
                    ...this.championshipVenues.state
                };
            case 'divisional':
                // Use Tier 5 stadium for the region
                const region = this.getRegion(homeState, subregion);
                const asset = this.getStadiumAsset(5, homeState, subregion);
                return {
                    asset: asset,
                    name: `${this.regions[region].name} Championship Stadium`,
                    description: 'Divisional Championship',
                    capacity: this.tiers[5].capacity,
                    atmosphere: 'Intense'
                };
            default:
                // Regular playoff games at higher seed's home stadium
                return null;
        }
    },

    // ===========================================
    // HELPER FUNCTIONS
    // ===========================================

    /**
     * Calculate stadium tier for a school based on prestige, enrollment, and division
     * This is called when a school doesn't have an explicit stadiumTier set
     *
     * Tier 1: 500-1,500 seats (Basic) - Low prestige, small schools
     * Tier 2: 2,500-4,000 seats (Lower Mid) - Average schools
     * Tier 3: 5,000-8,000 seats (Mid) - Good programs
     * Tier 4: 8,000-12,000 seats (Upper Mid) - Strong programs
     * Tier 5: 12,000+ seats (Elite) - Powerhouse programs
     */
    calculateStadiumTier(school) {
        // If school already has a tier, use it
        if (school.stadiumTier) {
            return school.stadiumTier;
        }

        const prestige = school.prestige || 50;
        const enrollment = school.enrollment || 1000;
        const overall = school.overall || 70;
        const tags = school.tags || [];

        // Base score from prestige (0-100 scale)
        let score = prestige;

        // Enrollment bonus (larger schools tend to have bigger stadiums)
        if (enrollment > 3000) score += 10;
        else if (enrollment > 2000) score += 5;
        else if (enrollment > 1000) score += 2;
        else if (enrollment < 500) score -= 10;

        // Overall rating bonus
        if (overall >= 95) score += 10;
        else if (overall >= 90) score += 5;
        else if (overall >= 85) score += 2;

        // Tag bonuses
        if (tags.includes('powerhouse')) score += 15;
        if (tags.includes('dynasty')) score += 10;
        if (tags.includes('national_contender')) score += 10;
        if (tags.includes('state_champion')) score += 5;
        if (tags.includes('nfl_factory')) score += 5;
        if (tags.includes('historic')) score += 5;
        if (tags.includes('small_school')) score -= 15;
        if (tags.includes('rural')) score -= 10;
        if (tags.includes('struggling')) score -= 15;

        // Division adjustments (Texas/big state divisions)
        const division = (school.division || '').toUpperCase();
        if (division.includes('6A') || division.includes('7A')) score += 10;
        else if (division.includes('5A')) score += 5;
        else if (division.includes('4A')) score += 2;
        else if (division.includes('1A') || division.includes('2A')) score -= 10;
        else if (division === 'A' || division === 'B') score -= 5;

        // Private school adjustment (often have smaller stadiums despite prestige)
        if (school.schoolType === 'private') score -= 5;

        // Convert score to tier
        if (score >= 105) return 5;      // Elite
        if (score >= 90) return 4;       // Upper Mid
        if (score >= 70) return 3;       // Mid
        if (score >= 50) return 2;       // Lower Mid
        return 1;                         // Basic
    },

    /**
     * Get stadium tier with caching for performance
     */
    getStadiumTier(school) {
        if (!school._cachedStadiumTier) {
            school._cachedStadiumTier = this.calculateStadiumTier(school);
        }
        return school._cachedStadiumTier;
    },

    /**
     * Get the region for a given state and optional subregion
     */
    getRegion(state, subregion = null) {
        for (const [regionKey, regionData] of Object.entries(this.regions)) {
            if (regionKey === 'default') continue;

            // Check direct state match
            if (regionData.states && regionData.states.includes(state)) {
                return regionKey;
            }

            // Check subregion match
            if (regionData.subregions && regionData.subregions[state]) {
                const validSubregions = regionData.subregions[state];
                if (validSubregions.includes('all') ||
                    (subregion && validSubregions.includes(subregion))) {
                    return regionKey;
                }
            }
        }
        return 'default';
    },

    /**
     * Get stadium asset for a school
     */
    getStadiumAsset(tier, state, subregion = null) {
        const region = this.getRegion(state, subregion);
        const tierAssets = this.assets[`tier${tier}`];

        if (!tierAssets) {
            console.warn(`No assets for tier ${tier}`);
            return 'stadium-tier2-c.png'; // Fallback
        }

        const options = tierAssets[region] || tierAssets.default;

        if (!options || options.length === 0) {
            return tierAssets.default ? tierAssets.default[0] : 'stadium-tier2-c.png';
        }

        // 50% chance for primary (first option), 50% random from all
        if (options.length > 1 && Math.random() < 0.5) {
            return options[0];
        }
        return options[Math.floor(Math.random() * options.length)];
    },

    /**
     * Get all bonuses for a stadium
     */
    getStadiumBonuses(tier, state, subregion = null) {
        const tierData = this.tiers[tier];
        const region = this.getRegion(state, subregion);
        const regionData = this.regions[region];

        const bonuses = {
            // Base tier bonuses
            homeFieldAdvantage: tierData.homeFieldAdvantage,
            recruitAppeal: tierData.recruitAppeal,
            gameRevenue: tierData.gameRevenue,
            prestigeModifier: tierData.prestigeModifier,
            atmosphere: tierData.atmosphere,
            capacity: tierData.capacity,

            // Regional bonuses (add any that exist)
            region: region,
            regionName: regionData.name
        };

        // Add region-specific bonuses
        if (regionData.heatAdvantage) bonuses.heatAdvantage = regionData.heatAdvantage;
        if (regionData.coldAdvantage) bonuses.coldAdvantage = regionData.coldAdvantage;
        if (regionData.rainAdvantage) bonuses.rainAdvantage = regionData.rainAdvantage;
        if (regionData.windAdvantage) bonuses.windAdvantage = regionData.windAdvantage;
        if (regionData.recruitAppealLocal) bonuses.recruitAppealLocal = regionData.recruitAppealLocal;
        if (regionData.recruitAppealLifestyle) bonuses.recruitAppealLifestyle = regionData.recruitAppealLifestyle;
        if (regionData.recruitPoolBonus) bonuses.recruitPoolBonus = regionData.recruitPoolBonus;
        if (regionData.toughnessBonus) bonuses.toughnessBonus = regionData.toughnessBonus;
        if (regionData.mediaExposure) bonuses.mediaExposure = regionData.mediaExposure;

        return bonuses;
    },

    /**
     * Calculate home field advantage for a game
     */
    calculateHomeAdvantage(homeTeam, awayTeam, weather = null) {
        const homeBonuses = this.getStadiumBonuses(
            homeTeam.stadiumTier,
            homeTeam.state,
            homeTeam.subregion
        );

        let advantage = homeBonuses.homeFieldAdvantage;

        // Weather bonuses
        if (weather) {
            const homeRegion = this.regions[homeBonuses.region];
            const awayRegion = this.getRegion(awayTeam.state, awayTeam.subregion);

            // Heat advantage (desert teams)
            if (weather.temperature > 90 && homeBonuses.heatAdvantage) {
                if (awayRegion !== 'desert') {
                    advantage += homeBonuses.heatAdvantage;
                }
            }

            // Cold advantage (snow belt teams)
            if (weather.temperature < 40 && homeBonuses.coldAdvantage) {
                if (awayRegion !== 'snow') {
                    advantage += homeBonuses.coldAdvantage;
                }
            }

            // Rain advantage (PNW teams)
            if (weather.condition === 'rain' && homeBonuses.rainAdvantage) {
                if (awayRegion !== 'forest') {
                    advantage += homeBonuses.rainAdvantage;
                }
            }

            // Wind advantage (plains teams)
            if (weather.windSpeed > 20 && homeBonuses.windAdvantage) {
                if (awayRegion !== 'plains') {
                    advantage += homeBonuses.windAdvantage;
                }
            }
        }

        // Capacity crowd bonus (bigger crowd = more advantage)
        const capacityBonus = (homeBonuses.capacity.max / 20000) * 0.02;
        advantage += capacityBonus;

        return Math.min(advantage, 0.20); // Cap at 20%
    },

    /**
     * Calculate recruit appeal for a school
     */
    calculateRecruitAppeal(team, recruit) {
        const bonuses = this.getStadiumBonuses(team.stadiumTier, team.state, team.subregion);

        let appeal = bonuses.recruitAppeal;

        // Local recruit bonus (same region)
        const recruitRegion = this.getRegion(recruit.state, recruit.subregion);
        if (recruitRegion === bonuses.region && bonuses.recruitAppealLocal) {
            appeal += bonuses.recruitAppealLocal;
        }

        // Lifestyle bonus (coastal)
        if (bonuses.recruitAppealLifestyle) {
            appeal += bonuses.recruitAppealLifestyle;
        }

        // Urban recruit pool bonus
        if (bonuses.recruitPoolBonus) {
            appeal += bonuses.recruitPoolBonus * 0.5; // Half effect for individual recruit
        }

        return appeal;
    },

    /**
     * Calculate game day revenue
     */
    calculateGameRevenue(team, opponent, isPlayoff = false) {
        const bonuses = this.getStadiumBonuses(team.stadiumTier, team.state, team.subregion);

        let revenue = bonuses.gameRevenue;

        // Rivalry bonus
        if (team.rivals && team.rivals.includes(opponent.id)) {
            revenue *= 1.5;
        }

        // Playoff bonus
        if (isPlayoff) {
            revenue *= 2.0;
        }

        // Media exposure bonus
        if (bonuses.mediaExposure) {
            revenue *= (1 + bonuses.mediaExposure);
        }

        return Math.round(revenue);
    },

    /**
     * Get complete stadium info for a school (convenience method)
     */
    getStadiumInfo(school) {
        const tier = this.getStadiumTier(school);
        const region = this.getRegion(school.state, school.subregion);
        const asset = this.getStadiumAsset(tier, school.state, school.subregion);
        const bonuses = this.getStadiumBonuses(tier, school.state, school.subregion);
        const tierData = this.tiers[tier];

        return {
            tier,
            tierName: tierData.name,
            tierDescription: tierData.description,
            region,
            regionName: this.regions[region].name,
            asset,
            assetPath: `assets/stadiums/${asset}`,
            capacity: tierData.capacity,
            atmosphere: tierData.atmosphere,
            features: tierData.features,
            bonuses,
            budget: { annual: tierData.annualBudget, maintenance: tierData.maintenanceCost, equipment: tierData.equipmentBudget },
            upgradeCost: tierData.upgradeCost,
            upgradeRequirements: tierData.upgradeRequirements
        };
    },

    /**
     * Calculate annual budget for a program
     */
    calculateAnnualBudget(team, seasonStats = {}) {
        const tier = this.getStadiumTier(team);
        const tierData = this.tiers[tier];
        const homeGames = seasonStats.homeGames || this.budget.homeGamesPerSeason;
        const playoffHomeGames = seasonStats.playoffHomeGames || 0;

        let totalRevenue = tierData.gameRevenue * homeGames;
        totalRevenue += tierData.gameRevenue * playoffHomeGames * this.budget.playoffMultiplier;
        totalRevenue *= this.budget.tierRevenueMultiplier[tier];
        totalRevenue += tierData.annualBudget * this.budget.revenueSources.districtFunding;

        const expenses = {
            maintenance: tierData.maintenanceCost,
            equipment: tierData.equipmentBudget,
            travel: tierData.annualBudget * this.budget.expenseCategories.travel,
            salaries: tierData.annualBudget * this.budget.expenseCategories.salaries,
            gameDay: tierData.annualBudget * this.budget.expenseCategories.gameDay
        };

        const totalExpenses = Object.values(expenses).reduce((a, b) => a + b, 0);
        return { revenue: Math.round(totalRevenue), expenses, totalExpenses: Math.round(totalExpenses), netIncome: Math.round(totalRevenue - totalExpenses), surplus: totalRevenue > totalExpenses };
    },

    /**
     * Check if team can upgrade stadium
     */
    canUpgradeStadium(team, funds = 0) {
        const currentTier = this.getStadiumTier(team);
        const tierData = this.tiers[currentTier];

        if (!tierData.upgradeCost) return { canUpgrade: false, reason: 'Already at maximum tier' };

        const req = tierData.upgradeRequirements;
        const issues = [];

        if (team.prestige < req.minPrestige) issues.push(`Need ${req.minPrestige} prestige (have ${team.prestige})`);
        if ((team.totalWins || 0) < req.minWins) issues.push(`Need ${req.minWins} career wins (have ${team.totalWins || 0})`);
        if ((team.playoffAppearances || 0) < req.minPlayoffAppearances) issues.push(`Need ${req.minPlayoffAppearances} playoff appearances`);
        if (req.stateChampionships && (team.stateChampionships || 0) < req.stateChampionships) issues.push(`Need ${req.stateChampionships} state championship(s)`);

        if (issues.length > 0) return { canUpgrade: false, reason: issues.join('; '), issues };

        const availableOptions = this.getAvailableFinancing(team, tierData.upgradeCost, funds);
        if (availableOptions.length === 0) return { canUpgrade: false, reason: 'No financing options available' };

        return { canUpgrade: true, cost: tierData.upgradeCost, constructionYears: req.constructionYears, financingOptions: availableOptions };
    },

    /**
     * Get available financing options for an upgrade
     */
    getAvailableFinancing(team, upgradeCost, availableFunds = 0) {
        const options = [];
        for (const [key, opt] of Object.entries(this.financing.options)) {
            const downPayment = upgradeCost * opt.downPayment;
            if (opt.minPrestige && team.prestige < opt.minPrestige) continue;
            if (key === 'cash' && availableFunds < upgradeCost) continue;
            if (availableFunds < downPayment && key !== 'privateDonation') continue;

            const totalCost = upgradeCost + (upgradeCost * opt.interestRate * opt.yearsToPayoff);
            options.push({
                key, name: opt.name, description: opt.description,
                downPayment: Math.round(downPayment), totalCost: Math.round(totalCost),
                yearsToPayoff: opt.yearsToPayoff,
                annualPayment: opt.yearsToPayoff > 0 ? Math.round((totalCost - downPayment) / opt.yearsToPayoff) : 0,
                prestigeBonus: opt.prestigeBonus || 0, namingRights: opt.namingRights || false
            });
        }
        return options;
    },

    /**
     * Calculate player development bonuses from facilities
     */
    calculateDevelopmentBonus(team, attribute) {
        const tier = this.getStadiumTier(team);
        const devBonuses = this.tiers[tier].playerDevelopment;
        const region = this.getRegion(team.state, team.subregion);
        const regionData = this.regions[region];

        switch (attribute) {
            case 'conditioning': case 'stamina': return devBonuses.conditioningBonus + (regionData.conditioningBonus || 0);
            case 'strength': case 'power': return devBonuses.strengthBonus;
            case 'speed': case 'acceleration': return devBonuses.speedBonus + (regionData.speedBonus || 0);
            case 'injury': return devBonuses.injuryRiskModifier - (regionData.injuryResilience || 0);
            case 'toughness': return regionData.toughnessBonus || 0;
            default: return 0;
        }
    },

    /**
     * Format currency for display
     */
    formatCurrency(amount) {
        if (amount >= 1000000) return `$${(amount / 1000000).toFixed(1)}M`;
        if (amount >= 1000) return `$${(amount / 1000).toFixed(0)}K`;
        return `$${amount}`;
    }
};

// Export for use in game
if (typeof window !== 'undefined') {
    window.STADIUM_CONFIG = STADIUM_CONFIG;
    console.log(`[Stadium Config] v${STADIUM_CONFIG.version} loaded`);
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = STADIUM_CONFIG;
}
