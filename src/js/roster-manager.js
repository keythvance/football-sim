/**
 * High School Football Sim - Roster Management System
 * Handles roster generation, display, filtering, and management
 * Version 0.2.0
 */

// =============================================
// ROSTER STATE
// =============================================

const RosterManager = {
    currentRoster: [],
    coachingStaff: null,
    filters: {
        position: 'all',
        class: 'all',
        searchTerm: ''
    },
    sortBy: 'overall',
    sortDirection: 'desc'
};

// Make roster accessible globally for card click handlers
window.currentRoster = RosterManager.currentRoster;

// =============================================
// ROSTER INITIALIZATION
// =============================================

/**
 * Initialize roster for a school
 */
function initializeRoster(schoolId, teamOverall = 75) {
    // Generate full roster
    RosterManager.currentRoster = generateRoster({
        schoolId,
        teamOverall,
        year: new Date().getFullYear()
    });

    // Generate coaching staff
    const school = window.getSchoolById ? window.getSchoolById(schoolId) : null;
    const prestige = school?.prestige || 70;

    RosterManager.coachingStaff = generateCoachingStaff({
        schoolId,
        prestige
    });

    // Update global reference
    window.currentRoster = RosterManager.currentRoster;

    console.log(`Roster initialized: ${RosterManager.currentRoster.length} players`);
    console.log(`Head Coach: ${RosterManager.coachingStaff.headCoach.header.firstName} ${RosterManager.coachingStaff.headCoach.header.lastName}`);

    return {
        roster: RosterManager.currentRoster,
        staff: RosterManager.coachingStaff
    };
}

/**
 * Load roster from save data
 */
function loadRosterFromSave(saveData) {
    if (saveData.roster) {
        RosterManager.currentRoster = saveData.roster;
        window.currentRoster = RosterManager.currentRoster;
    }
    if (saveData.coachingStaff) {
        RosterManager.coachingStaff = saveData.coachingStaff;
    }
}

// =============================================
// ROSTER FILTERING & SORTING
// =============================================

/**
 * Get filtered and sorted roster
 */
function getFilteredRoster() {
    let roster = [...RosterManager.currentRoster];

    // Apply position filter
    if (RosterManager.filters.position !== 'all') {
        roster = roster.filter(p => p.header.position === RosterManager.filters.position);
    }

    // Apply class filter
    if (RosterManager.filters.class !== 'all') {
        roster = roster.filter(p => p.header.class === RosterManager.filters.class);
    }

    // Apply search filter
    if (RosterManager.filters.searchTerm) {
        const term = RosterManager.filters.searchTerm.toLowerCase();
        roster = roster.filter(p =>
            p.header.firstName.toLowerCase().includes(term) ||
            p.header.lastName.toLowerCase().includes(term) ||
            p.header.position.toLowerCase().includes(term) ||
            p.header.archetype.toLowerCase().includes(term)
        );
    }

    // Apply sorting
    roster.sort((a, b) => {
        let aVal, bVal;

        switch (RosterManager.sortBy) {
            case 'overall':
                aVal = a.header.overall;
                bVal = b.header.overall;
                break;
            case 'name':
                aVal = a.header.lastName;
                bVal = b.header.lastName;
                break;
            case 'position':
                aVal = a.header.position;
                bVal = b.header.position;
                break;
            case 'class':
                const classOrder = { 'Sr': 4, 'Jr': 3, 'So': 2, 'Fr': 1 };
                aVal = classOrder[a.header.class] || 0;
                bVal = classOrder[b.header.class] || 0;
                break;
            case 'potential':
                const potOrder = { 'A+': 11, 'A': 10, 'A-': 9, 'B+': 8, 'B': 7, 'B-': 6, 'C+': 5, 'C': 4, 'C-': 3, 'D': 2, 'F': 1 };
                aVal = potOrder[a.header.potential] || 0;
                bVal = potOrder[b.header.potential] || 0;
                break;
            case 'stars':
                aVal = a.header.starRating;
                bVal = b.header.starRating;
                break;
            default:
                aVal = a.header.overall;
                bVal = b.header.overall;
        }

        if (typeof aVal === 'string') {
            return RosterManager.sortDirection === 'asc'
                ? aVal.localeCompare(bVal)
                : bVal.localeCompare(aVal);
        }

        return RosterManager.sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
    });

    return roster;
}

/**
 * Set filter value
 */
function setRosterFilter(filterType, value) {
    RosterManager.filters[filterType] = value;
    renderRosterDisplay();
}

/**
 * Set sort configuration
 */
function setRosterSort(sortBy, direction = null) {
    if (RosterManager.sortBy === sortBy && direction === null) {
        // Toggle direction
        RosterManager.sortDirection = RosterManager.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
        RosterManager.sortBy = sortBy;
        if (direction) RosterManager.sortDirection = direction;
    }
    renderRosterDisplay();
}

// =============================================
// ROSTER DISPLAY
// =============================================

/**
 * Render roster to the page
 */
function renderRosterDisplay(options = {}) {
    const {
        containerId = 'roster-container',
        displayMode = 'table', // 'table', 'cards', 'mini'
        showFilters = true
    } = options;

    const container = document.getElementById(containerId);
    if (!container) return;

    const roster = getFilteredRoster();

    // Clear container
    container.innerHTML = '';

    // Add filters if enabled
    if (showFilters) {
        container.appendChild(createRosterFilters());
    }

    // Roster summary
    container.appendChild(createRosterSummary());

    // Create display based on mode
    switch (displayMode) {
        case 'cards':
            container.appendChild(createRosterCardsView(roster));
            break;
        case 'mini':
            container.appendChild(createRosterMiniView(roster));
            break;
        case 'table':
        default:
            container.appendChild(createRosterTableView(roster));
    }
}

/**
 * Create roster filters UI
 */
function createRosterFilters() {
    const filtersDiv = document.createElement('div');
    filtersDiv.className = 'roster-filters';

    filtersDiv.innerHTML = `
        <div class="filter-group">
            <label>Position</label>
            <select id="filter-position" onchange="setRosterFilter('position', this.value)">
                <option value="all">All Positions</option>
                <optgroup label="Offense">
                    <option value="QB">QB - Quarterback</option>
                    <option value="RB">RB - Running Back</option>
                    <option value="WR">WR - Wide Receiver</option>
                    <option value="TE">TE - Tight End</option>
                    <option value="OL">OL - Offensive Line</option>
                </optgroup>
                <optgroup label="Defense">
                    <option value="DL">DL - Defensive Line</option>
                    <option value="LB">LB - Linebacker</option>
                    <option value="CB">CB - Cornerback</option>
                    <option value="S">S - Safety</option>
                </optgroup>
                <optgroup label="Special Teams">
                    <option value="K">K - Kicker</option>
                    <option value="P">P - Punter</option>
                </optgroup>
            </select>
        </div>

        <div class="filter-group">
            <label>Class</label>
            <select id="filter-class" onchange="setRosterFilter('class', this.value)">
                <option value="all">All Classes</option>
                <option value="Sr">Seniors</option>
                <option value="Jr">Juniors</option>
                <option value="So">Sophomores</option>
                <option value="Fr">Freshmen</option>
            </select>
        </div>

        <div class="filter-group">
            <label>Search</label>
            <input type="text" id="filter-search" placeholder="Search players..."
                   onkeyup="setRosterFilter('searchTerm', this.value)">
        </div>

        <div class="filter-group">
            <label>Sort By</label>
            <select id="sort-by" onchange="setRosterSort(this.value)">
                <option value="overall">Overall Rating</option>
                <option value="name">Name</option>
                <option value="position">Position</option>
                <option value="class">Class Year</option>
                <option value="potential">Potential</option>
                <option value="stars">Star Rating</option>
            </select>
        </div>

        <div class="filter-group">
            <button class="btn-toggle-view" onclick="toggleRosterView()">
                <i class="fas fa-th"></i>
            </button>
        </div>
    `;

    // Set current filter values
    setTimeout(() => {
        const posFilter = document.getElementById('filter-position');
        const classFilter = document.getElementById('filter-class');
        const searchFilter = document.getElementById('filter-search');
        const sortSelect = document.getElementById('sort-by');

        if (posFilter) posFilter.value = RosterManager.filters.position;
        if (classFilter) classFilter.value = RosterManager.filters.class;
        if (searchFilter) searchFilter.value = RosterManager.filters.searchTerm;
        if (sortSelect) sortSelect.value = RosterManager.sortBy;
    }, 0);

    return filtersDiv;
}

/**
 * Create roster summary stats
 */
function createRosterSummary() {
    const roster = RosterManager.currentRoster;
    const summaryDiv = document.createElement('div');
    summaryDiv.className = 'roster-summary-bar';

    // Calculate stats
    const totalPlayers = roster.length;
    const avgOverall = Math.round(roster.reduce((sum, p) => sum + p.header.overall, 0) / totalPlayers);
    const starPlayers = roster.filter(p => p.header.starRating >= 4).length;
    const seniors = roster.filter(p => p.header.class === 'Sr').length;
    const freshmen = roster.filter(p => p.header.class === 'Fr').length;

    summaryDiv.innerHTML = `
        <div class="summary-stat">
            <span class="summary-value">${totalPlayers}</span>
            <span class="summary-label">Players</span>
        </div>
        <div class="summary-stat">
            <span class="summary-value">${avgOverall}</span>
            <span class="summary-label">Avg OVR</span>
        </div>
        <div class="summary-stat">
            <span class="summary-value">${starPlayers}</span>
            <span class="summary-label">Stars (4+)</span>
        </div>
        <div class="summary-stat">
            <span class="summary-value">${seniors}</span>
            <span class="summary-label">Seniors</span>
        </div>
        <div class="summary-stat">
            <span class="summary-value">${freshmen}</span>
            <span class="summary-label">Freshmen</span>
        </div>
    `;

    return summaryDiv;
}

/**
 * Create table view of roster
 */
function createRosterTableView(roster) {
    const tableWrapper = document.createElement('div');
    tableWrapper.className = 'roster-table-wrapper';

    const table = document.createElement('table');
    table.className = 'roster-table';

    table.innerHTML = `
        <thead>
            <tr>
                <th onclick="setRosterSort('overall')">OVR</th>
                <th onclick="setRosterSort('position')">POS</th>
                <th onclick="setRosterSort('name')">Name</th>
                <th onclick="setRosterSort('class')">Class</th>
                <th>Archetype</th>
                <th>Height</th>
                <th>Weight</th>
                <th onclick="setRosterSort('potential')">POT</th>
                <th onclick="setRosterSort('stars')">Stars</th>
                <th></th>
            </tr>
        </thead>
        <tbody id="roster-tbody">
        </tbody>
    `;

    const tbody = table.querySelector('#roster-tbody');
    roster.forEach(player => {
        tbody.appendChild(createRosterRow(player));
    });

    tableWrapper.appendChild(table);

    if (roster.length === 0) {
        const noResults = document.createElement('div');
        noResults.className = 'no-results';
        noResults.innerHTML = '<i class="fas fa-search"></i> No players match your filters';
        tableWrapper.appendChild(noResults);
    }

    return tableWrapper;
}

/**
 * Create cards view of roster
 */
function createRosterCardsView(roster) {
    const grid = document.createElement('div');
    grid.className = 'player-cards-grid';

    const school = window.getSchoolById ? window.getSchoolById(RosterManager.currentRoster[0]?.schoolId) : null;
    const teamColors = school?.colors || null;

    roster.forEach(player => {
        grid.appendChild(createPlayerCard(player, {
            size: 'compact',
            teamColors,
            showAttributes: false
        }));
    });

    if (roster.length === 0) {
        grid.innerHTML = '<div class="no-results"><i class="fas fa-search"></i> No players match your filters</div>';
    }

    return grid;
}

/**
 * Create mini cards view of roster
 */
function createRosterMiniView(roster) {
    const list = document.createElement('div');
    list.className = 'mini-cards-list';

    roster.forEach(player => {
        list.appendChild(createMiniPlayerCard(player));
    });

    if (roster.length === 0) {
        list.innerHTML = '<div class="no-results"><i class="fas fa-search"></i> No players match your filters</div>';
    }

    return list;
}

// Current display mode
let currentDisplayMode = 'table';

/**
 * Toggle between display modes
 */
function toggleRosterView() {
    const modes = ['table', 'cards', 'mini'];
    const currentIndex = modes.indexOf(currentDisplayMode);
    currentDisplayMode = modes[(currentIndex + 1) % modes.length];
    renderRosterDisplay({ displayMode: currentDisplayMode });
}

// =============================================
// DEPTH CHART
// =============================================

/**
 * Get depth chart by position
 */
function getDepthChart() {
    const depthChart = {};

    Positions.all.forEach(pos => {
        depthChart[pos] = RosterManager.currentRoster
            .filter(p => p.header.position === pos)
            .sort((a, b) => b.header.overall - a.header.overall);
    });

    return depthChart;
}

/**
 * Render depth chart view
 */
// NOTE: This simple depth chart is DEPRECATED - use the advanced Ball State style in depth-chart.js
// Keeping for backwards compatibility but renaming to avoid conflicts
function renderSimpleDepthChart(containerId = 'depth-chart-container') {
    const container = document.getElementById(containerId);
    if (!container) return;

    const depthChart = getDepthChart();

    container.innerHTML = `
        <h3 class="depth-chart-title"><i class="fas fa-layer-group"></i> Depth Chart</h3>
        <div class="depth-chart-grid">
            ${Object.entries(depthChart).map(([pos, players]) => `
                <div class="depth-position">
                    <div class="depth-position-header">${pos}</div>
                    <div class="depth-position-players">
                        ${players.map((player, index) => `
                            <div class="depth-player ${index === 0 ? 'starter' : ''}" onclick="openPlayerDetailModal(window.currentRoster.find(p => p.id === '${player.id}'))">
                                <span class="depth-rank">${index + 1}</span>
                                <span class="depth-overall" style="background: ${getOverallColor(player.header.overall)}">${player.header.overall}</span>
                                <span class="depth-name">${player.header.firstName.charAt(0)}. ${player.header.lastName}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// =============================================
// COACHING STAFF DISPLAY
// =============================================

/**
 * Render coaching staff section
 */
function renderCoachingStaff(containerId = 'coaching-staff-container') {
    const container = document.getElementById(containerId);
    if (!container || !RosterManager.coachingStaff) return;

    const staff = RosterManager.coachingStaff;

    container.innerHTML = `
        <h3 class="section-title"><i class="fas fa-clipboard"></i> Coaching Staff</h3>
        <div class="coach-cards-grid">
            ${[staff.headCoach, staff.offensiveCoordinator, staff.defensiveCoordinator]
                .filter(Boolean)
                .map(coach => createCoachCard(coach, { size: 'compact' }).outerHTML)
                .join('')}
        </div>
    `;
}

// =============================================
// ROSTER STATISTICS
// =============================================

/**
 * Get roster statistics
 */
function getRosterStats() {
    const roster = RosterManager.currentRoster;

    if (roster.length === 0) return null;

    const stats = {
        total: roster.length,
        byPosition: {},
        byClass: { Fr: 0, So: 0, Jr: 0, Sr: 0 },
        avgOverall: 0,
        avgOverallByPosition: {},
        starDistribution: { '5': 0, '4': 0, '3': 0, '2': 0, '1': 0 },
        potentialDistribution: {},
        topPlayers: [],
        needsAttention: [] // Positions with weak depth
    };

    let totalOverall = 0;

    roster.forEach(player => {
        const pos = player.header.position;
        const cls = player.header.class;

        // Count by position
        stats.byPosition[pos] = (stats.byPosition[pos] || 0) + 1;

        // Count by class
        stats.byClass[cls] = (stats.byClass[cls] || 0) + 1;

        // Sum overall
        totalOverall += player.header.overall;

        // Track overall by position
        if (!stats.avgOverallByPosition[pos]) {
            stats.avgOverallByPosition[pos] = { total: 0, count: 0 };
        }
        stats.avgOverallByPosition[pos].total += player.header.overall;
        stats.avgOverallByPosition[pos].count++;

        // Star distribution
        const starKey = Math.floor(player.header.starRating).toString();
        stats.starDistribution[starKey] = (stats.starDistribution[starKey] || 0) + 1;

        // Potential distribution
        stats.potentialDistribution[player.header.potential] =
            (stats.potentialDistribution[player.header.potential] || 0) + 1;
    });

    stats.avgOverall = Math.round(totalOverall / roster.length);

    // Calculate position averages
    Object.keys(stats.avgOverallByPosition).forEach(pos => {
        const data = stats.avgOverallByPosition[pos];
        stats.avgOverallByPosition[pos] = Math.round(data.total / data.count);
    });

    // Top 5 players
    stats.topPlayers = [...roster]
        .sort((a, b) => b.header.overall - a.header.overall)
        .slice(0, 5);

    // Find positions needing attention (low average or thin depth)
    Object.entries(stats.avgOverallByPosition).forEach(([pos, avg]) => {
        const count = stats.byPosition[pos];
        if (avg < 70 || count < 2) {
            stats.needsAttention.push({ position: pos, avgOverall: avg, depth: count });
        }
    });

    return stats;
}

// =============================================
// EXPORTS
// =============================================

window.RosterManager = RosterManager;
window.initializeRoster = initializeRoster;
window.loadRosterFromSave = loadRosterFromSave;
window.getFilteredRoster = getFilteredRoster;
window.setRosterFilter = setRosterFilter;
window.setRosterSort = setRosterSort;
window.renderRosterDisplay = renderRosterDisplay;
window.getDepthChart = getDepthChart;
window.renderSimpleDepthChart = renderSimpleDepthChart; // Renamed - use depth-chart.js for main view
window.renderCoachingStaff = renderCoachingStaff;
window.getRosterStats = getRosterStats;
window.toggleRosterView = toggleRosterView;
