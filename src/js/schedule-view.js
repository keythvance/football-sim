/**
 * =============================================================================
 * HIGH SCHOOL FOOTBALL SIM - Schedule View System
 * =============================================================================
 *
 * @file        schedule-view.js
 * @version     1.0.0
 * @author      Football Sim Team
 * @description Displays team schedules, standings, and upcoming games.
 *              Provides visual schedule interface for the season.
 *
 * DEPENDENCIES:
 *   - config.js (GameConfig)
 *   - schedule-generator.js (ScheduleState, getTeamSchedule)
 *   - schools.js (SchoolDatabase)
 *
 * EXPORTS (window):
 *   - renderSchedule(containerId, teamId)
 *   - renderStandings(containerId, state)
 *   - renderUpcomingGame(containerId, teamId)
 *   - renderWeeklySchedule(containerId, week)
 *   - updateScheduleDisplay()
 *
 * CHANGELOG:
 *   v1.0.0 - Initial release
 *          - Team schedule display
 *          - State standings table
 *          - Upcoming game preview
 *          - Weekly schedule view
 *
 * TODO:
 *   - [ ] Playoff bracket visualization
 *   - [ ] Schedule export/print
 *   - [ ] Interactive schedule editing
 *   - [ ] Conference standings
 *   - [ ] Head-to-head records
 * =============================================================================
 */

// =============================================
// VERSION & CONFIGURATION
// =============================================

const SCHEDULE_VIEW_VERSION = '1.0.0';

/**
 * Schedule View Configuration
 */
const SCHEDULE_VIEW_CONFIG = {
    // Result colors
    resultColors: {
        win: '#48bb78',
        loss: '#f56565',
        pending: '#a0aec0'
    },

    // Game type labels
    gameTypeLabels: {
        'non-conference': 'Non-Conf',
        'conference': 'Conf',
        'rivalry': 'Rivalry',
        'playoff': 'Playoff'
    }
};

// =============================================
// SCHEDULE RENDERING
// =============================================

/**
 * Render full season schedule for a team
 */
function renderSchedule(containerId, teamId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Get schedule from schedule generator
    const schedule = window.getTeamSchedule ? window.getTeamSchedule(teamId) : [];
    const currentWeek = window.ScheduleState?.currentWeek || 1;

    if (schedule.length === 0) {
        container.innerHTML = `
            <div class="schedule-empty">
                <i class="fas fa-calendar-times"></i>
                <p>Schedule not generated yet.</p>
                <p class="hint">Start a new season to generate the schedule.</p>
            </div>
        `;
        return;
    }

    // Get team info
    const team = window.SchoolDatabase?.find(s => s.id === teamId);
    const teamName = team?.name || teamId;

    let html = `
        <div class="schedule-display">
            <div class="schedule-header">
                <h3>${teamName} Schedule</h3>
                <span class="season-year">${window.GameState?.currentSeason || 2024} Season</span>
            </div>

            <div class="schedule-list">
    `;

    schedule.forEach(game => {
        const isPast = game.week < currentWeek;
        const isCurrent = game.week === currentWeek;
        const opponent = game.opponent;
        const oppName = opponent?.name || game.opponentId || 'TBD';
        const oppMascot = opponent?.mascot || '';
        const oppOverall = opponent?.overall || '--';

        // Determine result if game is played
        let resultClass = 'pending';
        let resultText = '';
        let scoreText = '';

        if (isPast && window.ScheduleState?.gamesByWeek) {
            const weekGames = window.ScheduleState.gamesByWeek[game.week] || [];
            const playedGame = weekGames.find(g =>
                (g.homeTeam === teamId || g.awayTeam === teamId) && g.played
            );

            if (playedGame) {
                const isHome = playedGame.homeTeam === teamId;
                const myScore = isHome ? playedGame.homeScore : playedGame.awayScore;
                const oppScore = isHome ? playedGame.awayScore : playedGame.homeScore;
                const won = myScore > oppScore;

                resultClass = won ? 'win' : 'loss';
                resultText = won ? 'W' : 'L';
                scoreText = `${myScore}-${oppScore}`;
            }
        }

        const gameTypeLabel = SCHEDULE_VIEW_CONFIG.gameTypeLabels[game.type] || game.type;
        const locationIcon = game.home ? 'fa-home' : 'fa-plane';
        const locationText = game.home ? 'Home' : 'Away';

        html += `
            <div class="schedule-game ${resultClass} ${isCurrent ? 'current' : ''}">
                <div class="game-week">
                    <span class="week-num">Week ${game.week}</span>
                    <span class="game-type">${gameTypeLabel}</span>
                </div>

                <div class="game-opponent">
                    <div class="opponent-info">
                        <span class="opponent-name">${oppName} ${oppMascot}</span>
                        <span class="opponent-rating">OVR: ${oppOverall}</span>
                    </div>
                    <div class="game-location">
                        <i class="fas ${locationIcon}"></i>
                        <span>${locationText}</span>
                    </div>
                </div>

                <div class="game-result">
                    ${resultText ? `
                        <span class="result-badge ${resultClass}">${resultText}</span>
                        <span class="result-score">${scoreText}</span>
                    ` : `
                        <span class="result-pending">--</span>
                    `}
                </div>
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
 * Render upcoming game preview
 */
function renderUpcomingGame(containerId, teamId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const nextGame = window.getNextGame ? window.getNextGame(teamId) : null;

    if (!nextGame) {
        container.innerHTML = `
            <div class="upcoming-game-empty">
                <p>No upcoming games scheduled.</p>
            </div>
        `;
        return;
    }

    const opponent = nextGame.opponent;
    const oppName = opponent?.name || nextGame.opponentId || 'TBD';
    const oppMascot = opponent?.mascot || '';
    const oppOverall = opponent?.overall || '--';
    const oppRecord = getTeamRecord(nextGame.opponentId);
    const gameTypeLabel = SCHEDULE_VIEW_CONFIG.gameTypeLabels[nextGame.type] || nextGame.type;

    // Get your team info
    const myTeam = window.SchoolDatabase?.find(s => s.id === teamId);
    const myName = myTeam?.name || 'Your Team';
    const myRecord = getTeamRecord(teamId);

    container.innerHTML = `
        <div class="upcoming-game-preview">
            <div class="preview-header">
                <span class="preview-week">Week ${nextGame.week}</span>
                <span class="preview-type">${gameTypeLabel}</span>
            </div>

            <div class="matchup">
                <div class="team-preview ${nextGame.home ? 'away' : 'home'}">
                    ${!nextGame.home ? `
                        <div class="team-logo-placeholder">
                            <i class="fas fa-football-ball"></i>
                        </div>
                    ` : ''}
                    <div class="team-info">
                        <span class="team-name">${nextGame.home ? oppName : myName}</span>
                        <span class="team-mascot">${nextGame.home ? oppMascot : (myTeam?.mascot || '')}</span>
                        <span class="team-record">${nextGame.home ? oppRecord : myRecord}</span>
                    </div>
                </div>

                <div class="matchup-vs">
                    <span class="at-symbol">@</span>
                </div>

                <div class="team-preview ${nextGame.home ? 'home' : 'away'}">
                    <div class="team-info">
                        <span class="team-name">${nextGame.home ? myName : oppName}</span>
                        <span class="team-mascot">${nextGame.home ? (myTeam?.mascot || '') : oppMascot}</span>
                        <span class="team-record">${nextGame.home ? myRecord : oppRecord}</span>
                    </div>
                    ${nextGame.home ? `
                        <div class="team-logo-placeholder">
                            <i class="fas fa-football-ball"></i>
                        </div>
                    ` : ''}
                </div>
            </div>

            <div class="preview-details">
                <div class="detail-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${nextGame.home ? 'Home Game' : 'Away Game'}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-chart-line"></i>
                    <span>Opponent OVR: ${oppOverall}</span>
                </div>
            </div>
        </div>
    `;
}

/**
 * Get team record string
 */
function getTeamRecord(teamId) {
    if (!window.ScheduleState?.standings) return '0-0';

    const standing = window.ScheduleState.standings[teamId];
    if (!standing) return '0-0';

    return `${standing.wins}-${standing.losses}`;
}

/**
 * Render standings table for a state
 */
function renderStandings(containerId, state) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const standings = window.getStandingsForState
        ? window.getStandingsForState(window.ScheduleState?.standings || {}, state)
        : [];

    if (standings.length === 0) {
        container.innerHTML = `
            <div class="standings-empty">
                <p>No standings data available.</p>
                <p class="hint">Play some games to see standings.</p>
            </div>
        `;
        return;
    }

    const myTeamId = window.GameState?.selectedSchoolId;

    let html = `
        <div class="standings-table-container">
            <div class="standings-header">
                <h3>${state} Standings</h3>
            </div>

            <table class="standings-table">
                <thead>
                    <tr>
                        <th class="rank">#</th>
                        <th class="team">Team</th>
                        <th class="record">Record</th>
                        <th class="conf">Conf</th>
                        <th class="pf">PF</th>
                        <th class="pa">PA</th>
                        <th class="streak">Streak</th>
                    </tr>
                </thead>
                <tbody>
    `;

    standings.forEach((team, index) => {
        const school = team.school;
        const isMyTeam = team.schoolId === myTeamId;
        const streakText = getStreakText(team.streak);
        const streakClass = team.streak > 0 ? 'win-streak' : team.streak < 0 ? 'loss-streak' : '';

        html += `
            <tr class="${isMyTeam ? 'my-team' : ''}">
                <td class="rank">${index + 1}</td>
                <td class="team">
                    <span class="team-name">${school?.name || team.schoolId}</span>
                    ${school?.mascot ? `<span class="team-mascot">${school.mascot}</span>` : ''}
                </td>
                <td class="record">${team.wins}-${team.losses}</td>
                <td class="conf">${team.conferenceWins}-${team.conferenceLosses}</td>
                <td class="pf">${team.pointsFor}</td>
                <td class="pa">${team.pointsAgainst}</td>
                <td class="streak ${streakClass}">${streakText}</td>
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
 * Format streak for display
 */
function getStreakText(streak) {
    if (streak === 0) return '-';
    if (streak > 0) return `W${streak}`;
    return `L${Math.abs(streak)}`;
}

/**
 * Render weekly schedule (all games for a week)
 */
function renderWeeklySchedule(containerId, week) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const games = window.ScheduleState?.gamesByWeek?.[week] || [];
    const myTeamId = window.GameState?.selectedSchoolId;

    if (games.length === 0) {
        container.innerHTML = `
            <div class="weekly-schedule-empty">
                <p>No games scheduled for Week ${week}.</p>
            </div>
        `;
        return;
    }

    // Sort to put user's game first
    const sortedGames = [...games].sort((a, b) => {
        const aIsMyGame = a.homeTeam === myTeamId || a.awayTeam === myTeamId;
        const bIsMyGame = b.homeTeam === myTeamId || b.awayTeam === myTeamId;
        if (aIsMyGame && !bIsMyGame) return -1;
        if (!aIsMyGame && bIsMyGame) return 1;
        return 0;
    });

    let html = `
        <div class="weekly-schedule">
            <div class="weekly-header">
                <h3>Week ${week} Games</h3>
                <span class="game-count">${games.length} games</span>
            </div>

            <div class="weekly-games-list">
    `;

    sortedGames.slice(0, 20).forEach(game => { // Limit to 20 for performance
        const isMyGame = game.homeTeam === myTeamId || game.awayTeam === myTeamId;
        const homeSchool = game.homeSchool || {};
        const awaySchool = game.awaySchool || {};

        let resultHtml = '';
        if (game.played) {
            const homeWon = game.homeScore > game.awayScore;
            resultHtml = `
                <div class="game-score">
                    <span class="${!homeWon ? 'winner' : ''}">${game.awayScore}</span>
                    <span>-</span>
                    <span class="${homeWon ? 'winner' : ''}">${game.homeScore}</span>
                </div>
            `;
        } else {
            resultHtml = `<div class="game-time">TBD</div>`;
        }

        html += `
            <div class="weekly-game ${isMyGame ? 'my-game' : ''} ${game.played ? 'played' : ''}">
                <div class="away-team">
                    <span class="team-name">${awaySchool.name || game.awayTeam}</span>
                    <span class="team-record">${getTeamRecord(game.awayTeam)}</span>
                </div>
                <div class="game-info">
                    ${resultHtml}
                    <span class="game-type">${game.type || ''}</span>
                </div>
                <div class="home-team">
                    <span class="team-name">${homeSchool.name || game.homeTeam}</span>
                    <span class="team-record">${getTeamRecord(game.homeTeam)}</span>
                </div>
            </div>
        `;
    });

    if (games.length > 20) {
        html += `<div class="more-games">+ ${games.length - 20} more games</div>`;
    }

    html += `
            </div>
        </div>
    `;

    container.innerHTML = html;
}

/**
 * Update all schedule displays (call after advancing week)
 */
function updateScheduleDisplay() {
    const teamId = window.GameState?.selectedSchoolId;
    const state = window.GameState?.teamInfo?.state;
    const week = window.GameState?.currentWeek || 1;

    // Update schedule if container exists
    if (document.getElementById('schedule-container')) {
        renderSchedule('schedule-container', teamId);
    }

    // Update upcoming game if container exists
    if (document.getElementById('upcoming-game-container')) {
        renderUpcomingGame('upcoming-game-container', teamId);
    }

    // Update standings if container exists
    if (document.getElementById('standings-container') && state) {
        renderStandings('standings-container', state);
    }

    // Update weekly schedule if container exists
    if (document.getElementById('weekly-schedule-container')) {
        renderWeeklySchedule('weekly-schedule-container', week);
    }
}

// =============================================
// EXPORTS
// =============================================

window.SCHEDULE_VIEW_VERSION = SCHEDULE_VIEW_VERSION;
window.renderSchedule = renderSchedule;
window.renderUpcomingGame = renderUpcomingGame;
window.renderStandings = renderStandings;
window.renderWeeklySchedule = renderWeeklySchedule;
window.updateScheduleDisplay = updateScheduleDisplay;

console.log(`[Schedule View] v${SCHEDULE_VIEW_VERSION} loaded`);
