/**
 * =============================================================================
 * HIGH SCHOOL FOOTBALL SIM - Stats Display System
 * =============================================================================
 *
 * @file        stats-display.js
 * @version     1.0.0
 * @author      Football Sim Team
 * @description Displays player and team statistics in various formats.
 *              Includes season stats, game logs, and leaderboards.
 *
 * DEPENDENCIES:
 *   - config.js (GameConfig)
 *   - game-simulation.js (for stat structure)
 *   - roster-manager.js (for player data)
 *   - schedule-generator.js (for standings)
 *
 * EXPORTS (window):
 *   - StatsManager (main stats tracking object)
 *   - renderTeamStats(containerId, teamId)
 *   - renderPlayerStats(containerId, playerId)
 *   - renderLeaderboards(containerId, category)
 *   - renderGameLog(containerId, teamId)
 *
 * CHANGELOG:
 *   v1.0.0 - Initial release
 *          - Team stats display
 *          - Player stats display
 *          - Season leaderboards
 *          - Game log history
 *
 * TODO:
 *   - [ ] Career stats tracking
 *   - [ ] Season records
 *   - [ ] All-time records
 *   - [ ] Stat comparison tool
 *   - [ ] Export stats to CSV
 * =============================================================================
 */

// =============================================
// VERSION & CONFIGURATION
// =============================================

const STATS_DISPLAY_VERSION = '1.0.0';

/**
 * Stats Configuration
 */
const STATS_CONFIG = {
    // Categories for leaderboards
    leaderboardCategories: {
        passing: ['passYards', 'passTDs', 'completionPct', 'qbRating'],
        rushing: ['rushYards', 'rushTDs', 'yardsPerCarry', 'rushAttempts'],
        receiving: ['recYards', 'receptions', 'recTDs', 'yardsPerCatch'],
        defense: ['tackles', 'sacks', 'interceptions', 'forcedFumbles'],
        kicking: ['fieldGoalPct', 'fieldGoalsMade', 'longestFG', 'extraPointPct']
    },

    // Display names for stats
    statNames: {
        passYards: 'Passing Yards',
        passTDs: 'Passing TDs',
        passAttempts: 'Pass Attempts',
        passCompletions: 'Completions',
        completionPct: 'Completion %',
        interceptions: 'Interceptions',
        qbRating: 'QB Rating',
        rushYards: 'Rushing Yards',
        rushTDs: 'Rushing TDs',
        rushAttempts: 'Rush Attempts',
        yardsPerCarry: 'Yards/Carry',
        recYards: 'Receiving Yards',
        receptions: 'Receptions',
        recTDs: 'Receiving TDs',
        yardsPerCatch: 'Yards/Catch',
        tackles: 'Tackles',
        sacks: 'Sacks',
        forcedFumbles: 'Forced Fumbles',
        fumblesRecovered: 'Fumbles Rec.',
        defensiveINTs: 'INTs',
        fieldGoalsMade: 'FG Made',
        fieldGoalAttempts: 'FG Attempts',
        fieldGoalPct: 'FG %',
        longestFG: 'Longest FG',
        extraPointsMade: 'XP Made',
        extraPointPct: 'XP %',
        totalYards: 'Total Yards',
        firstDowns: 'First Downs',
        turnovers: 'Turnovers',
        timeOfPossession: 'Time of Poss.'
    }
};

// =============================================
// STATS MANAGER
// =============================================

/**
 * Central stats tracking and management
 */
const StatsManager = {
    // Season stats by team
    teamStats: {},

    // Season stats by player
    playerStats: {},

    // Game logs
    gameLogs: [],

    // Leaderboards cache
    leaderboards: {},

    /**
     * Initialize stats for a team
     */
    initTeamStats(teamId) {
        if (!this.teamStats[teamId]) {
            this.teamStats[teamId] = {
                teamId: teamId,
                games: 0,
                wins: 0,
                losses: 0,
                // Offense
                totalYards: 0,
                passYards: 0,
                rushYards: 0,
                passTDs: 0,
                rushTDs: 0,
                passAttempts: 0,
                passCompletions: 0,
                rushAttempts: 0,
                firstDowns: 0,
                turnovers: 0,
                // Defense
                pointsAllowed: 0,
                yardsAllowed: 0,
                sacks: 0,
                interceptions: 0,
                fumblesRecovered: 0,
                // Special Teams
                fieldGoalsMade: 0,
                fieldGoalAttempts: 0,
                puntYards: 0,
                punts: 0,
                // Points
                pointsFor: 0,
                pointsAgainst: 0
            };
        }
        return this.teamStats[teamId];
    },

    /**
     * Initialize stats for a player
     */
    initPlayerStats(playerId, playerInfo = {}) {
        if (!this.playerStats[playerId]) {
            this.playerStats[playerId] = {
                playerId: playerId,
                name: playerInfo.name || 'Unknown',
                position: playerInfo.position || 'ATH',
                teamId: playerInfo.teamId || null,
                games: 0,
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
                recYards: 0,
                recTDs: 0,
                targets: 0,
                // Defense
                tackles: 0,
                sacks: 0,
                tacklesForLoss: 0,
                defensiveINTs: 0,
                passDefended: 0,
                forcedFumbles: 0,
                fumblesRecovered: 0,
                // Kicking
                fieldGoalsMade: 0,
                fieldGoalAttempts: 0,
                longestFG: 0,
                extraPointsMade: 0,
                extraPointAttempts: 0,
                puntYards: 0,
                punts: 0
            };
        }
        return this.playerStats[playerId];
    },

    /**
     * Record game stats from simulation result
     */
    recordGameStats(gameResult, homeTeamId, awayTeamId) {
        // Update team stats
        const homeStats = this.initTeamStats(homeTeamId);
        const awayStats = this.initTeamStats(awayTeamId);

        // Home team
        homeStats.games++;
        homeStats.pointsFor += gameResult.homeScore;
        homeStats.pointsAgainst += gameResult.awayScore;
        if (gameResult.homeScore > gameResult.awayScore) {
            homeStats.wins++;
        } else {
            homeStats.losses++;
        }

        // Merge in detailed stats if available
        if (gameResult.homeStats) {
            this.mergeStats(homeStats, gameResult.homeStats);
        }

        // Away team
        awayStats.games++;
        awayStats.pointsFor += gameResult.awayScore;
        awayStats.pointsAgainst += gameResult.homeScore;
        if (gameResult.awayScore > gameResult.homeScore) {
            awayStats.wins++;
        } else {
            awayStats.losses++;
        }

        if (gameResult.awayStats) {
            this.mergeStats(awayStats, gameResult.awayStats);
        }

        // Add to game log
        this.gameLogs.push({
            week: gameResult.week || this.gameLogs.length + 1,
            homeTeamId: homeTeamId,
            awayTeamId: awayTeamId,
            homeScore: gameResult.homeScore,
            awayScore: gameResult.awayScore,
            homeStats: gameResult.homeStats,
            awayStats: gameResult.awayStats
        });

        // Clear leaderboard cache
        this.leaderboards = {};
    },

    /**
     * Merge game stats into season stats
     */
    mergeStats(seasonStats, gameStats) {
        const statKeys = [
            'totalYards', 'passYards', 'rushYards', 'passTDs', 'rushTDs',
            'passAttempts', 'passCompletions', 'rushAttempts', 'firstDowns',
            'turnovers', 'sacks', 'interceptions', 'fumblesRecovered',
            'fieldGoalsMade', 'fieldGoalAttempts', 'puntYards', 'punts'
        ];

        statKeys.forEach(key => {
            if (gameStats[key] !== undefined) {
                seasonStats[key] = (seasonStats[key] || 0) + gameStats[key];
            }
        });
    },

    /**
     * Calculate derived stats
     */
    calculateDerivedStats(stats) {
        const derived = { ...stats };

        // Completion percentage
        if (stats.passAttempts > 0) {
            derived.completionPct = ((stats.passCompletions / stats.passAttempts) * 100).toFixed(1);
        } else {
            derived.completionPct = '0.0';
        }

        // Yards per carry
        if (stats.rushAttempts > 0) {
            derived.yardsPerCarry = (stats.rushYards / stats.rushAttempts).toFixed(1);
        } else {
            derived.yardsPerCarry = '0.0';
        }

        // Yards per catch
        if (stats.receptions > 0) {
            derived.yardsPerCatch = (stats.recYards / stats.receptions).toFixed(1);
        } else {
            derived.yardsPerCatch = '0.0';
        }

        // Field goal percentage
        if (stats.fieldGoalAttempts > 0) {
            derived.fieldGoalPct = ((stats.fieldGoalsMade / stats.fieldGoalAttempts) * 100).toFixed(1);
        } else {
            derived.fieldGoalPct = '0.0';
        }

        // Points per game
        if (stats.games > 0) {
            derived.ppg = (stats.pointsFor / stats.games).toFixed(1);
            derived.papg = (stats.pointsAgainst / stats.games).toFixed(1);
        }

        return derived;
    },

    /**
     * Get leaderboard for a stat category
     */
    getLeaderboard(statKey, limit = 10) {
        // Check cache
        const cacheKey = `${statKey}_${limit}`;
        if (this.leaderboards[cacheKey]) {
            return this.leaderboards[cacheKey];
        }

        // Build leaderboard from player stats
        const players = Object.values(this.playerStats)
            .filter(p => p[statKey] !== undefined && p[statKey] > 0)
            .sort((a, b) => b[statKey] - a[statKey])
            .slice(0, limit);

        this.leaderboards[cacheKey] = players;
        return players;
    },

    /**
     * Get team leaderboard
     */
    getTeamLeaderboard(statKey, limit = 10) {
        return Object.values(this.teamStats)
            .filter(t => t[statKey] !== undefined)
            .sort((a, b) => b[statKey] - a[statKey])
            .slice(0, limit);
    }
};

// =============================================
// RENDER FUNCTIONS
// =============================================

/**
 * Render team stats display
 */
function renderTeamStats(containerId, teamId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const stats = StatsManager.teamStats[teamId];
    if (!stats) {
        container.innerHTML = '<p class="no-stats">No stats available yet. Play some games!</p>';
        return;
    }

    const derived = StatsManager.calculateDerivedStats(stats);

    container.innerHTML = `
        <div class="team-stats-display">
            <div class="stats-header">
                <h3>Team Statistics</h3>
                <span class="record">${stats.wins}-${stats.losses}</span>
            </div>

            <div class="stats-grid">
                <!-- Scoring -->
                <div class="stat-section">
                    <h4>Scoring</h4>
                    <div class="stat-row">
                        <span class="stat-label">Points Per Game</span>
                        <span class="stat-value">${derived.ppg || '0.0'}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Points Allowed/Game</span>
                        <span class="stat-value">${derived.papg || '0.0'}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Total Points</span>
                        <span class="stat-value">${stats.pointsFor}</span>
                    </div>
                </div>

                <!-- Offense -->
                <div class="stat-section">
                    <h4>Offense</h4>
                    <div class="stat-row">
                        <span class="stat-label">Total Yards</span>
                        <span class="stat-value">${stats.totalYards}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Passing Yards</span>
                        <span class="stat-value">${stats.passYards}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Rushing Yards</span>
                        <span class="stat-value">${stats.rushYards}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Pass TDs</span>
                        <span class="stat-value">${stats.passTDs}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Rush TDs</span>
                        <span class="stat-value">${stats.rushTDs}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">First Downs</span>
                        <span class="stat-value">${stats.firstDowns}</span>
                    </div>
                </div>

                <!-- Defense -->
                <div class="stat-section">
                    <h4>Defense</h4>
                    <div class="stat-row">
                        <span class="stat-label">Points Allowed</span>
                        <span class="stat-value">${stats.pointsAgainst}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Sacks</span>
                        <span class="stat-value">${stats.sacks}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Interceptions</span>
                        <span class="stat-value">${stats.interceptions}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Fumbles Recovered</span>
                        <span class="stat-value">${stats.fumblesRecovered}</span>
                    </div>
                </div>

                <!-- Turnovers -->
                <div class="stat-section">
                    <h4>Turnovers</h4>
                    <div class="stat-row">
                        <span class="stat-label">Turnovers</span>
                        <span class="stat-value ${stats.turnovers > 5 ? 'bad' : ''}">${stats.turnovers}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Takeaways</span>
                        <span class="stat-value good">${(stats.interceptions || 0) + (stats.fumblesRecovered || 0)}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Turnover Margin</span>
                        <span class="stat-value ${getMarginClass(stats)}">${getMargin(stats)}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

/**
 * Get turnover margin
 */
function getMargin(stats) {
    const takeaways = (stats.interceptions || 0) + (stats.fumblesRecovered || 0);
    const margin = takeaways - (stats.turnovers || 0);
    return margin >= 0 ? `+${margin}` : `${margin}`;
}

function getMarginClass(stats) {
    const takeaways = (stats.interceptions || 0) + (stats.fumblesRecovered || 0);
    const margin = takeaways - (stats.turnovers || 0);
    if (margin > 0) return 'good';
    if (margin < 0) return 'bad';
    return '';
}

/**
 * Render game log
 */
function renderGameLog(containerId, teamId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const games = StatsManager.gameLogs.filter(
        g => g.homeTeamId === teamId || g.awayTeamId === teamId
    );

    if (games.length === 0) {
        container.innerHTML = '<p class="no-stats">No games played yet.</p>';
        return;
    }

    let html = `
        <div class="game-log">
            <h3>Game Log</h3>
            <table class="game-log-table">
                <thead>
                    <tr>
                        <th>Week</th>
                        <th>Opponent</th>
                        <th>Result</th>
                        <th>Score</th>
                    </tr>
                </thead>
                <tbody>
    `;

    games.forEach(game => {
        const isHome = game.homeTeamId === teamId;
        const myScore = isHome ? game.homeScore : game.awayScore;
        const oppScore = isHome ? game.awayScore : game.homeScore;
        const oppId = isHome ? game.awayTeamId : game.homeTeamId;
        const won = myScore > oppScore;
        const locationPrefix = isHome ? 'vs' : '@';

        html += `
            <tr class="${won ? 'win' : 'loss'}">
                <td>${game.week}</td>
                <td>${locationPrefix} ${oppId}</td>
                <td class="result">${won ? 'W' : 'L'}</td>
                <td>${myScore} - ${oppScore}</td>
            </tr>
        `;
    });

    html += `
                </tbody>
            </table>
        </div>
    `;

    container.innerHTML = html;
}

/**
 * Render leaderboards
 */
function renderLeaderboards(containerId, category = 'passing') {
    const container = document.getElementById(containerId);
    if (!container) return;

    const categories = STATS_CONFIG.leaderboardCategories[category];
    if (!categories) {
        container.innerHTML = '<p class="no-stats">Invalid category</p>';
        return;
    }

    let html = `
        <div class="leaderboards">
            <div class="leaderboard-tabs">
                <button class="lb-tab ${category === 'passing' ? 'active' : ''}" onclick="renderLeaderboards('${containerId}', 'passing')">Passing</button>
                <button class="lb-tab ${category === 'rushing' ? 'active' : ''}" onclick="renderLeaderboards('${containerId}', 'rushing')">Rushing</button>
                <button class="lb-tab ${category === 'receiving' ? 'active' : ''}" onclick="renderLeaderboards('${containerId}', 'receiving')">Receiving</button>
                <button class="lb-tab ${category === 'defense' ? 'active' : ''}" onclick="renderLeaderboards('${containerId}', 'defense')">Defense</button>
            </div>
            <div class="leaderboard-content">
    `;

    categories.forEach(statKey => {
        const leaders = StatsManager.getLeaderboard(statKey, 5);
        const statName = STATS_CONFIG.statNames[statKey] || statKey;

        html += `
            <div class="leaderboard-column">
                <h4>${statName}</h4>
                <ol class="leader-list">
        `;

        if (leaders.length === 0) {
            html += '<li class="no-data">No data</li>';
        } else {
            leaders.forEach((player, index) => {
                html += `
                    <li>
                        <span class="rank">${index + 1}</span>
                        <span class="player-name">${player.name}</span>
                        <span class="player-pos">${player.position}</span>
                        <span class="stat-val">${player[statKey]}</span>
                    </li>
                `;
            });
        }

        html += `
                </ol>
            </div>
        `;
    });

    html += `
            </div>
        </div>
    `;

    container.innerHTML = html;
}

/**
 * Render box score for a specific game
 */
function renderBoxScore(containerId, gameIndex) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const game = StatsManager.gameLogs[gameIndex];
    if (!game) {
        container.innerHTML = '<p class="no-stats">Game not found</p>';
        return;
    }

    const homeStats = game.homeStats || {};
    const awayStats = game.awayStats || {};

    container.innerHTML = `
        <div class="box-score">
            <div class="box-score-header">
                <div class="team away">
                    <span class="team-name">${game.awayTeamId}</span>
                    <span class="score">${game.awayScore}</span>
                </div>
                <div class="vs">@</div>
                <div class="team home">
                    <span class="team-name">${game.homeTeamId}</span>
                    <span class="score">${game.homeScore}</span>
                </div>
            </div>

            <table class="box-score-table">
                <thead>
                    <tr>
                        <th>Stat</th>
                        <th>${game.awayTeamId}</th>
                        <th>${game.homeTeamId}</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Total Yards</td>
                        <td>${awayStats.totalYards || 0}</td>
                        <td>${homeStats.totalYards || 0}</td>
                    </tr>
                    <tr>
                        <td>Passing Yards</td>
                        <td>${awayStats.passYards || 0}</td>
                        <td>${homeStats.passYards || 0}</td>
                    </tr>
                    <tr>
                        <td>Rushing Yards</td>
                        <td>${awayStats.rushYards || 0}</td>
                        <td>${homeStats.rushYards || 0}</td>
                    </tr>
                    <tr>
                        <td>First Downs</td>
                        <td>${awayStats.firstDowns || 0}</td>
                        <td>${homeStats.firstDowns || 0}</td>
                    </tr>
                    <tr>
                        <td>Turnovers</td>
                        <td>${awayStats.turnovers || 0}</td>
                        <td>${homeStats.turnovers || 0}</td>
                    </tr>
                    <tr>
                        <td>Time of Poss.</td>
                        <td>${awayStats.timeOfPossession || '0:00'}</td>
                        <td>${homeStats.timeOfPossession || '0:00'}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    `;
}

// =============================================
// EXPORTS
// =============================================

window.STATS_DISPLAY_VERSION = STATS_DISPLAY_VERSION;
window.StatsManager = StatsManager;
window.renderTeamStats = renderTeamStats;
window.renderGameLog = renderGameLog;
window.renderLeaderboards = renderLeaderboards;
window.renderBoxScore = renderBoxScore;

console.log(`[Stats Display] v${STATS_DISPLAY_VERSION} loaded`);
