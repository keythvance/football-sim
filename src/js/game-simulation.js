/**
 * =============================================================================
 * HIGH SCHOOL FOOTBALL SIM - Game Simulation Engine
 * =============================================================================
 *
 * @file        game-simulation.js
 * @version     1.0.0
 * @author      Football Sim Team
 * @description Dice roll mechanics based on player/team attributes.
 *              Generates play-by-play, stats, and final scores.
 *
 * DEPENDENCIES:
 *   - generators.js (for PositionKeyAttributes)
 *   - roster-manager.js (for roster data)
 *
 * EXPORTS (window):
 *   - simulateGame(homeTeam, awayTeam, homeRoster, awayRoster)
 *   - quickSimGame(homeRating, awayRating)
 *   - calculateTeamRatings(roster, depthChart)
 *   - GameState (class)
 *
 * CONFIGURATION:
 *   See GAME_CONFIG object below for adjustable settings
 *
 * CHANGELOG:
 *   v1.0.0 - Initial release with basic play simulation
 *          - Dice roll system (d20, d100, d6, dX)
 *          - Run, pass, punt, field goal plays
 *          - Basic stats tracking
 *
 * TODO:
 *   - [ ] Individual player stat attribution
 *   - [ ] Injury system
 *   - [ ] Weather effects on plays
 *   - [ ] Fatigue system
 *   - [ ] Two-point conversions
 *   - [ ] Overtime rules (varies by state)
 *   - [ ] Home field advantage setting
 * =============================================================================
 */

// =============================================
// VERSION & CONFIGURATION
// =============================================

const GAME_SIM_VERSION = '1.0.0';

/**
 * Game Configuration - Adjust these values to tune simulation
 * @type {Object}
 */
const GAME_CONFIG = {
    // Timing
    quarters: 4,
    quarterLengthMinutes: 12,
    secondsPerPlay: 25,

    // Field
    fieldLength: 100,
    firstDownYards: 10,

    // Scoring
    touchdownPoints: 6,
    extraPointPoints: 1,
    twoPointPoints: 2,
    fieldGoalPoints: 3,
    safetyPoints: 2,

    // Play probabilities (percentages, must sum to 100)
    playDistribution: {
        run: 45,
        shortPass: 25,
        mediumPass: 15,
        longPass: 10,
        screen: 5
    },

    // Turnover chances (percentages)
    fumbleChance: 2,
    interceptionChance: {
        short: 2,
        medium: 3,
        long: 5
    },
    sackChance: 8,

    // Completion base rates (before modifiers)
    completionBase: {
        short: 65,
        medium: 50,
        long: 35
    },

    // Home field advantage (added to home team rating)
    homeFieldAdvantage: 3,

    // Max plays per game (safety limit)
    maxPlaysPerGame: 200
};

// =============================================
// CONSTANTS (derived from config)
// =============================================

const QUARTERS = GAME_CONFIG.quarters;
const QUARTER_LENGTH_MINUTES = GAME_CONFIG.quarterLengthMinutes;
const SECONDS_PER_PLAY = GAME_CONFIG.secondsPerPlay;
const FIELD_LENGTH = GAME_CONFIG.fieldLength;
const ENDZONE = 0;
const FIRST_DOWN_YARDS = GAME_CONFIG.firstDownYards;

// Convert percentages to decimals for play distribution
const BASE_PLAY_DISTRIBUTION = {
    run: GAME_CONFIG.playDistribution.run / 100,
    shortPass: GAME_CONFIG.playDistribution.shortPass / 100,
    mediumPass: GAME_CONFIG.playDistribution.mediumPass / 100,
    longPass: GAME_CONFIG.playDistribution.longPass / 100,
    screen: GAME_CONFIG.playDistribution.screen / 100
};

// Dice roll ranges
const DICE = {
    d20: () => Math.floor(Math.random() * 20) + 1,
    d100: () => Math.floor(Math.random() * 100) + 1,
    d6: () => Math.floor(Math.random() * 6) + 1,
    dX: (max) => Math.floor(Math.random() * max) + 1
};

// =============================================
// TEAM RATING CALCULATOR
// =============================================

function calculateTeamRatings(roster, depthChart) {
    // Get starters from depth chart or use top players
    const starters = getStarters(roster, depthChart);

    const ratings = {
        // Offense
        offenseOverall: 0,
        passingGame: 0,
        rushingGame: 0,
        offensiveLine: 0,
        receivingCorps: 0,

        // Defense
        defenseOverall: 0,
        passDefense: 0,
        runDefense: 0,
        defensiveLine: 0,
        secondaryRating: 0,

        // Special Teams
        specialTeams: 0,
        kickingGame: 0,
        returnGame: 0,

        // Overall
        overall: 0
    };

    // Calculate offensive ratings
    const qb = starters.find(p => p.position === 'QB');
    const rbs = starters.filter(p => p.position === 'RB');
    const wrs = starters.filter(p => p.position === 'WR');
    const tes = starters.filter(p => p.position === 'TE');
    const ols = starters.filter(p => ['OL', 'OT', 'OG', 'C'].includes(p.position));

    // Calculate defensive ratings
    const dls = starters.filter(p => ['DL', 'DE', 'DT', 'NT'].includes(p.position));
    const lbs = starters.filter(p => ['LB', 'MLB', 'OLB', 'ILB'].includes(p.position));
    const cbs = starters.filter(p => ['CB', 'DB'].includes(p.position));
    const safeties = starters.filter(p => ['S', 'FS', 'SS'].includes(p.position));

    // Special teams
    const k = starters.find(p => p.position === 'K');
    const p = starters.find(p => p.position === 'P');

    // Passing game (QB + WR + TE)
    const qbRating = qb ? getPlayerOverall(qb) : 50;
    const wrAvg = avgOverall(wrs) || 50;
    const teAvg = avgOverall(tes) || 50;
    ratings.passingGame = Math.round((qbRating * 0.5) + (wrAvg * 0.35) + (teAvg * 0.15));

    // Rushing game (RB + OL)
    const rbAvg = avgOverall(rbs) || 50;
    const olAvg = avgOverall(ols) || 50;
    ratings.rushingGame = Math.round((rbAvg * 0.5) + (olAvg * 0.5));

    // Offensive line
    ratings.offensiveLine = Math.round(olAvg);

    // Receiving corps
    ratings.receivingCorps = Math.round((wrAvg * 0.7) + (teAvg * 0.3));

    // Offense overall
    ratings.offenseOverall = Math.round(
        (ratings.passingGame * 0.35) +
        (ratings.rushingGame * 0.35) +
        (ratings.offensiveLine * 0.30)
    );

    // Defensive line
    ratings.defensiveLine = Math.round(avgOverall(dls) || 50);

    // Secondary
    const cbAvg = avgOverall(cbs) || 50;
    const sAvg = avgOverall(safeties) || 50;
    ratings.secondaryRating = Math.round((cbAvg * 0.6) + (sAvg * 0.4));

    // Pass defense (secondary + LB coverage)
    const lbAvg = avgOverall(lbs) || 50;
    ratings.passDefense = Math.round((ratings.secondaryRating * 0.7) + (lbAvg * 0.3));

    // Run defense (DL + LB)
    ratings.runDefense = Math.round((ratings.defensiveLine * 0.5) + (lbAvg * 0.5));

    // Defense overall
    ratings.defenseOverall = Math.round(
        (ratings.passDefense * 0.35) +
        (ratings.runDefense * 0.35) +
        (ratings.defensiveLine * 0.30)
    );

    // Special teams
    ratings.kickingGame = Math.round(((k ? getPlayerOverall(k) : 50) + (p ? getPlayerOverall(p) : 50)) / 2);
    ratings.returnGame = 50; // Default, can be enhanced with RS position
    ratings.specialTeams = Math.round((ratings.kickingGame * 0.6) + (ratings.returnGame * 0.4));

    // Overall team rating
    ratings.overall = Math.round(
        (ratings.offenseOverall * 0.4) +
        (ratings.defenseOverall * 0.4) +
        (ratings.specialTeams * 0.2)
    );

    return ratings;
}

function getStarters(roster, depthChart) {
    // Try to get from depth chart first
    if (depthChart && depthChart.starters) {
        return depthChart.starters;
    }

    // Otherwise, get best players at each position
    const starters = [];
    const positionCounts = {
        'QB': 1, 'RB': 2, 'WR': 3, 'TE': 1, 'OL': 5,
        'DL': 4, 'LB': 3, 'CB': 2, 'S': 2,
        'K': 1, 'P': 1
    };

    const players = Array.isArray(roster) ? roster : (roster?.players || []);

    for (const [pos, count] of Object.entries(positionCounts)) {
        const posPlayers = players.filter(p => {
            const playerPos = p.position || p.header?.position;
            return normalizePosition(playerPos) === pos;
        });

        // Sort by overall and take top N
        posPlayers.sort((a, b) => getPlayerOverall(b) - getPlayerOverall(a));
        starters.push(...posPlayers.slice(0, count));
    }

    return starters;
}

function normalizePosition(pos) {
    const mapping = {
        'QB': 'QB', 'RB': 'RB', 'FB': 'RB', 'WR': 'WR', 'TE': 'TE',
        'OT': 'OL', 'OG': 'OL', 'C': 'OL', 'OL': 'OL',
        'LT': 'OL', 'RT': 'OL', 'LG': 'OL', 'RG': 'OL',
        'DE': 'DL', 'DT': 'DL', 'NT': 'DL', 'DL': 'DL',
        'LB': 'LB', 'MLB': 'LB', 'OLB': 'LB', 'ILB': 'LB',
        'CB': 'CB', 'DB': 'CB',
        'S': 'S', 'FS': 'S', 'SS': 'S',
        'K': 'K', 'P': 'P'
    };
    return mapping[pos] || pos;
}

function getPlayerOverall(player) {
    if (!player) return 50;
    return player.overall || player.header?.overall ||
           player.attributes?.overall || 50;
}

function avgOverall(players) {
    if (!players || players.length === 0) return 0;
    const sum = players.reduce((acc, p) => acc + getPlayerOverall(p), 0);
    return sum / players.length;
}

// =============================================
// GAME STATE (for individual game simulation)
// =============================================

// NOTE: Named "SimGameState" to avoid conflict with main.js "GameState"
class SimGameState {
    constructor(homeTeam, awayTeam) {
        this.homeTeam = homeTeam;
        this.awayTeam = awayTeam;

        this.homeScore = 0;
        this.awayScore = 0;

        this.quarter = 1;
        this.timeRemaining = QUARTER_LENGTH_MINUTES * 60; // in seconds
        this.possession = 'home'; // 'home' or 'away'
        this.ballPosition = 25; // Yards from own endzone
        this.down = 1;
        this.yardsToGo = 10;

        this.homeStats = this.initStats();
        this.awayStats = this.initStats();

        this.playByPlay = [];
        this.drives = [];
        this.currentDrive = null;

        this.isGameOver = false;
    }

    initStats() {
        return {
            // Passing
            passAttempts: 0,
            passCompletions: 0,
            passYards: 0,
            passTDs: 0,
            interceptions: 0,

            // Rushing
            rushAttempts: 0,
            rushYards: 0,
            rushTDs: 0,
            fumbles: 0,

            // Receiving
            receptions: 0,
            receivingYards: 0,
            receivingTDs: 0,

            // Defense
            sacks: 0,
            tacklesForLoss: 0,
            defensiveINTs: 0,
            fumblesRecovered: 0,
            defensiveTDs: 0,

            // Special Teams
            fieldGoalAttempts: 0,
            fieldGoalsMade: 0,
            extraPointAttempts: 0,
            extraPointsMade: 0,
            puntYards: 0,
            punts: 0,
            kickoffReturnYards: 0,
            puntReturnYards: 0,

            // General
            firstDowns: 0,
            thirdDownAttempts: 0,
            thirdDownConversions: 0,
            fourthDownAttempts: 0,
            fourthDownConversions: 0,
            totalYards: 0,
            turnovers: 0,
            timeOfPossession: 0,
            penalties: 0,
            penaltyYards: 0
        };
    }

    getCurrentStats() {
        return this.possession === 'home' ? this.homeStats : this.awayStats;
    }

    getOpponentStats() {
        return this.possession === 'home' ? this.awayStats : this.homeStats;
    }

    getCurrentTeam() {
        return this.possession === 'home' ? this.homeTeam : this.awayTeam;
    }

    getDefendingTeam() {
        return this.possession === 'home' ? this.awayTeam : this.homeTeam;
    }

    addPlay(play) {
        this.playByPlay.push({
            quarter: this.quarter,
            time: this.formatTime(),
            ...play
        });

        if (this.currentDrive) {
            this.currentDrive.plays.push(play);
        }
    }

    formatTime() {
        const minutes = Math.floor(this.timeRemaining / 60);
        const seconds = this.timeRemaining % 60;
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }

    startDrive() {
        this.currentDrive = {
            team: this.possession,
            startPosition: this.ballPosition,
            startQuarter: this.quarter,
            startTime: this.timeRemaining,
            plays: [],
            result: null,
            yards: 0
        };
        this.drives.push(this.currentDrive);
    }

    endDrive(result) {
        if (this.currentDrive) {
            this.currentDrive.result = result;
            this.currentDrive.endPosition = this.ballPosition;
            this.currentDrive.yards = this.possession === 'home'
                ? this.ballPosition - this.currentDrive.startPosition
                : (100 - this.ballPosition) - (100 - this.currentDrive.startPosition);
        }
        this.currentDrive = null;
    }
}

// =============================================
// PLAY SIMULATION
// =============================================

function simulatePlay(gameState, offenseRatings, defenseRatings) {
    const playType = selectPlayType(gameState, offenseRatings);
    let result;

    switch (playType) {
        case 'run':
            result = simulateRun(gameState, offenseRatings, defenseRatings);
            break;
        case 'shortPass':
            result = simulatePass(gameState, offenseRatings, defenseRatings, 'short');
            break;
        case 'mediumPass':
            result = simulatePass(gameState, offenseRatings, defenseRatings, 'medium');
            break;
        case 'longPass':
            result = simulatePass(gameState, offenseRatings, defenseRatings, 'long');
            break;
        case 'screen':
            result = simulateScreen(gameState, offenseRatings, defenseRatings);
            break;
        case 'punt':
            result = simulatePunt(gameState, offenseRatings);
            break;
        case 'fieldGoal':
            result = simulateFieldGoal(gameState, offenseRatings);
            break;
        default:
            result = simulateRun(gameState, offenseRatings, defenseRatings);
    }

    return result;
}

function selectPlayType(gameState, offenseRatings) {
    // Special situations
    if (gameState.down === 4) {
        const yardsToEndzone = 100 - gameState.ballPosition;

        // Field goal range (roughly)
        if (yardsToEndzone <= 40) {
            return DICE.d100() <= 70 ? 'fieldGoal' : 'punt';
        }

        // 4th and short, might go for it
        if (gameState.yardsToGo <= 2 && gameState.ballPosition > 50) {
            return DICE.d100() <= 40 ? 'run' : 'punt';
        }

        return 'punt';
    }

    // Normal play selection based on situation
    const roll = DICE.d100();
    let cumulative = 0;

    // Adjust distribution based on game situation
    let distribution = { ...BASE_PLAY_DISTRIBUTION };

    // Behind late? Pass more
    // Ahead late? Run more
    // Long yardage? Pass more
    if (gameState.yardsToGo > 7) {
        distribution.run -= 0.15;
        distribution.mediumPass += 0.10;
        distribution.longPass += 0.05;
    } else if (gameState.yardsToGo <= 3) {
        distribution.run += 0.15;
        distribution.longPass -= 0.10;
        distribution.mediumPass -= 0.05;
    }

    for (const [play, prob] of Object.entries(distribution)) {
        cumulative += prob * 100;
        if (roll <= cumulative) {
            return play;
        }
    }

    return 'run';
}

function simulateRun(gameState, offense, defense) {
    const stats = gameState.getCurrentStats();
    stats.rushAttempts++;

    // Base yards: offense rushing vs defense run stopping
    const offenseRoll = DICE.d20() + Math.floor(offense.rushingGame / 5);
    const defenseRoll = DICE.d20() + Math.floor(defense.runDefense / 5);

    let yards = offenseRoll - defenseRoll;

    // Add variance
    yards += DICE.d6() - 3; // -2 to +3 variance

    // Clamp yards
    yards = Math.max(-5, Math.min(yards, 25));

    // Big play chance
    if (DICE.d100() <= 5 && yards > 0) {
        yards += DICE.dX(20); // Potential big play
    }

    // Fumble chance (2%)
    const fumbled = DICE.d100() <= 2;
    if (fumbled) {
        stats.fumbles++;
        stats.turnovers++;
        return {
            type: 'run',
            yards: yards,
            fumble: true,
            description: `Run for ${yards} yards, FUMBLE! Recovered by defense.`
        };
    }

    stats.rushYards += yards;
    stats.totalYards += yards;

    // Check for touchdown
    const newPosition = gameState.ballPosition + yards;
    if (newPosition >= 100) {
        stats.rushTDs++;
        return {
            type: 'run',
            yards: 100 - gameState.ballPosition,
            touchdown: true,
            description: `TOUCHDOWN! ${100 - gameState.ballPosition} yard rushing TD!`
        };
    }

    return {
        type: 'run',
        yards: yards,
        description: `Run for ${yards > 0 ? '+' : ''}${yards} yards`
    };
}

function simulatePass(gameState, offense, defense, passType) {
    const stats = gameState.getCurrentStats();
    stats.passAttempts++;

    // Completion difficulty by pass type
    const baseDifficulty = {
        short: 65,
        medium: 50,
        long: 35
    };

    // Yard ranges by pass type
    const yardRanges = {
        short: { min: 1, max: 8 },
        medium: { min: 5, max: 18 },
        long: { min: 15, max: 45 }
    };

    // Calculate completion chance
    const offenseBonus = Math.floor((offense.passingGame - 50) / 2);
    const defenseBonus = Math.floor((defense.passDefense - 50) / 2);
    const completionChance = baseDifficulty[passType] + offenseBonus - defenseBonus;

    const completionRoll = DICE.d100();

    // Sack chance (8%)
    if (DICE.d100() <= 8) {
        const sackYards = -(DICE.d6() + 2);
        gameState.getOpponentStats().sacks++;
        return {
            type: 'pass',
            yards: sackYards,
            sack: true,
            description: `SACK! Loss of ${Math.abs(sackYards)} yards`
        };
    }

    // Interception chance
    const intChance = passType === 'long' ? 5 : passType === 'medium' ? 3 : 2;
    if (DICE.d100() <= intChance) {
        stats.interceptions++;
        stats.turnovers++;
        gameState.getOpponentStats().defensiveINTs++;
        return {
            type: 'pass',
            yards: 0,
            interception: true,
            description: `INTERCEPTED! Pass picked off by the defense.`
        };
    }

    // Incomplete
    if (completionRoll > completionChance) {
        return {
            type: 'pass',
            yards: 0,
            incomplete: true,
            description: `Incomplete pass`
        };
    }

    // Complete!
    stats.passCompletions++;
    stats.receptions++;

    const range = yardRanges[passType];
    let yards = DICE.dX(range.max - range.min) + range.min;

    // YAC (Yards After Catch)
    if (DICE.d100() <= 30) {
        yards += DICE.d6();
    }

    stats.passYards += yards;
    stats.receivingYards += yards;
    stats.totalYards += yards;

    // Check for touchdown
    const newPosition = gameState.ballPosition + yards;
    if (newPosition >= 100) {
        stats.passTDs++;
        stats.receivingTDs++;
        return {
            type: 'pass',
            yards: 100 - gameState.ballPosition,
            touchdown: true,
            description: `TOUCHDOWN! ${100 - gameState.ballPosition} yard passing TD!`
        };
    }

    return {
        type: 'pass',
        yards: yards,
        description: `Pass complete for ${yards} yards`
    };
}

function simulateScreen(gameState, offense, defense) {
    // Screen passes are safer but dependent on blocking
    const stats = gameState.getCurrentStats();
    stats.passAttempts++;

    const completionChance = 75 + Math.floor((offense.offensiveLine - 50) / 3);

    if (DICE.d100() > completionChance) {
        return {
            type: 'screen',
            yards: 0,
            incomplete: true,
            description: 'Screen pass incomplete'
        };
    }

    stats.passCompletions++;
    stats.receptions++;

    // Screen yards depend heavily on blocking
    const blockingBonus = Math.floor((offense.offensiveLine - defense.defensiveLine) / 5);
    let yards = DICE.d6() + DICE.d6() + blockingBonus;

    // Big play potential
    if (DICE.d100() <= 10) {
        yards += DICE.dX(15);
    }

    yards = Math.max(-2, yards);

    stats.passYards += yards;
    stats.receivingYards += yards;
    stats.totalYards += yards;

    const newPosition = gameState.ballPosition + yards;
    if (newPosition >= 100) {
        stats.passTDs++;
        stats.receivingTDs++;
        return {
            type: 'screen',
            yards: 100 - gameState.ballPosition,
            touchdown: true,
            description: `TOUCHDOWN! Screen pass for ${100 - gameState.ballPosition} yards!`
        };
    }

    return {
        type: 'screen',
        yards: yards,
        description: `Screen pass for ${yards} yards`
    };
}

function simulatePunt(gameState, offense) {
    const stats = gameState.getCurrentStats();
    stats.punts++;

    const puntYards = 35 + DICE.dX(15) + Math.floor((offense.kickingGame - 50) / 5);
    stats.puntYards += puntYards;

    // Touchback chance
    const landingSpot = gameState.ballPosition + puntYards;
    if (landingSpot >= 100) {
        return {
            type: 'punt',
            yards: puntYards,
            touchback: true,
            newPosition: 20, // Touchback
            description: `Punt of ${puntYards} yards, touchback`
        };
    }

    // Return yards
    const returnYards = DICE.dX(12);
    const netPunt = puntYards - returnYards;

    return {
        type: 'punt',
        yards: puntYards,
        returnYards: returnYards,
        newPosition: 100 - (gameState.ballPosition + netPunt),
        description: `Punt of ${puntYards} yards, returned ${returnYards} yards`
    };
}

function simulateFieldGoal(gameState, offense) {
    const stats = gameState.getCurrentStats();
    stats.fieldGoalAttempts++;

    const distance = (100 - gameState.ballPosition) + 17; // Add 17 for endzone + hold

    // Base accuracy decreases with distance
    let accuracy = 90 - (distance - 20) * 1.5;
    accuracy += Math.floor((offense.kickingGame - 50) / 3);
    accuracy = Math.max(20, Math.min(95, accuracy));

    const made = DICE.d100() <= accuracy;

    if (made) {
        stats.fieldGoalsMade++;
        return {
            type: 'fieldGoal',
            distance: distance,
            made: true,
            points: 3,
            description: `${distance} yard field goal is GOOD!`
        };
    }

    return {
        type: 'fieldGoal',
        distance: distance,
        made: false,
        description: `${distance} yard field goal is NO GOOD`
    };
}

function simulateExtraPoint(gameState, offense) {
    const stats = gameState.getCurrentStats();
    stats.extraPointAttempts++;

    const accuracy = 95 + Math.floor((offense.kickingGame - 50) / 10);
    const made = DICE.d100() <= accuracy;

    if (made) {
        stats.extraPointsMade++;
        return { made: true, points: 1 };
    }

    return { made: false, points: 0 };
}

// =============================================
// GAME FLOW
// =============================================

function simulateGame(homeTeam, awayTeam, homeRoster, awayRoster) {
    console.log(`[Game Sim] Starting game: ${homeTeam.name} vs ${awayTeam.name}`);

    // Calculate team ratings
    const homeRatings = calculateTeamRatings(homeRoster, homeTeam.depthChart);
    const awayRatings = calculateTeamRatings(awayRoster, awayTeam.depthChart);

    console.log(`[Game Sim] Home ratings:`, homeRatings);
    console.log(`[Game Sim] Away ratings:`, awayRatings);

    // Initialize game state
    const game = new SimGameState(homeTeam, awayTeam);

    // Coin toss - away team receives first (typical)
    game.possession = 'away';
    game.ballPosition = 25; // Start at 25 yard line after kickoff
    game.startDrive();

    // Simulate game
    while (!game.isGameOver) {
        simulatePossession(game, homeRatings, awayRatings);

        // Check for end of game
        if (game.quarter > QUARTERS && game.homeScore !== game.awayScore) {
            game.isGameOver = true;
        }

        // Safety valve - prevent infinite loops
        if (game.playByPlay.length > 200) {
            console.warn('[Game Sim] Hit play limit, ending game');
            game.isGameOver = true;
        }
    }

    // Generate game summary
    const summary = generateGameSummary(game);

    console.log(`[Game Sim] Final: ${homeTeam.name} ${game.homeScore} - ${awayTeam.name} ${game.awayScore}`);

    return {
        homeScore: game.homeScore,
        awayScore: game.awayScore,
        homeStats: game.homeStats,
        awayStats: game.awayStats,
        playByPlay: game.playByPlay,
        drives: game.drives,
        summary: summary
    };
}

function simulatePossession(game, homeRatings, awayRatings) {
    const offense = game.possession === 'home' ? homeRatings : awayRatings;
    const defense = game.possession === 'home' ? awayRatings : homeRatings;

    // Simulate a play
    const result = simulatePlay(game, offense, defense);
    game.addPlay(result);

    // Update time
    const timeUsed = SECONDS_PER_PLAY + DICE.dX(10) - 5;
    game.timeRemaining -= timeUsed;
    game.getCurrentStats().timeOfPossession += timeUsed;

    // Handle play result
    if (result.touchdown) {
        handleTouchdown(game, offense);
        return;
    }

    if (result.fumble || result.interception) {
        handleTurnover(game);
        return;
    }

    if (result.type === 'punt') {
        handlePunt(game, result);
        return;
    }

    if (result.type === 'fieldGoal') {
        handleFieldGoal(game, result);
        return;
    }

    // Normal play - update position and down
    game.ballPosition += result.yards;

    // Check for safety
    if (game.ballPosition <= 0) {
        handleSafety(game);
        return;
    }

    // Update downs
    if (result.yards >= game.yardsToGo) {
        // First down!
        game.down = 1;
        game.yardsToGo = 10;
        game.getCurrentStats().firstDowns++;
    } else {
        game.down++;
        game.yardsToGo -= result.yards;

        // Turnover on downs
        if (game.down > 4) {
            game.endDrive('turnoverOnDowns');
            switchPossession(game);
            return;
        }
    }

    // Check for quarter end
    if (game.timeRemaining <= 0) {
        handleQuarterEnd(game);
    }
}

function handleTouchdown(game, offense) {
    // Add 6 points
    if (game.possession === 'home') {
        game.homeScore += 6;
    } else {
        game.awayScore += 6;
    }

    // Extra point attempt
    const xp = simulateExtraPoint(game, offense);
    if (xp.made) {
        if (game.possession === 'home') {
            game.homeScore += 1;
        } else {
            game.awayScore += 1;
        }
    }

    game.addPlay({
        type: 'extraPoint',
        made: xp.made,
        description: xp.made ? 'Extra point is GOOD' : 'Extra point NO GOOD'
    });

    game.endDrive('touchdown');

    // Kickoff - other team gets ball
    switchPossession(game);
    game.ballPosition = 25; // After kickoff
    game.startDrive();
}

function handleTurnover(game) {
    game.endDrive('turnover');
    switchPossession(game);
    game.ballPosition = 100 - game.ballPosition; // Flip field position
    game.startDrive();
}

function handlePunt(game, result) {
    game.endDrive('punt');
    switchPossession(game);
    game.ballPosition = result.newPosition || 20;
    game.startDrive();
}

function handleFieldGoal(game, result) {
    if (result.made) {
        if (game.possession === 'home') {
            game.homeScore += 3;
        } else {
            game.awayScore += 3;
        }
        game.endDrive('fieldGoal');
        switchPossession(game);
        game.ballPosition = 25; // After kickoff
    } else {
        game.endDrive('missedFG');
        switchPossession(game);
        game.ballPosition = 100 - game.ballPosition; // Ball at spot of kick
    }
    game.startDrive();
}

function handleSafety(game) {
    // Defense scores 2 points
    if (game.possession === 'home') {
        game.awayScore += 2;
    } else {
        game.homeScore += 2;
    }

    game.addPlay({
        type: 'safety',
        description: 'SAFETY! 2 points for the defense!'
    });

    game.endDrive('safety');

    // Team that gave up safety punts from 20
    game.ballPosition = 20;
    const puntResult = simulatePunt(game, { kickingGame: 50 });
    game.addPlay(puntResult);

    switchPossession(game);
    game.ballPosition = puntResult.newPosition || 40;
    game.startDrive();
}

function switchPossession(game) {
    game.possession = game.possession === 'home' ? 'away' : 'home';
    game.down = 1;
    game.yardsToGo = 10;
}

function handleQuarterEnd(game) {
    game.quarter++;
    game.timeRemaining = QUARTER_LENGTH_MINUTES * 60;

    // Switch possession at half
    if (game.quarter === 3) {
        // Home team receives second half
        game.endDrive('endOfHalf');
        game.possession = 'home';
        game.ballPosition = 25;
        game.down = 1;
        game.yardsToGo = 10;
        game.startDrive();
    }

    if (game.quarter > QUARTERS) {
        game.isGameOver = true;
    }
}

function generateGameSummary(game) {
    return {
        finalScore: {
            home: game.homeScore,
            away: game.awayScore
        },
        winner: game.homeScore > game.awayScore ? 'home' :
                game.awayScore > game.homeScore ? 'away' : 'tie',
        totalPlays: game.playByPlay.length,
        homeStats: {
            totalYards: game.homeStats.totalYards,
            passingYards: game.homeStats.passYards,
            rushingYards: game.homeStats.rushYards,
            turnovers: game.homeStats.turnovers,
            firstDowns: game.homeStats.firstDowns,
            timeOfPossession: formatTimeOfPossession(game.homeStats.timeOfPossession)
        },
        awayStats: {
            totalYards: game.awayStats.totalYards,
            passingYards: game.awayStats.passYards,
            rushingYards: game.awayStats.rushYards,
            turnovers: game.awayStats.turnovers,
            firstDowns: game.awayStats.firstDowns,
            timeOfPossession: formatTimeOfPossession(game.awayStats.timeOfPossession)
        }
    };
}

function formatTimeOfPossession(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// =============================================
// QUICK SIM (for simulating many games fast)
// =============================================

function quickSimGame(homeRating, awayRating) {
    // Simplified simulation for bulk games
    const homeAdvantage = 3; // Home field advantage
    const homeAdjusted = homeRating + homeAdvantage;

    // Base scores influenced by team ratings
    let homeScore = Math.round(14 + (homeAdjusted / 10) + DICE.dX(14));
    let awayScore = Math.round(14 + (awayRating / 10) + DICE.dX(14));

    // Rating difference affects outcome
    const ratingDiff = homeAdjusted - awayRating;
    const favoredBonus = Math.round(ratingDiff / 5);

    if (ratingDiff > 0) {
        homeScore += DICE.dX(Math.abs(favoredBonus));
    } else {
        awayScore += DICE.dX(Math.abs(favoredBonus));
    }

    // Ensure scores are reasonable (7-56 range typical for HS)
    homeScore = Math.max(0, Math.min(63, homeScore));
    awayScore = Math.max(0, Math.min(63, awayScore));

    return {
        homeScore,
        awayScore,
        winner: homeScore > awayScore ? 'home' : 'away'
    };
}

// =============================================
// EXPORTS
// =============================================

window.GAME_SIM_VERSION = GAME_SIM_VERSION;
window.simulateGame = simulateGame;
window.quickSimGame = quickSimGame;
window.calculateTeamRatings = calculateTeamRatings;
window.SimGameState = SimGameState; // Renamed to avoid conflict with main.js GameState

console.log(`[Game Simulation] v${GAME_SIM_VERSION} loaded`);
