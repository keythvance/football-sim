/**
 * =============================================================================
 * HIGH SCHOOL FOOTBALL SIM - Central Configuration
 * =============================================================================
 *
 * @file        config.js
 * @version     1.0.0
 * @author      Football Sim Team
 * @description Central configuration file for all game settings.
 *              Import this first, then other modules can reference these values.
 *
 * USAGE:
 *   All settings are exported to window.GameConfig
 *   Access like: window.GameConfig.season.regularWeeks
 *
 * CHANGELOG:
 *   v1.0.0 - Initial configuration setup
 * =============================================================================
 */

const CONFIG_VERSION = '1.0.0';

/**
 * Master Game Configuration
 * Edit these values to adjust game behavior globally
 */
const GameConfig = {

    // =========================================================================
    // VERSION INFO
    // =========================================================================
    version: {
        game: '2.3',
        config: CONFIG_VERSION,
        lastUpdated: '2026-01'
    },

    // =========================================================================
    // SEASON SETTINGS
    // =========================================================================
    season: {
        startYear: 2024,
        regularWeeks: 10,
        playoffWeeks: 4,        // Base, varies by state
        totalWeeks: 16,         // Including national championship

        // Week breakdown
        schedule: {
            nonConference: [1, 2],
            conference: [3, 4, 5, 6, 7, 8, 9],
            rivalry: 10,
            playoffStart: 11,
            stateChampionship: 15,
            nationalChampionship: 16
        }
    },

    // =========================================================================
    // ROSTER SETTINGS
    // =========================================================================
    roster: {
        varsitySize: { min: 45, max: 55 },
        jvSize: { min: 35, max: 45 },
        freshmenSize: { min: 30, max: 40 },

        // Position counts for roster generation
        positionCounts: {
            QB: 3, RB: 4, WR: 6, TE: 3, OL: 10,
            DL: 8, LB: 6, CB: 5, S: 4,
            K: 2, P: 2
        }
    },

    // =========================================================================
    // PLAYER RATINGS
    // =========================================================================
    ratings: {
        min: 40,
        max: 99,

        // Thresholds for display colors/labels
        thresholds: {
            elite: 90,      // Gold
            superstar: 85,  // Purple
            star: 80,       // Green
            good: 75,       // Blue
            average: 65,    // Gray
            below: 0        // Red
        },

        // Grade letters for potential/durability
        grades: ['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D', 'F']
    },

    // =========================================================================
    // GAME SIMULATION
    // =========================================================================
    simulation: {
        // Timing
        quarters: 4,
        quarterMinutes: 12,
        secondsPerPlay: 25,

        // Scoring
        touchdown: 6,
        extraPoint: 1,
        twoPoint: 2,
        fieldGoal: 3,
        safety: 2,

        // Play distribution (percentages)
        playTypes: {
            run: 45,
            shortPass: 25,
            mediumPass: 15,
            longPass: 10,
            screen: 5
        },

        // Turnover risks (percentages)
        turnovers: {
            fumble: 2,
            intShort: 2,
            intMedium: 3,
            intLong: 5,
            sack: 8
        },

        // Pass completion base rates
        completion: {
            short: 65,
            medium: 50,
            long: 35
        },

        // Advantages
        homeFieldAdvantage: 3
    },

    // =========================================================================
    // CLASSIFICATIONS
    // =========================================================================
    classifications: {
        // Standard classification system (most states)
        standard: ['6A', '5A', '4A', '3A', '2A', '1A'],

        // State-specific variations
        texas: {
            classes: ['6A-DI', '6A-DII', '5A-DI', '5A-DII', '4A-DI', '4A-DII', '3A-DI', '3A-DII', '2A-DI', '2A-DII', '1A-DI', '1A-DII'],
            playoffTeams: 4  // Per district
        },
        california: {
            sections: ['CIF-SS', 'CIF-CS', 'CIF-NCS', 'CIF-CCS', 'CIF-SJS', 'CIF-NS', 'CIF-SDS', 'CIF-LA', 'CIF-OAK', 'CIF-SF'],
            hasOpenDivision: true
        },
        florida: {
            classes: ['4A-Metro', '3A-Metro', '2A-Metro', '1A-Metro', '4A-Rural', '3A-Rural', '2A-Rural', '1A-Rural']
        }
    },

    // =========================================================================
    // PLAYOFF FORMATS
    // =========================================================================
    playoffs: {
        // State-specific formats
        formats: {
            TX: {
                name: 'UIL State Playoffs',
                rounds: 6,
                format: 'bracket',
                teamsPerDistrict: 4,
                roundNames: ['Bi-District', 'Area', 'Regional', 'Quarterfinal', 'Semifinal', 'State Final']
            },
            CA: {
                name: 'CIF State Playoffs',
                rounds: 5,
                format: 'section-then-state',
                hasOpenDivision: true,
                roundNames: ['First Round', 'Quarterfinal', 'Semifinal', 'Section Final', 'State Bowl']
            },
            FL: {
                name: 'FHSAA State Playoffs',
                rounds: 4,
                format: 'bracket',
                roundNames: ['Regional Quarterfinal', 'Regional Semifinal', 'Regional Final', 'State Final']
            },
            DEFAULT: {
                name: 'State Playoffs',
                rounds: 4,
                format: 'bracket',
                teamsAdvance: 16,
                roundNames: ['First Round', 'Quarterfinal', 'Semifinal', 'State Final']
            }
        },

        // National Championship
        national: {
            enabled: true,
            name: 'High School National Championship',
            week: 16,
            teamsInvited: 2,  // Top 2 by poll
            selectionMethod: 'poll',
            location: 'Neutral Site'
        }
    },

    // =========================================================================
    // POLL/RANKING SETTINGS
    // =========================================================================
    rankings: {
        pollSize: 25,           // Top 25 teams
        pollName: 'National High School Poll',
        updateFrequency: 'weekly',

        // Factors for ranking (weights, should sum to 100)
        factors: {
            record: 40,
            strengthOfSchedule: 25,
            pointDifferential: 15,
            recentPerformance: 10,
            preseasonRank: 10
        }
    },

    // =========================================================================
    // UI SETTINGS
    // =========================================================================
    ui: {
        // Animation durations (ms)
        animationSpeed: 250,
        notificationDuration: 5000,

        // Colors for ratings
        ratingColors: {
            elite: '#ffd700',      // Gold
            superstar: '#9f7aea',  // Purple
            star: '#48bb78',       // Green
            good: '#4299e1',       // Blue
            average: '#a0aec0',    // Gray
            below: '#f56565'       // Red
        }
    },

    // =========================================================================
    // ASSET PATHS
    // =========================================================================
    assets: {
        faces: {
            players: 'assets/faces/Caras FoF9/random-faces/',
            coaches: 'assets/faces/Caras FoF9/random-faces/coaches/',
            totalPlayerFaces: 7760,
            totalCoachFaces: 2000
        },
        logos: 'assets/logos/'
    }
};

// =========================================================================
// HELPER FUNCTIONS
// =========================================================================

/**
 * Get rating color based on value
 * @param {number} rating - The rating value (40-99)
 * @returns {string} - CSS color string
 */
function getRatingColor(rating) {
    const thresholds = GameConfig.ratings.thresholds;
    const colors = GameConfig.ui.ratingColors;

    if (rating >= thresholds.elite) return colors.elite;
    if (rating >= thresholds.superstar) return colors.superstar;
    if (rating >= thresholds.star) return colors.star;
    if (rating >= thresholds.good) return colors.good;
    if (rating >= thresholds.average) return colors.average;
    return colors.below;
}

/**
 * Get rating label based on value
 * @param {number} rating - The rating value (40-99)
 * @returns {string} - Label string
 */
function getRatingLabel(rating) {
    const thresholds = GameConfig.ratings.thresholds;

    if (rating >= thresholds.elite) return 'Elite';
    if (rating >= thresholds.superstar) return 'Superstar';
    if (rating >= thresholds.star) return 'Star';
    if (rating >= thresholds.good) return 'Good';
    if (rating >= thresholds.average) return 'Average';
    return 'Below Average';
}

/**
 * Get playoff format for a state
 * @param {string} stateCode - Two-letter state code
 * @returns {Object} - Playoff format configuration
 */
function getPlayoffFormat(stateCode) {
    return GameConfig.playoffs.formats[stateCode] || GameConfig.playoffs.formats.DEFAULT;
}

// =========================================================================
// EXPORTS
// =========================================================================

window.CONFIG_VERSION = CONFIG_VERSION;
window.GameConfig = GameConfig;
window.getRatingColor = getRatingColor;
window.getRatingLabel = getRatingLabel;
window.getPlayoffFormat = getPlayoffFormat;

console.log(`[Config] v${CONFIG_VERSION} loaded - Game v${GameConfig.version.game}`);
