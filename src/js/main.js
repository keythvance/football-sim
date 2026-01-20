/**
 * High School Football Sim - Main JavaScript
 * Core functionality and state management
 */

// =============================================
// GAME STATE
// =============================================

const GameState = {
    currentWeek: 1,
    currentSeason: 2025,
    currentPage: 'dashboard',
    selectedSchoolId: 'CA_MDEI', // Default school - Mater Dei (CA)

    team: null, // Will be populated from SchoolDatabase
    rival: null, // Will be populated from rivalries

    coach: {
        name: 'Mike Thompson',
        age: 45,
        level: 42,
        scheme: 'Spread Offense',
        attributes: {
            offense: 78,
            defense: 72,
            recruiting: 68,
            development: 75,
            gameManagement: 80
        }
    },

    ad: {
        name: 'Your Name',
        reputation: 50,
        yearsAtSchool: 1
    },

    teamStats: {
        offensiveTalent: 78,
        defensiveTalent: 82,
        offensiveRank: 8,
        defensiveRank: 5,
        ppg: null,
        oppPpg: null,
        ypg: null,
        oppYpg: null
    },

    schedule: [],
    roster: [],
    finances: {
        balance: 175000,
        weeklyRevenue: 0,
        weeklyExpenses: 0
    }
};

/**
 * Initialize GameState with real school data
 */
function initializeTeamData(schoolId) {
    const school = window.getSchoolById ? window.getSchoolById(schoolId) : null;
    console.log('[initializeTeamData] School ID:', schoolId);
    console.log('[initializeTeamData] School data:', school);
    console.log('[initializeTeamData] Logo URL:', school?.logoUrl);

    if (school) {
        GameState.selectedSchoolId = schoolId;
        GameState.team = {
            id: school.id,
            name: school.name,
            fullName: school.fullName,
            mascot: school.mascot,
            displayName: `${school.name} ${school.mascot}`,
            logoUrl: school.logoUrl,
            colors: {
                primary: school.colors[0],
                secondary: school.colors[1] || '#FFFFFF'
            },
            ranking: school.rank || Math.floor(Math.random() * 25) + 1,
            record: { wins: 0, losses: 0 },
            conferenceRecord: { wins: 0, losses: 0 },
            division: school.division,
            section: school.section,
            league: school.league,
            prestige: school.prestige,
            tradition: school.tradition,
            location: `${school.city}, ${school.state}`,
            enrollment: school.enrollment,
            schoolType: school.schoolType,
            attributes: school.attributes,
            history: school.history,
            tags: school.tags
        };

        // Set up rival if exists
        if (school.rivalries && school.rivalries.length > 0) {
            const primaryRivalry = school.rivalries[0];
            const rivalSchool = window.getSchoolById ? window.getSchoolById(primaryRivalry.schoolId) : null;

            if (rivalSchool) {
                GameState.rival = {
                    id: rivalSchool.id,
                    name: rivalSchool.name,
                    mascot: rivalSchool.mascot,
                    displayName: `${rivalSchool.name} ${rivalSchool.mascot}`,
                    logoUrl: rivalSchool.logoUrl,
                    colors: rivalSchool.colors,
                    ranking: Math.floor(Math.random() * 25) + 1,
                    record: { wins: 0, losses: 0 },
                    intensity: primaryRivalry.intensity,
                    trophyName: primaryRivalry.trophyName
                };
            }
        }

        // Fallback rival if none defined
        if (!GameState.rival) {
            GameState.rival = {
                name: 'Lincoln',
                mascot: 'Hornets',
                displayName: 'Lincoln Hornets',
                logoUrl: 'https://image.maxpreps.io/school-mascot/0/7/8/07859ad1-be4e-4969-be8b-28c0871933b0.gif',
                ranking: 22,
                record: { wins: 0, losses: 0 }
            };
        }

        console.log(`Team initialized: ${GameState.team.displayName}`);
        console.log(`Rival: ${GameState.rival.displayName}`);
    } else {
        console.warn('School not found, using defaults');
        // Fallback defaults
        GameState.team = {
            name: 'Your School',
            mascot: 'Team',
            displayName: 'Your School Team',
            logoUrl: null,
            ranking: 15,
            record: { wins: 0, losses: 0 },
            conferenceRecord: { wins: 0, losses: 0 },
            prestige: 50
        };
        GameState.rival = {
            name: 'Rival',
            mascot: 'Team',
            displayName: 'Rival Team',
            logoUrl: null,
            ranking: 20,
            record: { wins: 0, losses: 0 }
        };
    }
}

// =============================================
// NAVIGATION
// =============================================

function initNavigation() {
    // Sidebar navigation
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const page = item.dataset.page;
            if (page) {
                navigateTo(page);
            }
        });
    });

    // Bottom navigation
    const bottomNavItems = document.querySelectorAll('.bottom-nav-item');
    bottomNavItems.forEach(item => {
        item.addEventListener('click', () => {
            bottomNavItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        });
    });

    // Sidebar toggle for mobile
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const sidebar = document.querySelector('.sidebar');
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
    }
}

function navigateTo(page) {
    // Update active state in sidebar
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.dataset.page === page) {
            item.classList.add('active');
        }
    });

    GameState.currentPage = page;
    console.log(`Navigating to: ${page}`);

    // Hide all page content
    document.querySelectorAll('.page-content').forEach(el => {
        el.classList.remove('active');
    });

    // Show the target page
    const targetPage = document.querySelector(`.page-content[data-page="${page}"]`);
    if (targetPage) {
        targetPage.classList.add('active');

        // Initialize page-specific functionality
        if (page === 'facilities' && window.initCampus) {
            window.initCampus();
        }
        if (page === 'roster') {
            initializeRosterPage();
        }
        if (page === 'league') {
            initializeStandingsPage();
        }
        if (page === 'jerseys') {
            initializeJerseyPage();
        }
        if (page === 'schedule') {
            initializeSchedulePage();
        }
        if (page === 'stats') {
            initializeStatsPage();
        }
    } else {
        // Fallback to dashboard if page doesn't exist yet
        const dashboard = document.querySelector('.page-content[data-page="dashboard"]');
        if (dashboard) {
            dashboard.classList.add('active');
        }
        console.log(`Page "${page}" not implemented yet, showing dashboard`);
    }

    // Update URL hash
    window.location.hash = page;
}

// =============================================
// DASHBOARD UPDATES
// =============================================

function updateDashboard() {
    if (!GameState.team) return;
    console.log('[updateDashboard] Team logoUrl:', GameState.team.logoUrl);

    // Update team logo (large)
    const teamLogoLarge = document.querySelector('.team-logo-large');
    if (teamLogoLarge) {
        if (GameState.team.logoUrl) {
            teamLogoLarge.innerHTML = `<img src="${GameState.team.logoUrl}" alt="${GameState.team.mascot}" style="width: 64px; height: 64px; object-fit: contain;">`;
        } else {
            // Fallback if no logo URL - show emoji
            console.warn('[updateDashboard] No logoUrl found for team');
        }
    }

    // Update sidebar team logo
    const sidebarLogo = document.getElementById('sidebar-team-logo');
    if (sidebarLogo) {
        if (GameState.team.logoUrl) {
            sidebarLogo.innerHTML = `<img src="${GameState.team.logoUrl}" alt="${GameState.team.mascot}" style="width: 40px; height: 40px; object-fit: contain;">`;
        } else {
            console.warn('[updateDashboard] No logoUrl for sidebar');
        }
    }

    // Update sidebar team info
    const sidebarRank = document.querySelector('.team-rank');
    if (sidebarRank) {
        sidebarRank.textContent = `#${GameState.team.ranking} ${GameState.team.mascot.toUpperCase()} (${GameState.team.record.wins}-${GameState.team.record.losses})`;
    }

    // Update team name and ranking
    const teamNameEl = document.querySelector('.team-name');
    if (teamNameEl) {
        teamNameEl.innerHTML = `<span class="rank">#${GameState.team.ranking}</span> ${GameState.team.displayName || GameState.team.name}`;
    }

    // Update conference info
    const conferenceEl = document.querySelector('.conference');
    if (conferenceEl && GameState.team.section) {
        conferenceEl.textContent = `${GameState.currentSeason} ${GameState.team.section} • ${GameState.team.league || ''}`;
    }

    // Update record
    const recordEl = document.querySelector('.record');
    if (recordEl) {
        recordEl.textContent = `${GameState.team.record.wins}-${GameState.team.record.losses} (${GameState.team.conferenceRecord.wins}-${GameState.team.conferenceRecord.losses})`;
    }

    // Update stats
    updateStatBox('offensiveTalent', GameState.teamStats.offensiveTalent, GameState.teamStats.offensiveRank);
    updateStatBox('defensiveTalent', GameState.teamStats.defensiveTalent, GameState.teamStats.defensiveRank);

    // Update prestige
    const prestigeEl = document.querySelector('.meta-item .meta-value');
    if (prestigeEl) {
        prestigeEl.innerHTML = `${GameState.team.prestige || 50} <i class="fas fa-star"></i>`;
    }

    // Update division
    const divisionEl = document.querySelectorAll('.meta-item')[1];
    if (divisionEl && GameState.team.division) {
        const divValue = divisionEl.querySelector('.meta-value');
        if (divValue) {
            divValue.innerHTML = `${GameState.team.division} <i class="fas fa-school"></i>`;
        }
    }

    // Update rival info
    if (GameState.rival) {
        const rivalEl = document.querySelectorAll('.meta-item')[2];
        if (rivalEl) {
            const rivalValue = rivalEl.querySelector('.meta-value');
            if (rivalValue && GameState.rival.logoUrl) {
                rivalValue.innerHTML = `${GameState.rival.name} <img src="${GameState.rival.logoUrl}" alt="${GameState.rival.mascot}" style="width: 20px; height: 20px; object-fit: contain; vertical-align: middle;">`;
            }
        }

        // Update matchup card
        updateMatchupCard();
    }

    // Update week indicator
    updateWeekDisplay();
}

/**
 * Update the matchup card with real team data
 */
function updateMatchupCard() {
    if (!GameState.team || !GameState.rival) return;

    // Matchup header
    const matchupHeader = document.querySelector('.matchup-header');
    if (matchupHeader && GameState.rival.trophyName) {
        matchupHeader.textContent = GameState.rival.trophyName;
    } else if (matchupHeader) {
        matchupHeader.textContent = `${GameState.team.mascot.toUpperCase()} vs ${GameState.rival.mascot.toUpperCase()}`;
    }

    // Home team (player's team)
    const homeTeamLogo = document.querySelector('.matchup-team:first-child .team-logo-small');
    const homeTeamRank = document.querySelector('.matchup-team:first-child .matchup-rank');
    const homeTeamRecord = document.querySelector('.matchup-team:first-child .matchup-record');

    if (homeTeamLogo && GameState.team.logoUrl) {
        homeTeamLogo.innerHTML = `<img src="${GameState.team.logoUrl}" alt="${GameState.team.mascot}" style="width: 32px; height: 32px; object-fit: contain;">`;
    }
    if (homeTeamRank) {
        homeTeamRank.textContent = `#${GameState.team.ranking} ${GameState.team.displayName}`;
    }
    if (homeTeamRecord) {
        homeTeamRecord.textContent = `${GameState.team.record.wins}-${GameState.team.record.losses}`;
    }

    // Away team (rival)
    const awayTeamLogo = document.querySelector('.matchup-team:last-child .team-logo-small');
    const awayTeamRank = document.querySelector('.matchup-team:last-child .matchup-rank');
    const awayTeamRecord = document.querySelector('.matchup-team:last-child .matchup-record');

    if (awayTeamLogo && GameState.rival.logoUrl) {
        awayTeamLogo.innerHTML = `<img src="${GameState.rival.logoUrl}" alt="${GameState.rival.mascot}" style="width: 32px; height: 32px; object-fit: contain;">`;
    }
    if (awayTeamRank) {
        awayTeamRank.textContent = `#${GameState.rival.ranking} ${GameState.rival.displayName}`;
    }
    if (awayTeamRecord) {
        awayTeamRecord.textContent = `${GameState.rival.record.wins}-${GameState.rival.record.losses}`;
    }

    // Update location
    const locationEl = document.querySelector('.matchup-location');
    if (locationEl && GameState.team.location) {
        locationEl.textContent = GameState.team.location;
    }
}

function updateStatBox(statType, value, rank) {
    const statBoxes = document.querySelectorAll('.stat-box');
    statBoxes.forEach(box => {
        const label = box.querySelector('.stat-label');
        if (label && label.textContent.toLowerCase().includes(statType.toLowerCase().replace(/([A-Z])/g, ' $1'))) {
            const valueEl = box.querySelector('.stat-value');
            const rankEl = box.querySelector('.stat-rank');
            if (valueEl) valueEl.textContent = value || '--';
            if (rankEl) rankEl.textContent = rank ? `#${rank}` : 'N/A';
        }
    });
}

// =============================================
// WEEK MANAGEMENT
// =============================================

// API Base URL - change for production
const API_BASE_URL = 'http://localhost:3000/api';

/**
 * Advance the week and simulate all games
 */
async function advanceWeek() {
    const advanceBtn = document.querySelector('.advance-week-btn');

    // Show loading state
    if (advanceBtn) {
        advanceBtn.disabled = true;
        advanceBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Simulating Games...';
    }

    let weekResults = null;

    // Use client-side schedule system if available
    if (window.ScheduleState && window.ScheduleState.initialized) {
        console.log(`[Main] Simulating Week ${GameState.currentWeek} using client-side engine`);

        // Get rosters for full simulation (just player's team for now)
        const rosters = {};
        if (GameState.selectedSchoolId && window.RosterManager?.currentRoster) {
            rosters[GameState.selectedSchoolId] = window.RosterManager.currentRoster;
        }

        // Simulate the week
        weekResults = window.advanceWeekAndSimulate(rosters);

        if (weekResults) {
            console.log(`[Main] Simulated ${weekResults.games.length} games for Week ${weekResults.week}`);

            // Find player's game
            const myGame = weekResults.games.find(g =>
                g.homeTeam === GameState.selectedSchoolId ||
                g.awayTeam === GameState.selectedSchoolId
            );

            if (myGame) {
                const isHome = myGame.homeTeam === GameState.selectedSchoolId;
                const myScore = isHome ? myGame.homeScore : myGame.awayScore;
                const oppScore = isHome ? myGame.awayScore : myGame.homeScore;
                const won = myScore > oppScore;

                // Update team record
                if (won) {
                    GameState.record.wins++;
                } else {
                    GameState.record.losses++;
                }

                // Store game result
                GameState.lastGame = {
                    week: weekResults.week,
                    opponent: isHome ? myGame.awaySchool : myGame.homeSchool,
                    myScore: myScore,
                    oppScore: oppScore,
                    won: won,
                    stats: myGame.stats,
                    playByPlay: myGame.playByPlay
                };

                // Record stats to StatsManager
                if (window.StatsManager) {
                    window.StatsManager.recordGameStats({
                        week: weekResults.week,
                        homeScore: myGame.homeScore,
                        awayScore: myGame.awayScore,
                        homeStats: myGame.stats?.home,
                        awayStats: myGame.stats?.away
                    }, myGame.homeTeam, myGame.awayTeam);
                }

                // Generate news
                if (window.generateGameNews) {
                    window.generateGameNews({
                        homeTeam: myGame.homeSchool?.name || myGame.homeTeam,
                        awayTeam: myGame.awaySchool?.name || myGame.awayTeam,
                        homeScore: myGame.homeScore,
                        awayScore: myGame.awayScore,
                        isMyGame: true,
                        won: won
                    });
                }
            }

            // Show week summary
            showWeekSummaryClient(weekResults);
        }
    } else {
        // Fallback to API (if available) or basic simulation
        try {
            const response = await fetch(`${API_BASE_URL}/simulation/week`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    season_year: GameState.currentSeason || 2024,
                    week: GameState.currentWeek
                })
            });

            if (response.ok) {
                const result = await response.json();
                console.log(`Simulated ${result.games_simulated} games for Week ${GameState.currentWeek}`);
                if (result.results && result.results.length > 0) {
                    generateWeeklyGameNews(result.results);
                }
                showWeekSummary(result);
            }
        } catch (error) {
            console.warn('Could not connect to simulation server:', error.message);
        }
    }

    // Always advance the week
    GameState.currentWeek++;
    updateWeekDisplay();
    updateDashboard();

    // Update schedule display if available
    if (window.updateScheduleDisplay) {
        window.updateScheduleDisplay();
    }

    // Restore button state
    if (advanceBtn) {
        advanceBtn.disabled = false;
        advanceBtn.innerHTML = '<i class="fas fa-forward"></i> Advance Week';
    }

    console.log(`Advanced to Week ${GameState.currentWeek}`);
}

/**
 * Show week summary for client-side simulation
 */
function showWeekSummaryClient(weekResults) {
    if (!weekResults || !weekResults.games) return;

    const myGame = weekResults.games.find(g =>
        g.homeTeam === GameState.selectedSchoolId ||
        g.awayTeam === GameState.selectedSchoolId
    );

    if (myGame) {
        const isHome = myGame.homeTeam === GameState.selectedSchoolId;
        const myTeam = isHome ? myGame.homeSchool : myGame.awaySchool;
        const oppTeam = isHome ? myGame.awaySchool : myGame.homeSchool;
        const myScore = isHome ? myGame.homeScore : myGame.awayScore;
        const oppScore = isHome ? myGame.awayScore : myGame.homeScore;
        const won = myScore > oppScore;

        // Create summary notification
        const notification = document.createElement('div');
        notification.className = `week-summary-notification ${won ? 'win' : 'loss'}`;
        notification.innerHTML = `
            <div class="summary-header">
                <h3>Week ${weekResults.week} Results</h3>
            </div>
            <div class="summary-game">
                <div class="team-result ${won ? 'winner' : ''}">
                    <span class="team-name">${myTeam?.name || 'Your Team'}</span>
                    <span class="score">${myScore}</span>
                </div>
                <div class="vs">@</div>
                <div class="team-result ${!won ? 'winner' : ''}">
                    <span class="team-name">${oppTeam?.name || 'Opponent'}</span>
                    <span class="score">${oppScore}</span>
                </div>
            </div>
            <div class="summary-stats">
                <p>Record: ${GameState.record.wins}-${GameState.record.losses}</p>
                <p>Games this week: ${weekResults.games.length}</p>
            </div>
            <button class="close-summary" onclick="this.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        `;

        document.body.appendChild(notification);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }
}

/**
 * Generate news stories for game results
 */
function generateWeeklyGameNews(results) {
    if (!window.generateGameNews) return;

    results.forEach(game => {
        // Check if this involves the player's team
        const myTeamId = GameState.selectedSchoolId;
        const isMyGame = game.home_school_id === myTeamId || game.away_school_id === myTeamId;

        if (isMyGame) {
            const isHome = game.home_school_id === myTeamId;
            window.generateGameNews({
                homeTeam: game.home_school_id,
                awayTeam: game.away_school_id,
                homeScore: game.home_score,
                awayScore: game.away_score,
                isHomeGame: isHome,
                isLeagueGame: true
            });
        }
    });
}

/**
 * Show a summary of the week's games
 */
function showWeekSummary(result) {
    if (!result.results || result.results.length === 0) return;

    // Create a brief notification about games simulated
    let notification = document.getElementById('week-summary-notification');
    if (!notification) {
        notification = document.createElement('div');
        notification.id = 'week-summary-notification';
        notification.className = 'week-summary-notification';
        document.body.appendChild(notification);
    }

    // Find highest scoring game
    let highestScore = 0;
    let highestScoreGame = null;
    result.results.forEach(game => {
        const totalScore = game.home_score + game.away_score;
        if (totalScore > highestScore) {
            highestScore = totalScore;
            highestScoreGame = game;
        }
    });

    notification.innerHTML = `
        <h3><i class="fas fa-football-ball"></i> Week ${GameState.currentWeek} Complete</h3>
        <p><span class="game-count">${result.games_simulated}</span> games simulated</p>
        ${highestScoreGame ? `<p>Highest scoring: <strong>${highestScoreGame.home_score}-${highestScoreGame.away_score}</strong></p>` : ''}
    `;
    notification.classList.add('show');

    // Auto-dismiss after 4 seconds
    setTimeout(() => {
        notification.classList.remove('show');
    }, 4000);

    // Click to dismiss
    notification.onclick = () => {
        notification.classList.remove('show');
    };
}

/**
 * Show a brief save notification
 */
function showSaveNotification() {
    // Check if notification already exists
    let notification = document.getElementById('save-notification');
    if (!notification) {
        notification = document.createElement('div');
        notification.id = 'save-notification';
        notification.className = 'save-notification';
        document.body.appendChild(notification);
    }

    notification.innerHTML = '<i class="fas fa-save"></i> Game Saved';
    notification.classList.add('show');

    setTimeout(() => {
        notification.classList.remove('show');
    }, 2000);
}

function updateWeekDisplay() {
    // Update header
    const headerH1 = document.querySelector('.dashboard-header h1');
    if (headerH1) {
        headerH1.textContent = `Season: Week ${GameState.currentWeek}`;
    }

    // Update season period
    const periodEl = document.querySelector('.season-period');
    if (periodEl) {
        periodEl.textContent = getSeasonPeriod(GameState.currentWeek);
    }

    // Update week indicator in nav
    const weekNavEl = document.querySelector('#current-week-nav');
    if (weekNavEl) {
        weekNavEl.textContent = `Week ${GameState.currentWeek}: vs ${GameState.rival.name} (0-0)`;
    }
}

function getSeasonPeriod(week) {
    if (week === 0) return 'Preseason';
    if (week <= 2) return 'Late August';
    if (week <= 5) return 'September';
    if (week <= 9) return 'October';
    if (week <= 10) return 'November';
    if (week <= 15) return 'Playoffs';
    return 'Offseason';
}

// =============================================
// CHECKLIST
// =============================================

function initChecklist() {
    const checkboxes = document.querySelectorAll('.item-check');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            const item = e.target.closest('.checklist-item');
            if (item) {
                item.classList.toggle('completed', e.target.checked);
            }
        });
    });
}

// =============================================
// GAME ACTIONS
// =============================================

function playGame() {
    console.log('Playing game...');
    // This would open the game simulation screen
    alert('Game simulation coming soon!');
}

// =============================================
// INITIALIZATION
// =============================================

function init() {
    console.log('High School Football Sim - Initializing...');

    // Initialize team data from school database
    initializeTeamData(GameState.selectedSchoolId);

    // Initialize navigation
    initNavigation();

    // Initialize checklist
    initChecklist();

    // Update dashboard with current state
    updateDashboard();

    // Attach advance week button
    const advanceBtn = document.querySelector('.advance-week-btn');
    if (advanceBtn) {
        advanceBtn.addEventListener('click', advanceWeek);
    }

    // Attach play game button
    const playBtn = document.querySelector('.play-game-btn');
    if (playBtn) {
        playBtn.addEventListener('click', playGame);
    }

    console.log('Initialization complete!');
}

// Run initialization when DOM is ready
document.addEventListener('DOMContentLoaded', init);

// =============================================
// UTILITY FUNCTIONS
// =============================================

function formatNumber(num) {
    return num.toLocaleString();
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0
    }).format(amount);
}

function getOvrColor(ovr) {
    if (ovr >= 90) return 'elite';
    if (ovr >= 80) return 'high';
    if (ovr >= 70) return 'medium';
    if (ovr >= 60) return 'low';
    return 'poor';
}

function getStarRating(ovr) {
    if (ovr >= 90) return 5;
    if (ovr >= 80) return 4;
    if (ovr >= 70) return 3;
    if (ovr >= 60) return 2;
    return 1;
}

// =============================================
// ROSTER PAGE INTEGRATION
// =============================================

let rosterInitialized = false;
let coachingStaff = null;
let currentRosterData = []; // Stores roster from API
let currentRosterLevel = 'varsity'; // Current level being viewed (varsity, jv, freshman)
let rosterLevelCounts = { varsity: 0, jv: 0, freshman: 0 }; // Player counts by level

/**
 * Initialize the roster for the current team
 * @param {string} level - 'varsity', 'jv', or 'freshman' (default: 'varsity')
 */
async function initializeRosterPage(level = 'varsity') {
    if (!GameState.team) {
        console.warn('Cannot initialize roster - team not set');
        return;
    }

    currentRosterLevel = level;

    // Show loading state
    const depthChartView = document.getElementById('roster-depth-chart-view');
    if (depthChartView) {
        depthChartView.innerHTML = '<div class="loading-spinner" style="text-align: center; padding: 60px;"><i class="fas fa-spinner fa-spin" style="font-size: 24px; color: var(--text-muted);"></i><p style="color: var(--text-muted); margin-top: 16px;">Loading roster...</p></div>';
    }

    console.log(`Fetching ${level} roster for ${GameState.team.displayName || GameState.selectedSchoolId}`);

    // Map the school ID to database format
    const dbSchoolId = mapSchoolIdToDb(GameState.selectedSchoolId);
    console.log('Database school ID:', dbSchoolId);

    try {
        const response = await fetch(`${API_BASE_URL}/schools/${dbSchoolId}/roster?level=${level}`);
        if (response.ok) {
            const data = await response.json();
            currentRosterData = data.roster || [];
            rosterLevelCounts = data.level_counts || { varsity: 0, jv: 0, freshman: 0 };

            // Update level tab counts
            updateLevelTabCounts();

            // Convert to the format expected by RosterManager
            if (window.RosterManager) {
                window.RosterManager.currentRoster = currentRosterData.map(convertPlayerToRosterFormat);
                window.currentRoster = window.RosterManager.currentRoster;
            }

            console.log(`Loaded ${currentRosterData.length} ${level} players from database`);
            rosterInitialized = true;
        } else {
            console.error('Failed to fetch roster:', response.status);
            currentRosterData = [];
        }
    } catch (error) {
        console.error('Error fetching roster:', error);
        currentRosterData = [];
    }

    // Render the roster
    renderCurrentRoster();
    updateRosterStats();
    initRosterControls();
    initLevelTabs();
}

/**
 * Update the level tab counts in the UI
 */
function updateLevelTabCounts() {
    const varsityCount = document.getElementById('varsity-count');
    const jvCount = document.getElementById('jv-count');
    const freshmanCount = document.getElementById('freshman-count');

    if (varsityCount) varsityCount.textContent = rosterLevelCounts.varsity || 0;
    if (jvCount) jvCount.textContent = rosterLevelCounts.jv || 0;
    if (freshmanCount) freshmanCount.textContent = rosterLevelCounts.freshman || 0;
}

/**
 * Initialize level tab event listeners
 */
function initLevelTabs() {
    const levelTabs = document.querySelectorAll('.level-tab');
    levelTabs.forEach(tab => {
        // Remove existing listeners by cloning
        const newTab = tab.cloneNode(true);
        tab.parentNode.replaceChild(newTab, tab);

        newTab.addEventListener('click', async () => {
            const level = newTab.dataset.level;
            if (level === currentRosterLevel) return;

            // Update active state
            document.querySelectorAll('.level-tab').forEach(t => t.classList.remove('active'));
            newTab.classList.add('active');

            // Fetch new roster
            await initializeRosterPage(level);
        });
    });
}

/**
 * Switch to a different roster level
 */
async function switchRosterLevel(level) {
    if (level === currentRosterLevel) return;

    // Update tab active state
    document.querySelectorAll('.level-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.level === level);
    });

    await initializeRosterPage(level);
}

/**
 * Map frontend school ID to database format
 * Frontend: ca_santa_ana_mater_dei -> Database: CA_MDEI
 */
function mapSchoolIdToDb(frontendId) {
    // If it's already in database format (STATE_CODE), return as-is
    // Pattern: 2 uppercase letters, underscore, 2-6 alphanumeric/special chars
    if (/^[A-Z]{2}_[A-Z0-9&]{2,6}$/.test(frontendId)) {
        return frontendId;
    }

    // Extract state from frontend ID (first 2 chars before underscore)
    const parts = frontendId.split('_');
    const state = parts[0].toUpperCase();

    // Common mappings for schools we know
    const knownMappings = {
        'ca_santa_ana_mater_dei': 'CA_MDEI',
        'ca_concord_de_la_salle': 'CA_DLSL',
        'ca_bellflower_st_john_bosco': 'CA_SJBS',
        'fl_fort_lauderdale_st_thomas_aquinas': 'FL_STAQ',
        'fl_bradenton_img_academy': 'FL_IMGA',
        'tx_katy_katy': 'TX_KATY',
        'tx_austin_westlake': 'TX_WLAK'
    };

    if (knownMappings[frontendId]) {
        return knownMappings[frontendId];
    }

    // Try to construct a reasonable database ID
    // Take state + first 4 chars of last part
    const lastPart = parts[parts.length - 1] || '';
    const abbr = lastPart.substring(0, 4).toUpperCase();
    return `${state}_${abbr}`;
}

/**
 * Convert player from API format to RosterManager format
 */
function convertPlayerToRosterFormat(player) {
    return {
        id: player.id,
        schoolId: player.school_id,
        header: {
            firstName: player.first_name,
            lastName: player.last_name,
            position: player.position,
            positionGroup: player.position_group,
            jerseyNumber: player.jersey_number,
            class: player.class,
            overall: player.overall,
            potential: player.potential,
            starRating: player.star_rating || calculateStarRating(player.overall),
            archetype: player.development_trait || 'Normal',
            height: player.height_inches,
            weight: player.weight,
            hometown: `${player.hometown_city}, ${player.hometown_state}`,
            faceImage: player.face_image
        },
        attributes: {
            speed: player.speed,
            strength: player.strength,
            agility: player.agility,
            awareness: player.awareness,
            stamina: player.stamina
        },
        recruiting: player.commitment_status ? {
            starRating: player.star_rating,
            totalOffers: player.total_offers,
            status: player.commitment_status
        } : null
    };
}

/**
 * Calculate star rating from overall
 */
function calculateStarRating(overall) {
    if (overall >= 90) return 5;
    if (overall >= 80) return 4;
    if (overall >= 70) return 3;
    if (overall >= 60) return 2;
    return 1;
}

/**
 * Render the roster based on current view mode
 */
function renderCurrentRoster() {
    const viewMode = document.querySelector('.view-btn.active')?.dataset.view || 'depth-chart';
    console.log('renderCurrentRoster called, viewMode:', viewMode);

    // Hide all views first
    const depthChartView = document.getElementById('roster-depth-chart-view');
    const cardsView = document.getElementById('roster-cards-view');
    const tableView = document.getElementById('roster-table-view');

    if (depthChartView) depthChartView.style.display = 'none';
    if (cardsView) cardsView.style.display = 'none';
    if (tableView) tableView.style.display = 'none';

    // Get filtered roster
    const players = window.getFilteredRoster ? window.getFilteredRoster() : (window.RosterManager?.currentRoster || window.currentRoster || []);
    console.log('Roster has', players.length, 'players');

    if (viewMode === 'depth-chart') {
        if (depthChartView) {
            depthChartView.style.display = 'block';
            console.log('Calling renderDepthChart, function exists:', !!window.renderDepthChart);
            if (window.renderDepthChart) {
                window.renderDepthChart('roster-depth-chart-view');
            } else {
                console.error('renderDepthChart function not found!');
                depthChartView.innerHTML = '<div style="padding: 40px; text-align: center; color: red;">Error: Depth chart module not loaded</div>';
            }
        } else {
            console.error('roster-depth-chart-view element not found!');
        }
    } else if (viewMode === 'table') {
        if (tableView) {
            tableView.style.display = 'block';
            const tbody = document.getElementById('roster-tbody');
            if (tbody) {
                tbody.innerHTML = '';
                players.forEach(player => {
                    const row = window.createRosterRow ? window.createRosterRow(player) : createFallbackRow(player);
                    tbody.appendChild(row);
                });

                if (players.length === 0) {
                    tbody.innerHTML = '<tr><td colspan="9" style="text-align: center; padding: 40px; color: var(--text-muted);">No players match your filters</td></tr>';
                }
            }
        }
    } else if (viewMode === 'cards') {
        if (cardsView) {
            cardsView.style.display = 'block';
            cardsView.innerHTML = '';
            const grid = document.createElement('div');
            grid.className = 'player-cards-grid';
            players.forEach(player => {
                const card = window.createPlayerCard ? window.createPlayerCard(player, { size: 'full' }) : null;
                if (card) grid.appendChild(card);
            });
            cardsView.appendChild(grid);
        }
    }
}

/**
 * Create a fallback row if createRosterRow isn't available
 * Handles both old format and new header-based format from API
 */
function createFallbackRow(player) {
    // Get values supporting both formats
    const p = player.header || player;
    const firstName = p.firstName || p.first_name || '';
    const lastName = p.lastName || p.last_name || '';
    const position = p.position || '--';
    const jerseyNum = p.jerseyNumber || p.jersey_number || '--';
    const playerClass = p.class || '--';
    const overall = p.overall || '--';
    const potential = typeof p.potential === 'object' ? p.potential.grade : (p.potential || '--');
    const starRating = p.starRating || p.star_rating || 0;
    const height = p.height || p.height_inches ? formatHeight(p.height || p.height_inches) : '';
    const weight = p.weight ? `${p.weight} lbs` : '';
    const faceImage = p.faceImage || p.face_image || '';

    const tr = document.createElement('tr');
    tr.className = 'player-row';
    tr.dataset.playerId = player.id;
    tr.innerHTML = `
        <td class="col-face">
            ${faceImage ? `<img src="${faceImage}" alt="" class="player-face-thumb" onerror="this.style.display='none'">` : '<div class="player-face-placeholder"><i class="fas fa-user"></i></div>'}
        </td>
        <td class="col-num">${jerseyNum}</td>
        <td class="col-name">
            <div class="player-name-cell">
                <span class="player-name">${firstName} ${lastName}</span>
                <span class="player-height">${height} ${weight}</span>
            </div>
        </td>
        <td class="col-pos"><span class="pos-badge ${position.toLowerCase()}">${position}</span></td>
        <td class="col-year">${playerClass}</td>
        <td class="col-ovr"><span class="ovr-badge" style="background: ${getOverallColor(overall)}">${overall}</span></td>
        <td class="col-pot"><span class="pot-badge">${potential}</span></td>
        <td class="col-stars"><span class="stars">${'★'.repeat(starRating)}${'☆'.repeat(5 - starRating)}</span></td>
        <td class="col-status"><span class="status-badge healthy">Healthy</span></td>
        <td class="col-actions">
            <button class="row-action-btn" onclick="viewPlayer('${player.id}')" title="View Player"><i class="fas fa-eye"></i></button>
        </td>
    `;
    return tr;
}

/**
 * Format height from inches to feet'inches"
 */
function formatHeight(inches) {
    if (!inches) return '';
    const feet = Math.floor(inches / 12);
    const remainingInches = inches % 12;
    return `${feet}'${remainingInches}"`;
}

/**
 * Get color based on overall rating
 */
function getOverallColor(overall) {
    if (overall >= 90) return '#FFD700'; // Gold
    if (overall >= 80) return '#28a745'; // Green
    if (overall >= 70) return '#17a2b8'; // Blue
    if (overall >= 60) return '#ffc107'; // Yellow
    return '#6c757d'; // Gray
}

/**
 * View player details
 */
function viewPlayer(playerId) {
    console.log('Viewing player:', playerId);
    // Open player detail modal if available
    if (window.openPlayerDetailModal) {
        const player = window.RosterManager?.currentRoster?.find(p => p.id === playerId);
        if (player) {
            window.openPlayerDetailModal(player);
        }
    }
}

/**
 * Update roster statistics display
 */
function updateRosterStats() {
    const roster = window.RosterManager?.currentRoster || currentRosterData || [];

    if (roster.length === 0) {
        const totalEl = document.getElementById('roster-total');
        const seniorsEl = document.getElementById('roster-seniors');
        const avgEl = document.getElementById('roster-avg-ovr');
        const starsEl = document.getElementById('roster-stars');
        if (totalEl) totalEl.textContent = '0';
        if (seniorsEl) seniorsEl.textContent = '0';
        if (avgEl) avgEl.textContent = '--';
        if (starsEl) starsEl.textContent = '0';
        return;
    }

    // Calculate stats directly
    let totalOverall = 0;
    let seniors = 0;
    let fourPlusStars = 0;

    roster.forEach(player => {
        const p = player.header || player;
        totalOverall += p.overall || 0;
        if (p.class === 'Senior' || p.class === 'Sr') seniors++;
        const stars = p.starRating || p.star_rating || 0;
        if (stars >= 4) fourPlusStars++;
    });

    const avgOverall = Math.round(totalOverall / roster.length);

    // Update UI
    const totalEl = document.getElementById('roster-total');
    const seniorsEl = document.getElementById('roster-seniors');
    const avgEl = document.getElementById('roster-avg-ovr');
    const starsEl = document.getElementById('roster-stars');

    if (totalEl) totalEl.textContent = roster.length;
    if (seniorsEl) seniorsEl.textContent = seniors;
    if (avgEl) avgEl.textContent = avgOverall || '--';
    if (starsEl) starsEl.textContent = fourPlusStars;
}

/**
 * Initialize roster control event listeners
 */
function initRosterControls() {
    // Position filter
    const posFilter = document.getElementById('filter-position');
    if (posFilter) {
        posFilter.addEventListener('change', (e) => {
            if (window.setRosterFilter) {
                window.setRosterFilter('position', e.target.value);
            }
            renderCurrentRoster();
        });
    }

    // Year filter
    const yearFilter = document.getElementById('filter-year');
    if (yearFilter) {
        yearFilter.addEventListener('change', (e) => {
            if (window.setRosterFilter) {
                window.setRosterFilter('year', e.target.value);
            }
            renderCurrentRoster();
        });
    }

    // Search
    const searchInput = document.getElementById('search-player');
    if (searchInput) {
        let debounceTimer;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                if (window.setRosterFilter) {
                    window.setRosterFilter('search', e.target.value);
                }
                renderCurrentRoster();
            }, 300);
        });
    }

    // View toggle buttons
    const viewBtns = document.querySelectorAll('.view-btn');
    viewBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            viewBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderCurrentRoster();
        });
    });

    // View Coaches button
    const viewCoachesBtn = document.getElementById('btn-view-coaches');
    if (viewCoachesBtn) {
        viewCoachesBtn.addEventListener('click', toggleCoachingStaff);
    }

    // Sort button
    const sortBtn = document.getElementById('btn-sort-roster');
    if (sortBtn) {
        sortBtn.addEventListener('click', showSortMenu);
    }
}

/**
 * Toggle coaching staff section visibility
 */
function toggleCoachingStaff() {
    const section = document.getElementById('coaching-staff-section');
    const container = document.getElementById('coach-cards-container');
    const btn = document.getElementById('btn-view-coaches');

    if (!section || !container) return;

    const isVisible = section.style.display !== 'none';

    if (isVisible) {
        section.style.display = 'none';
        btn.innerHTML = '<i class="fas fa-chalkboard-teacher"></i> View Coaches';
    } else {
        section.style.display = 'block';
        btn.innerHTML = '<i class="fas fa-users"></i> View Players';

        // Render coaches if not already done
        if (container.children.length === 0 && coachingStaff) {
            const { headCoach, offensiveCoordinator, defensiveCoordinator } = coachingStaff;

            [headCoach, offensiveCoordinator, defensiveCoordinator].forEach(coach => {
                if (coach && window.createCoachCard) {
                    const card = window.createCoachCard(coach, { size: 'full' });
                    container.appendChild(card);
                }
            });
        }
    }
}

/**
 * Show sort menu for roster
 */
function showSortMenu() {
    // Simple sort toggle for now
    const currentSort = window.RosterManager?.sortBy || 'overall';
    const currentDir = window.RosterManager?.sortDirection || 'desc';

    const newDir = currentDir === 'desc' ? 'asc' : 'desc';

    if (window.setRosterSort) {
        window.setRosterSort(currentSort, newDir);
        renderCurrentRoster();
    }
}

/**
 * Close detail modal
 */
function closeDetailModal() {
    const overlay = document.getElementById('detail-modal-overlay');
    if (overlay) {
        overlay.classList.remove('active');
    }
}

// =============================================
// STANDINGS PAGE FUNCTIONS
// =============================================

/**
 * Load standings from the server
 */
async function loadStandings() {
    const container = document.getElementById('standings-container');
    if (!container) return;

    const seasonYear = GameState.currentSeason || 2024;
    const stateFilter = document.getElementById('standings-state-filter')?.value || '';
    const divisionFilter = document.getElementById('standings-division-filter')?.value || '';

    // Update season display
    const seasonDisplay = document.getElementById('standings-season');
    if (seasonDisplay) seasonDisplay.textContent = seasonYear;

    // Show loading
    container.innerHTML = `
        <div class="standings-loading">
            <i class="fas fa-spinner fa-spin"></i>
            <p>Loading standings...</p>
        </div>
    `;

    try {
        let url = `${API_BASE_URL}/seasons/${seasonYear}/standings`;
        const params = new URLSearchParams();
        if (stateFilter) params.append('state', stateFilter);
        if (divisionFilter) params.append('classification', divisionFilter);
        if (params.toString()) url += `?${params.toString()}`;

        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch standings');

        const data = await response.json();
        renderStandings(data);
    } catch (error) {
        console.warn('Could not load standings from server:', error.message);
        // Fall back to local data
        renderLocalStandings();
    }
}

/**
 * Render standings from server data
 */
function renderStandings(data) {
    const container = document.getElementById('standings-container');
    if (!container) return;

    if (!data.standings || data.standings.length === 0) {
        container.innerHTML = `
            <div class="standings-empty">
                <i class="fas fa-trophy"></i>
                <p>No standings data available yet. Advance the week to simulate games!</p>
            </div>
        `;
        return;
    }

    // Group by classification
    const byClassification = data.by_classification || {};
    const classifications = Object.keys(byClassification).sort();

    let html = '';
    classifications.forEach(classification => {
        const teams = byClassification[classification];
        html += renderDivisionStandings(classification, teams);
    });

    container.innerHTML = html;
}

/**
 * Render standings from local schools data (fallback)
 */
function renderLocalStandings() {
    const container = document.getElementById('standings-container');
    if (!container) return;

    // Get schools from local data
    const schools = window.schools || [];
    if (schools.length === 0) {
        container.innerHTML = `
            <div class="standings-empty">
                <i class="fas fa-trophy"></i>
                <p>No schools data available.</p>
            </div>
        `;
        return;
    }

    // Group schools by state
    const byState = {};
    schools.forEach(school => {
        const state = school.state || 'Unknown';
        if (!byState[state]) byState[state] = [];
        byState[state].push({
            ...school,
            wins: 0,
            losses: 0,
            ties: 0,
            points_for: 0,
            points_against: 0
        });
    });

    let html = '';
    Object.keys(byState).sort().forEach(state => {
        html += renderDivisionStandings(state, byState[state]);
    });

    container.innerHTML = html;
}

/**
 * Render a single division's standings table
 */
function renderDivisionStandings(title, teams) {
    const myTeamId = GameState.selectedSchoolId;

    let rowsHtml = '';
    teams.forEach((team, index) => {
        const isMyTeam = team.school_id === myTeamId || team.id === myTeamId;
        const wins = team.wins || 0;
        const losses = team.losses || 0;
        const ties = team.ties || 0;
        const record = `${wins}-${losses}${ties > 0 ? `-${ties}` : ''}`;

        let recordClass = 'even';
        if (wins > losses) recordClass = 'winning';
        else if (losses > wins) recordClass = 'losing';

        const pf = team.points_for || 0;
        const pa = team.points_against || 0;
        const diff = pf - pa;
        const diffDisplay = diff >= 0 ? `+${diff}` : diff;

        rowsHtml += `
            <tr class="${isMyTeam ? 'my-team' : ''}">
                <td class="standings-rank">${index + 1}</td>
                <td>
                    <div class="standings-team">
                        <div class="standings-team-logo">🏈</div>
                        <div class="standings-team-info">
                            <span class="standings-team-name">${team.name || 'Unknown'} ${team.mascot || ''}</span>
                            <span class="standings-team-conf">${team.conference || team.league || ''}</span>
                        </div>
                    </div>
                </td>
                <td class="standings-record ${recordClass}">${record}</td>
                <td class="standings-points text-center">${pf}</td>
                <td class="standings-points text-center">${pa}</td>
                <td class="standings-points text-center">${diffDisplay}</td>
            </tr>
        `;
    });

    return `
        <div class="standings-division">
            <div class="standings-division-header">
                <h3 class="standings-division-title">
                    <i class="fas fa-trophy"></i> ${title}
                </h3>
                <span class="standings-division-count">${teams.length} teams</span>
            </div>
            <table class="standings-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Team</th>
                        <th>Record</th>
                        <th class="text-center">PF</th>
                        <th class="text-center">PA</th>
                        <th class="text-center">Diff</th>
                    </tr>
                </thead>
                <tbody>
                    ${rowsHtml}
                </tbody>
            </table>
        </div>
    `;
}

/**
 * Initialize standings page
 */
function initializeStandingsPage() {
    // Populate state filter
    const stateFilter = document.getElementById('standings-state-filter');
    if (stateFilter && window.schools) {
        const states = [...new Set(window.schools.map(s => s.state).filter(Boolean))].sort();
        states.forEach(state => {
            const option = document.createElement('option');
            option.value = state;
            option.textContent = state;
            stateFilter.appendChild(option);
        });

        // Add change listener
        stateFilter.addEventListener('change', loadStandings);
    }

    // Add division filter listener
    const divisionFilter = document.getElementById('standings-division-filter');
    if (divisionFilter) {
        divisionFilter.addEventListener('change', loadStandings);
    }

    // Load standings
    loadStandings();
}

// =============================================
// SCHEDULE PAGE
// =============================================

/**
 * Initialize schedule page
 */
function initializeSchedulePage() {
    const teamId = GameState.selectedSchoolId;

    // Render upcoming game
    if (window.renderUpcomingGame) {
        window.renderUpcomingGame('upcoming-game-container', teamId);
    }

    // Render team schedule
    if (window.renderSchedule) {
        window.renderSchedule('schedule-container', teamId);
    }

    // Setup tab switching
    const tabs = document.querySelectorAll('.schedule-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const view = tab.dataset.view;

            // Toggle visibility
            document.getElementById('schedule-container').style.display =
                view === 'team' ? 'block' : 'none';
            document.getElementById('upcoming-game-container').style.display =
                view === 'team' ? 'block' : 'none';
            document.getElementById('weekly-schedule-container').style.display =
                view === 'weekly' ? 'block' : 'none';

            // Render weekly schedule if selected
            if (view === 'weekly' && window.renderWeeklySchedule) {
                window.renderWeeklySchedule('weekly-schedule-container', GameState.currentWeek);
            }
        });
    });
}

// =============================================
// STATS PAGE
// =============================================

/**
 * Initialize stats page
 */
function initializeStatsPage() {
    const teamId = GameState.selectedSchoolId;

    // Render team stats
    if (window.renderTeamStats) {
        window.renderTeamStats('team-stats-container', teamId);
    }

    // Setup tab switching
    const tabs = document.querySelectorAll('.stats-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const view = tab.dataset.view;

            // Toggle visibility
            document.getElementById('team-stats-container').style.display =
                view === 'team' ? 'block' : 'none';
            document.getElementById('leaderboards-container').style.display =
                view === 'leaders' ? 'block' : 'none';
            document.getElementById('game-log-container').style.display =
                view === 'games' ? 'block' : 'none';

            // Render content based on tab
            if (view === 'leaders' && window.renderLeaderboards) {
                window.renderLeaderboards('leaderboards-container', 'passing');
            }
            if (view === 'games' && window.renderGameLog) {
                window.renderGameLog('game-log-container', teamId);
            }
        });
    });
}

// =============================================
// JERSEY NUMBERS PAGE
// =============================================

let jerseyAssignments = {}; // Store jersey assignments
let originalJerseyAssignments = {}; // For reset functionality

/**
 * Initialize jersey numbers page
 */
async function initializeJerseyPage() {
    // Load roster if not already loaded
    if (!rosterInitialized) {
        await initializeRosterPage();
    }

    // Get current roster
    const roster = window.RosterManager?.currentRoster || currentRosterData || [];

    // Store original assignments
    roster.forEach(player => {
        const p = player.header || player;
        const playerId = player.id;
        const jerseyNum = p.jerseyNumber || p.jersey_number;
        jerseyAssignments[playerId] = jerseyNum;
        originalJerseyAssignments[playerId] = jerseyNum;
    });

    // Render jersey table
    renderJerseyTable(roster);

    // Setup event listeners
    setupJerseyFilters();
    setupJerseyButtons();

    // Update duplicate count
    updateDuplicateCount();
}

/**
 * Render the jersey numbers table
 */
function renderJerseyTable(roster) {
    const tbody = document.getElementById('jersey-tbody');
    if (!tbody) return;

    // Get used numbers for duplicate detection
    const usedNumbers = {};
    Object.entries(jerseyAssignments).forEach(([playerId, num]) => {
        if (num) {
            if (!usedNumbers[num]) usedNumbers[num] = [];
            usedNumbers[num].push(playerId);
        }
    });

    tbody.innerHTML = '';

    roster.forEach(player => {
        const p = player.header || player;
        const playerId = player.id;
        const firstName = p.firstName || p.first_name || '';
        const lastName = p.lastName || p.last_name || '';
        const position = p.position || '--';
        const playerClass = p.class || '--';
        const overall = p.overall || '--';
        const faceImage = p.faceImage || p.face_image || '';
        const currentJersey = jerseyAssignments[playerId] || '';

        // Check if this number is a duplicate
        const isDuplicate = currentJersey && usedNumbers[currentJersey]?.length > 1;

        const tr = document.createElement('tr');
        tr.className = isDuplicate ? 'has-duplicate' : '';
        tr.dataset.playerId = playerId;
        tr.innerHTML = `
            <td>
                ${faceImage ? `<img src="${faceImage}" class="jersey-player-face" onerror="this.style.display='none'">` : '<div class="jersey-player-face" style="display:flex;align-items:center;justify-content:center;color:var(--text-muted);"><i class="fas fa-user"></i></div>'}
            </td>
            <td>
                <div class="jersey-player-info">
                    <span class="jersey-player-name">${firstName} ${lastName}</span>
                </div>
            </td>
            <td><span class="pos-badge ${position.toLowerCase()}">${position}</span></td>
            <td>${playerClass}</td>
            <td><span class="ovr-badge" style="background:${getOverallColor(overall)}">${overall}</span></td>
            <td>
                <select class="jersey-number-select ${isDuplicate ? 'has-duplicate' : ''}"
                        data-player-id="${playerId}"
                        onchange="handleJerseyChange('${playerId}', this.value)">
                    <option value="">--</option>
                    ${generateJerseyOptions(currentJersey, usedNumbers, playerId)}
                </select>
            </td>
            <td>
                <span class="jersey-status ${isDuplicate ? 'duplicate' : 'available'}">
                    ${isDuplicate ? '<i class="fas fa-exclamation-circle"></i> Duplicate' : '<i class="fas fa-check-circle"></i> OK'}
                </span>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

/**
 * Generate jersey number options with duplicate indicators
 */
function generateJerseyOptions(currentValue, usedNumbers, currentPlayerId) {
    let options = '';
    for (let i = 1; i <= 99; i++) {
        const isTaken = usedNumbers[i] && usedNumbers[i].some(id => id !== currentPlayerId);
        const isSelected = currentValue === i || currentValue === String(i);
        options += `<option value="${i}" ${isSelected ? 'selected' : ''} class="${isTaken ? 'jersey-number-option taken' : ''}">${i}${isTaken ? ' (taken)' : ''}</option>`;
    }
    return options;
}

/**
 * Handle jersey number change
 */
function handleJerseyChange(playerId, newValue) {
    jerseyAssignments[playerId] = newValue ? parseInt(newValue) : null;

    // Re-render to update duplicate indicators
    const roster = window.RosterManager?.currentRoster || currentRosterData || [];
    renderJerseyTable(roster);
    updateDuplicateCount();
}

/**
 * Update duplicate count display
 */
function updateDuplicateCount() {
    const usedNumbers = {};
    Object.entries(jerseyAssignments).forEach(([playerId, num]) => {
        if (num) {
            if (!usedNumbers[num]) usedNumbers[num] = [];
            usedNumbers[num].push(playerId);
        }
    });

    let duplicateCount = 0;
    Object.values(usedNumbers).forEach(players => {
        if (players.length > 1) duplicateCount += players.length;
    });

    const countEl = document.getElementById('duplicate-count-num');
    const warningEl = document.getElementById('jersey-duplicate-count');
    if (countEl) countEl.textContent = duplicateCount;
    if (warningEl) warningEl.style.display = duplicateCount > 0 ? 'flex' : 'none';
}

/**
 * Setup jersey filter event listeners
 */
function setupJerseyFilters() {
    const posFilter = document.getElementById('jersey-position-filter');
    const searchInput = document.getElementById('jersey-search');

    if (posFilter) {
        posFilter.addEventListener('change', filterJerseyTable);
    }

    if (searchInput) {
        let debounce;
        searchInput.addEventListener('input', () => {
            clearTimeout(debounce);
            debounce = setTimeout(filterJerseyTable, 300);
        });
    }
}

/**
 * Filter jersey table
 */
function filterJerseyTable() {
    const posFilter = document.getElementById('jersey-position-filter')?.value || '';
    const searchTerm = document.getElementById('jersey-search')?.value?.toLowerCase() || '';

    let roster = window.RosterManager?.currentRoster || currentRosterData || [];

    // Filter by position
    if (posFilter) {
        roster = roster.filter(player => {
            const p = player.header || player;
            return p.position === posFilter;
        });
    }

    // Filter by search
    if (searchTerm) {
        roster = roster.filter(player => {
            const p = player.header || player;
            const name = `${p.firstName || p.first_name || ''} ${p.lastName || p.last_name || ''}`.toLowerCase();
            return name.includes(searchTerm);
        });
    }

    renderJerseyTable(roster);
}

/**
 * Setup jersey action buttons
 */
function setupJerseyButtons() {
    const resetBtn = document.getElementById('btn-reset-jerseys');
    const saveBtn = document.getElementById('btn-save-jerseys');

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            jerseyAssignments = { ...originalJerseyAssignments };
            const roster = window.RosterManager?.currentRoster || currentRosterData || [];
            renderJerseyTable(roster);
            updateDuplicateCount();
            showNotification('Jersey numbers reset to original', 'info');
        });
    }

    if (saveBtn) {
        saveBtn.addEventListener('click', async () => {
            try {
                // Save to API
                const response = await fetch(`${API_BASE_URL}/players/jerseys`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ assignments: jerseyAssignments })
                });

                if (response.ok) {
                    // Update original assignments
                    originalJerseyAssignments = { ...jerseyAssignments };
                    showNotification('Jersey numbers saved successfully!', 'success');
                } else {
                    showNotification('Failed to save jersey numbers', 'error');
                }
            } catch (error) {
                console.error('Error saving jerseys:', error);
                // Still update local state
                originalJerseyAssignments = { ...jerseyAssignments };
                showNotification('Jersey numbers saved locally', 'info');
            }
        });
    }
}

/**
 * Show notification toast
 */
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existing = document.querySelector('.notification-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `notification-toast notification-${type}`;
    toast.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    toast.style.cssText = `
        position: fixed;
        bottom: 80px;
        right: 20px;
        padding: 12px 20px;
        background: var(--bg-secondary);
        border: 1px solid var(--border-color);
        border-radius: 8px;
        color: var(--text-primary);
        font-size: 14px;
        display: flex;
        align-items: center;
        gap: 10px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;

    if (type === 'success') toast.style.borderColor = 'var(--accent-green)';
    if (type === 'error') toast.style.borderColor = 'var(--accent-red)';

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Export for use in other modules
window.GameState = GameState;
window.navigateTo = navigateTo;
window.advanceWeek = advanceWeek;
window.playGame = playGame;
window.initializeTeamData = initializeTeamData;
window.updateDashboard = updateDashboard;
window.initializeRosterPage = initializeRosterPage;
window.switchRosterLevel = switchRosterLevel;
window.closeDetailModal = closeDetailModal;
window.loadStandings = loadStandings;
window.initializeStandingsPage = initializeStandingsPage;
window.initializeJerseyPage = initializeJerseyPage;
window.handleJerseyChange = handleJerseyChange;
