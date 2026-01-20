/**
 * =============================================================================
 * HIGH SCHOOL FOOTBALL SIM - Schedule Generator
 * =============================================================================
 *
 * @file        schedule-generator.js
 * @version     1.0.0
 * @author      Football Sim Team
 * @description Generates 10-game regular season schedules and manages standings.
 *              Works entirely client-side without backend API.
 *
 * DEPENDENCIES:
 *   - schools.js (SchoolDatabase)
 *   - game-simulation.js (simulateGame, quickSimGame)
 *
 * EXPORTS (window):
 *   - ScheduleState (global state object)
 *   - initializeScheduleSystem(schools)
 *   - generateTeamSchedule(teamId, allSchools)
 *   - advanceWeekAndSimulate(rosters)
 *   - getStandingsForState(standings, state)
 *   - getTeamSchedule(teamId)
 *   - getNextGame(teamId)
 *
 * SEASON STRUCTURE:
 *   Week 1-2:   Non-Conference Games
 *   Week 3-9:   Conference Games (same state)
 *   Week 10:    Rivalry Week
 *   Week 11+:   Playoffs (state-specific format)
 *   Final Week: State Championship
 *   Post-State: National Championship (Top 2 by poll)
 *
 * STATE-SPECIFIC PLAYOFFS (TODO - implement each):
 *   - Texas: 6 rounds, 4 teams per district advance
 *   - California: CIF Sections → State Bowl Games
 *   - Florida: Regional → State by classification
 *   - (Add more states as needed)
 *
 * CHANGELOG:
 *   v1.0.0 - Initial release
 *          - 10-game regular season
 *          - Basic league organization by state/classification
 *          - Standings tracking
 *          - Week simulation integration
 *
 * TODO:
 *   - [ ] Texas playoff format (6 rounds)
 *   - [ ] California CIF section playoffs
 *   - [ ] Florida classification playoffs
 *   - [ ] National Championship poll system
 *   - [ ] Rivalry game history tracking
 *   - [ ] Bye weeks
 *   - [ ] District/Section organization
 *   - [ ] Tiebreaker rules
 *   - [ ] Playoff seeding criteria
 * =============================================================================
 */

// =============================================
// VERSION & CONFIGURATION
// =============================================

const SCHEDULE_VERSION = '1.0.0';

/**
 * Schedule Configuration - Adjust for different season formats
 * @type {Object}
 */
const SCHEDULE_CONFIG = {
    // Season structure
    regularSeasonWeeks: 10,
    playoffWeeks: 4,  // Base - varies by state

    // Schedule composition
    nonConferenceWeeks: [1, 2],      // Weeks for non-conference games
    conferenceWeeks: [3, 4, 5, 6, 7, 8, 9],  // Conference games
    rivalryWeek: 10,                  // Traditional rivalry week

    // Classification (larger number = bigger school)
    classifications: ['1A', '2A', '3A', '4A', '5A', '6A'],

    // Playoff formats by state (to be expanded)
    playoffFormats: {
        'TX': {
            rounds: 6,
            teamsPerDistrict: 4,
            name: 'UIL Football Playoffs'
        },
        'CA': {
            rounds: 4,
            sections: 10,
            hasOpenDivision: true,
            name: 'CIF Football Playoffs'
        },
        'FL': {
            rounds: 4,
            hasMetroRural: true,
            name: 'FHSAA Football Playoffs'
        },
        'DEFAULT': {
            rounds: 4,
            teamsAdvance: 8,
            name: 'State Playoffs'
        }
    },

    // National Championship
    nationalChampionship: {
        enabled: true,
        week: 16,           // Week after state championships
        pollTop: 2,         // Top N teams play
        location: 'Neutral' // Could rotate
    }
};

// Derived constants
const REGULAR_SEASON_WEEKS = SCHEDULE_CONFIG.regularSeasonWeeks;
const PLAYOFF_WEEKS = SCHEDULE_CONFIG.playoffWeeks;

// =============================================
// LEAGUE STRUCTURE
// =============================================

/**
 * Organize schools into divisions based on state and size
 * For simplicity, we'll create regional divisions
 */
function organizeLeague(schools) {
    const league = {
        divisions: {},
        schoolsByState: {},
        schoolsByDivision: {}
    };

    // Group by state first
    schools.forEach(school => {
        const state = school.state || 'XX';
        if (!league.schoolsByState[state]) {
            league.schoolsByState[state] = [];
        }
        league.schoolsByState[state].push(school);
    });

    // Create divisions within each state (typically by size/classification)
    // Most states have 6A down to 1A
    for (const [state, stateSchools] of Object.entries(league.schoolsByState)) {
        // Sort by overall rating as proxy for school size/classification
        stateSchools.sort((a, b) => (b.overall || 50) - (a.overall || 50));

        const divisionSize = Math.ceil(stateSchools.length / 6);

        for (let i = 0; i < stateSchools.length; i++) {
            const divNum = Math.min(Math.floor(i / divisionSize) + 1, 6);
            const divName = `${state}_${7 - divNum}A`; // Invert so top teams are 6A

            if (!league.divisions[divName]) {
                league.divisions[divName] = {
                    name: divName,
                    state: state,
                    classification: `${7 - divNum}A`,
                    schools: []
                };
            }

            league.divisions[divName].schools.push(stateSchools[i]);
            league.schoolsByDivision[stateSchools[i].id] = divName;
        }
    }

    return league;
}

// =============================================
// SCHEDULE GENERATION
// =============================================

/**
 * Generate a full season schedule for a team
 */
function generateTeamSchedule(teamId, allSchools, existingRivalries = []) {
    const team = allSchools.find(s => s.id === teamId);
    if (!team) {
        console.error(`Team ${teamId} not found`);
        return [];
    }

    const schedule = [];
    const usedOpponents = new Set();

    // Get schools in same state for conference games
    const sameState = allSchools.filter(s =>
        s.state === team.state && s.id !== teamId
    );

    // Get nearby schools for non-conference
    const nearbySchools = allSchools.filter(s =>
        s.id !== teamId && !sameState.includes(s)
    ).slice(0, 50); // Limit for performance

    // Sort by similarity in rating (competitive matchups)
    const teamRating = team.overall || 50;
    sameState.sort((a, b) =>
        Math.abs((a.overall || 50) - teamRating) -
        Math.abs((b.overall || 50) - teamRating)
    );

    // Week 1-2: Non-conference / Out of state
    for (let week = 1; week <= 2; week++) {
        const opponent = findOpponent(nearbySchools, usedOpponents, teamRating);
        if (opponent) {
            usedOpponents.add(opponent.id);
            schedule.push({
                week: week,
                opponent: opponent,
                opponentId: opponent.id,
                home: week % 2 === 1, // Alternate home/away
                type: 'non-conference'
            });
        }
    }

    // Week 3-9: Conference games (same state)
    for (let week = 3; week <= 9; week++) {
        const opponent = findOpponent(sameState, usedOpponents, teamRating);
        if (opponent) {
            usedOpponents.add(opponent.id);
            schedule.push({
                week: week,
                opponent: opponent,
                opponentId: opponent.id,
                home: week % 2 === 0,
                type: 'conference'
            });
        }
    }

    // Week 10: Rivalry game or conference
    // Check for rivalry first
    let rivalryOpponent = null;
    if (team.rivalries && team.rivalries.length > 0) {
        const rivalId = team.rivalries[0];
        rivalryOpponent = allSchools.find(s => s.id === rivalId && !usedOpponents.has(s.id));
    }

    if (rivalryOpponent) {
        schedule.push({
            week: 10,
            opponent: rivalryOpponent,
            opponentId: rivalryOpponent.id,
            home: true, // Rivalry at home
            type: 'rivalry'
        });
    } else {
        const opponent = findOpponent(sameState, usedOpponents, teamRating);
        if (opponent) {
            schedule.push({
                week: 10,
                opponent: opponent,
                opponentId: opponent.id,
                home: true,
                type: 'conference'
            });
        }
    }

    return schedule;
}

/**
 * Find a suitable opponent
 */
function findOpponent(candidates, usedOpponents, teamRating) {
    // Filter out already scheduled opponents
    const available = candidates.filter(s => !usedOpponents.has(s.id));

    if (available.length === 0) return null;

    // Prefer opponents within 15 rating points
    const competitive = available.filter(s =>
        Math.abs((s.overall || 50) - teamRating) <= 15
    );

    if (competitive.length > 0) {
        // Random selection from competitive opponents
        return competitive[Math.floor(Math.random() * competitive.length)];
    }

    // Fallback to any available
    return available[Math.floor(Math.random() * available.length)];
}

/**
 * Generate full league schedule for all teams
 */
function generateFullLeagueSchedule(schools) {
    const allSchedules = {};
    const gamesByWeek = {};

    // Initialize weeks
    for (let week = 1; week <= REGULAR_SEASON_WEEKS; week++) {
        gamesByWeek[week] = [];
    }

    // Generate schedule for each team
    schools.forEach(school => {
        const schedule = generateTeamSchedule(school.id, schools);
        allSchedules[school.id] = schedule;

        // Add games to weekly schedule (avoid duplicates)
        schedule.forEach(game => {
            const existingGame = gamesByWeek[game.week].find(g =>
                (g.homeTeam === school.id && g.awayTeam === game.opponentId) ||
                (g.awayTeam === school.id && g.homeTeam === game.opponentId)
            );

            if (!existingGame) {
                gamesByWeek[game.week].push({
                    week: game.week,
                    homeTeam: game.home ? school.id : game.opponentId,
                    awayTeam: game.home ? game.opponentId : school.id,
                    homeSchool: game.home ? school : game.opponent,
                    awaySchool: game.home ? game.opponent : school,
                    type: game.type,
                    played: false,
                    homeScore: null,
                    awayScore: null
                });
            }
        });
    });

    return {
        schedules: allSchedules,
        gamesByWeek: gamesByWeek,
        totalGames: Object.values(gamesByWeek).reduce((sum, week) => sum + week.length, 0)
    };
}

// =============================================
// STANDINGS
// =============================================

function initializeStandings(schools) {
    const standings = {};

    schools.forEach(school => {
        standings[school.id] = {
            schoolId: school.id,
            school: school,
            wins: 0,
            losses: 0,
            conferenceWins: 0,
            conferenceLosses: 0,
            pointsFor: 0,
            pointsAgainst: 0,
            streak: 0, // positive = win streak, negative = losing streak
            lastFive: [] // Array of 'W' or 'L'
        };
    });

    return standings;
}

function updateStandings(standings, game) {
    if (!game.played) return;

    const homeStanding = standings[game.homeTeam];
    const awayStanding = standings[game.awayTeam];

    if (!homeStanding || !awayStanding) return;

    const homeWon = game.homeScore > game.awayScore;

    // Update home team
    homeStanding.pointsFor += game.homeScore;
    homeStanding.pointsAgainst += game.awayScore;

    if (homeWon) {
        homeStanding.wins++;
        if (game.type === 'conference') homeStanding.conferenceWins++;
        homeStanding.streak = homeStanding.streak > 0 ? homeStanding.streak + 1 : 1;
        homeStanding.lastFive.push('W');
    } else {
        homeStanding.losses++;
        if (game.type === 'conference') homeStanding.conferenceLosses++;
        homeStanding.streak = homeStanding.streak < 0 ? homeStanding.streak - 1 : -1;
        homeStanding.lastFive.push('L');
    }
    if (homeStanding.lastFive.length > 5) homeStanding.lastFive.shift();

    // Update away team
    awayStanding.pointsFor += game.awayScore;
    awayStanding.pointsAgainst += game.homeScore;

    if (!homeWon) {
        awayStanding.wins++;
        if (game.type === 'conference') awayStanding.conferenceWins++;
        awayStanding.streak = awayStanding.streak > 0 ? awayStanding.streak + 1 : 1;
        awayStanding.lastFive.push('W');
    } else {
        awayStanding.losses++;
        if (game.type === 'conference') awayStanding.conferenceLosses++;
        awayStanding.streak = awayStanding.streak < 0 ? awayStanding.streak - 1 : -1;
        awayStanding.lastFive.push('L');
    }
    if (awayStanding.lastFive.length > 5) awayStanding.lastFive.shift();
}

function getStandingsForState(standings, state) {
    return Object.values(standings)
        .filter(s => s.school && s.school.state === state)
        .sort((a, b) => {
            // Sort by wins, then conference wins, then point differential
            if (b.wins !== a.wins) return b.wins - a.wins;
            if (b.conferenceWins !== a.conferenceWins) return b.conferenceWins - a.conferenceWins;
            return (b.pointsFor - b.pointsAgainst) - (a.pointsFor - a.pointsAgainst);
        });
}

// =============================================
// WEEK SIMULATION
// =============================================

/**
 * Simulate all games for a given week
 */
function simulateWeek(weekNumber, gamesByWeek, standings, rosters = {}) {
    const games = gamesByWeek[weekNumber];
    if (!games) return [];

    const results = [];

    games.forEach(game => {
        if (game.played) {
            results.push(game);
            return;
        }

        // Get team ratings
        const homeRating = game.homeSchool?.overall || 50;
        const awayRating = game.awaySchool?.overall || 50;

        // Use quick sim for CPU vs CPU games
        let result;

        if (window.simulateGame && rosters[game.homeTeam] && rosters[game.awayTeam]) {
            // Full simulation if rosters available
            result = window.simulateGame(
                game.homeSchool,
                game.awaySchool,
                rosters[game.homeTeam],
                rosters[game.awayTeam]
            );
            game.homeScore = result.homeScore;
            game.awayScore = result.awayScore;
            game.stats = {
                home: result.homeStats,
                away: result.awayStats
            };
            game.playByPlay = result.playByPlay;
        } else if (window.quickSimGame) {
            // Quick simulation
            result = window.quickSimGame(homeRating, awayRating);
            game.homeScore = result.homeScore;
            game.awayScore = result.awayScore;
        } else {
            // Fallback basic simulation
            const homeAdvantage = 3;
            game.homeScore = Math.round(14 + (homeRating + homeAdvantage) / 5 + Math.random() * 21);
            game.awayScore = Math.round(14 + awayRating / 5 + Math.random() * 21);
        }

        game.played = true;

        // Update standings
        updateStandings(standings, game);

        results.push(game);
    });

    return results;
}

// =============================================
// SCHEDULE STATE MANAGER
// =============================================

const ScheduleState = {
    league: null,
    schedules: null,
    gamesByWeek: null,
    standings: null,
    currentWeek: 1,
    initialized: false
};

/**
 * Initialize the schedule system
 */
function initializeScheduleSystem(schools) {
    console.log(`[Schedule] Initializing with ${schools.length} schools`);

    // Organize league
    ScheduleState.league = organizeLeague(schools);

    // Generate schedules
    const scheduleData = generateFullLeagueSchedule(schools);
    ScheduleState.schedules = scheduleData.schedules;
    ScheduleState.gamesByWeek = scheduleData.gamesByWeek;

    // Initialize standings
    ScheduleState.standings = initializeStandings(schools);

    ScheduleState.currentWeek = 1;
    ScheduleState.initialized = true;

    console.log(`[Schedule] Generated ${scheduleData.totalGames} total games`);

    return ScheduleState;
}

/**
 * Get schedule for a specific team
 */
function getTeamSchedule(teamId) {
    if (!ScheduleState.initialized) return [];
    return ScheduleState.schedules[teamId] || [];
}

/**
 * Get next game for a team
 */
function getNextGame(teamId) {
    const schedule = getTeamSchedule(teamId);
    return schedule.find(game => game.week >= ScheduleState.currentWeek);
}

/**
 * Advance to next week and simulate games
 */
function advanceWeekAndSimulate(rosters = {}) {
    if (!ScheduleState.initialized) {
        console.warn('[Schedule] System not initialized');
        return null;
    }

    if (ScheduleState.currentWeek > REGULAR_SEASON_WEEKS) {
        console.log('[Schedule] Regular season complete');
        return null;
    }

    const results = simulateWeek(
        ScheduleState.currentWeek,
        ScheduleState.gamesByWeek,
        ScheduleState.standings,
        rosters
    );

    ScheduleState.currentWeek++;

    return {
        week: ScheduleState.currentWeek - 1,
        games: results,
        nextWeek: ScheduleState.currentWeek
    };
}

// =============================================
// EXPORTS
// =============================================

window.SCHEDULE_VERSION = SCHEDULE_VERSION;
window.ScheduleState = ScheduleState;

window.initializeScheduleSystem = initializeScheduleSystem;
window.generateTeamSchedule = generateTeamSchedule;
window.generateFullLeagueSchedule = generateFullLeagueSchedule;
window.getTeamSchedule = getTeamSchedule;
window.getNextGame = getNextGame;
window.advanceWeekAndSimulate = advanceWeekAndSimulate;
window.getStandingsForState = getStandingsForState;
window.organizeLeague = organizeLeague;

console.log(`[Schedule Generator] v${SCHEDULE_VERSION} loaded`);
