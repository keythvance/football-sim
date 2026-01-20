/**
 * High School Football Sim - Advanced Depth Chart System v1.8
 * Ball State-style with General Settings + Position-specific views
 * Features: Radar charts, Attributes over time, Overall by position,
 *           Personality traits, Archetypes, Save functionality, RS position,
 *           Formation overrides, Mass redshirting
 *
 * v1.8 Changes:
 *   - Fixed scrolling issues on roster page
 *   - All positions now visible in General Settings view
 *   - Organized positions by Offense/Defense/Special Teams
 *   - Shows up to 10 players per position with rank numbers
 *   - Starter highlighting in general view
 */

console.log('[depth-chart.js] Script loading started...');

// =============================================
// VERSION
// =============================================
const DEPTH_CHART_VERSION = '1.8';

// =============================================
// POSITION CONFIGURATION
// =============================================

const DepthChartPositions = {
    offense: [
        { code: 'QB', name: 'Quarterback', slots: 3 },
        { code: 'RB', name: 'Runningback', slots: 4 },
        { code: 'WR', name: 'Wide Receiver', slots: 6 },
        { code: 'TE', name: 'Tight End', slots: 3 },
        { code: 'OL', name: 'Offensive Line', slots: 10 }
    ],
    defense: [
        { code: 'DL', name: 'Defensive Line', slots: 8 },
        { code: 'LB', name: 'Linebacker', slots: 6 },
        { code: 'CB', name: 'Cornerback', slots: 5 },
        { code: 'S', name: 'Safety', slots: 4 }
    ],
    specialTeams: [
        { code: 'K', name: 'Kicker', slots: 2 },
        { code: 'P', name: 'Punter', slots: 2 },
        { code: 'RS', name: 'Return Specialist', slots: 3 }
    ]
};

// All positions for dropdown (Ball State exact format with abbreviations)
const AllPositions = [
    { code: 'general', name: 'General settings', abbr: '' },
    { code: 'formation', name: 'Formation overrides', abbr: '' },
    { code: 'QB', name: 'Quarterback', abbr: 'QB' },
    { code: 'RB', name: 'Runningback', abbr: 'RB' },
    { code: 'WR', name: 'Wide Receiver', abbr: 'WR' },
    { code: 'TE', name: 'Tight End', abbr: 'TE' },
    { code: 'OL', name: 'Offensive Line', abbr: 'OL' },
    { code: 'DL', name: 'Defensive Line', abbr: 'DL' },
    { code: 'LB', name: 'Linebacker', abbr: 'LB' },
    { code: 'CB', name: 'Cornerback', abbr: 'CB' },
    { code: 'S', name: 'Safety', abbr: 'S' },
    { code: 'K', name: 'Kicker', abbr: 'K' },
    { code: 'P', name: 'Punter', abbr: 'P' },
    { code: 'RS', name: 'Return Specialist', abbr: 'RS' }
];

// Position mapping
const PositionMapping = {
    'QB': 'QB', 'RB': 'RB', 'FB': 'RB', 'WR': 'WR', 'TE': 'TE',
    'OT': 'OL', 'OG': 'OL', 'C': 'OL', 'OL': 'OL',
    'LT': 'OL', 'RT': 'OL', 'LG': 'OL', 'RG': 'OL',
    'DE': 'DL', 'DT': 'DL', 'NT': 'DL', 'DL': 'DL',
    'LB': 'LB', 'MLB': 'LB', 'OLB': 'LB', 'ILB': 'LB',
    'CB': 'CB', 'DB': 'CB',
    'S': 'S', 'FS': 'S', 'SS': 'S',
    'K': 'K', 'P': 'P', 'LS': 'P',
    'RS': 'RS', 'KR': 'RS', 'PR': 'RS',
    'ATH': 'WR'
};

const PositionToGroup = {
    'QB': 'offense', 'RB': 'offense', 'WR': 'offense', 'TE': 'offense', 'OL': 'offense',
    'DL': 'defense', 'LB': 'defense', 'CB': 'defense', 'S': 'defense',
    'K': 'specialTeams', 'P': 'specialTeams', 'RS': 'specialTeams'
};

// =============================================
// POSITION ARCHETYPES (extended from generators.js)
// =============================================

// Use global PositionArchetypes from generators.js but add RS position
// This avoids duplicate declaration error
function getPositionArchetypes(pos) {
    // RS position archetypes (not in generators.js)
    const RS_ARCHETYPES = ['Speedster', 'Elusive', 'Decisive', 'Power Runner', 'Balanced'];

    if (pos === 'RS') return RS_ARCHETYPES;

    // Use the global from generators.js if available
    if (window.PositionArchetypes && window.PositionArchetypes[pos]) {
        return window.PositionArchetypes[pos];
    }

    // Fallback archetypes
    return ['Balanced'];
}

// =============================================
// PERSONALITY TRAITS
// =============================================

const PersonalityTraits = [
    'Wants to be a star',
    'Wants to win',
    'Loyal',
    'Team player',
    'Competitive',
    'Hard worker',
    'Natural leader',
    'Coachable',
    'Confident',
    'Focused'
];

// =============================================
// ATTRIBUTE CATEGORIES (Ball State Style - 6 categories)
// =============================================

const AttributeCategories = {
    athleticism: {
        name: 'Athleticism',
        color: '#4299e1',
        attrs: ['speed', 'acceleration', 'agility', 'strength', 'jumping', 'stamina']
    },
    ballSkills: {
        name: 'Ball Skills',
        color: '#48bb78',
        attrs: ['catching', 'carrying', 'ballCarrierVision', 'ballSecurity', 'stiffArm', 'jukingMoves']
    },
    passing: {
        name: 'Passing',
        color: '#ed8936',
        attrs: ['throwPower', 'shortAccuracy', 'mediumAccuracy', 'deepAccuracy', 'throwOnRun', 'playAction']
    },
    defense: {
        name: 'Defense',
        color: '#e53e3e',
        attrs: ['tackling', 'hitPower', 'pursuit', 'playRecognition', 'manCoverage', 'zoneCoverage']
    },
    blocking: {
        name: 'Blocking',
        color: '#9f7aea',
        attrs: ['runBlocking', 'passBlocking', 'impactBlocking', 'leadBlocking', 'runBlockPower', 'passBlockPower']
    },
    kickingPunting: {
        name: 'Kicking & Punting',
        color: '#38b2ac',
        attrs: ['kickPower', 'kickAccuracy', 'puntPower', 'puntAccuracy', 'kickoffPower', 'fieldGoalAccuracy']
    }
};

// Key attributes by position - use window.PositionKeyAttributes from generators.js
// (Removed duplicate declaration to avoid "already declared" error)

// Attribute display names (full)
const AttributeDisplayNames = {
    'speed': 'Speed', 'acceleration': 'Acceleration', 'agility': 'Agility',
    'strength': 'Strength', 'jumping': 'Jumping', 'stamina': 'Stamina',
    'catching': 'Catching', 'carrying': 'Carrying', 'ballCarrierVision': 'Ball Carrier Vision',
    'ballSecurity': 'Ball Security', 'stiffArm': 'Stiff Arm', 'jukingMoves': 'Juking Moves',
    'throwPower': 'Throw Power', 'shortAccuracy': 'Short Accuracy', 'mediumAccuracy': 'Medium Accuracy',
    'deepAccuracy': 'Deep Accuracy', 'throwOnRun': 'Throw on Run', 'playAction': 'Play Action',
    'tackling': 'Tackling', 'hitPower': 'Hit Power', 'pursuit': 'Pursuit',
    'playRecognition': 'Play Recognition', 'manCoverage': 'Man Coverage', 'zoneCoverage': 'Zone Coverage',
    'runBlocking': 'Run Blocking', 'passBlocking': 'Pass Blocking', 'impactBlocking': 'Impact Blocking',
    'leadBlocking': 'Lead Blocking', 'runBlockPower': 'Run Block Power', 'passBlockPower': 'Pass Block Power',
    'kickPower': 'Kick Power', 'kickAccuracy': 'Kick Accuracy', 'puntPower': 'Punt Power',
    'puntAccuracy': 'Punt Accuracy', 'kickoffPower': 'Kickoff Power', 'fieldGoalAccuracy': 'FG Accuracy',
    'routeRunning': 'Route Running', 'release': 'Release', 'blockShedding': 'Block Shedding',
    'passRush': 'Pass Rush', 'awareness': 'Awareness', 'hangTime': 'Hang Time', 'directional': 'Directional'
};

// Short names for compact display
const AttributeShortNames = {
    'speed': 'SPD', 'acceleration': 'ACC', 'agility': 'AGI', 'strength': 'STR',
    'jumping': 'JMP', 'stamina': 'STA', 'catching': 'CTH', 'carrying': 'CAR',
    'ballCarrierVision': 'BCV', 'ballSecurity': 'BSC', 'stiffArm': 'SFA', 'jukingMoves': 'JKM',
    'throwPower': 'THP', 'shortAccuracy': 'SAC', 'mediumAccuracy': 'MAC', 'deepAccuracy': 'DAC',
    'throwOnRun': 'TOR', 'playAction': 'PAC', 'tackling': 'TAK', 'hitPower': 'POW',
    'pursuit': 'PUR', 'playRecognition': 'PRC', 'manCoverage': 'MCV', 'zoneCoverage': 'ZCV',
    'runBlocking': 'RBK', 'passBlocking': 'PBK', 'impactBlocking': 'IBK', 'leadBlocking': 'LBK',
    'runBlockPower': 'RBP', 'passBlockPower': 'PBP', 'kickPower': 'KPW', 'kickAccuracy': 'KAC',
    'puntPower': 'PPW', 'puntAccuracy': 'PAC', 'kickoffPower': 'KOP', 'fieldGoalAccuracy': 'FGA',
    'routeRunning': 'RTE', 'release': 'REL', 'blockShedding': 'BSH', 'passRush': 'PMV',
    'awareness': 'AWR', 'hangTime': 'HNG', 'directional': 'DIR'
};

// =============================================
// DEPTH CHART STATE
// =============================================

const DepthChartState = {
    currentSection: 'general',
    depthChart: null,
    autoSort: true,
    showClassAndSnaps: false,
    subSettings: {
        offense: { q3: 'never', q4: 'up33', last5: 'up24' },
        defense: { q3: 'never', q4: 'up36', last5: 'up27' }
    },
    rotationSize: {},
    lockedPositions: new Set(),
    selectedPlayer: null,
    unsavedChanges: false,
    playerMoves: []
};

// =============================================
// UTILITY FUNCTIONS
// =============================================

function normalizePlayer(player) {
    const header = player.header || {};
    const attrs = player.attributes || {};

    // Ensure personality traits exist
    let traits = player.personalityTraits || header.personalityTraits || [];
    if (traits.length === 0) {
        const numTraits = Math.floor(Math.random() * 2) + 2;
        const shuffled = [...PersonalityTraits].sort(() => Math.random() - 0.5);
        traits = shuffled.slice(0, numTraits);
    }

    // Ensure archetype exists
    const pos = PositionMapping[header.position || player.position] || 'WR';
    const archetypes = getPositionArchetypes(pos);
    const archetype = header.archetype || player.archetype || archetypes[Math.floor(Math.random() * archetypes.length)];

    // Generate durability if not present
    const durability = header.durability || player.durability || getRandomGrade();

    return {
        id: player.id,
        firstName: header.firstName || player.first_name || player.firstName || '',
        lastName: header.lastName || player.last_name || player.lastName || '',
        position: header.position || player.position || 'ATH',
        jerseyNumber: header.jerseyNumber || player.jersey_number || player.jerseyNumber || 0,
        class: header.class || player.class || 'Fr',
        overall: header.overall || player.overall || 50,
        potential: header.potential || player.potential || 'B',
        durability: durability,
        faceImage: header.faceImage || player.face_image || '',
        height: header.height || player.height || '',
        weight: header.weight || player.weight || '',
        archetype: archetype,
        hometown: header.hometown || player.hometown || '',
        injured: player.injured || false,
        injuryType: player.injuryType || null,
        personalityTraits: traits,
        attributes: attrs,
        _original: player
    };
}

function getRandomGrade() {
    const grades = ['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+'];
    const weights = [5, 10, 15, 20, 20, 15, 8, 4, 2, 1];
    const total = weights.reduce((a, b) => a + b, 0);
    let random = Math.random() * total;
    for (let i = 0; i < grades.length; i++) {
        random -= weights[i];
        if (random <= 0) return grades[i];
    }
    return 'B';
}

function getAttributeValue(player, attrName) {
    const attrs = player.attributes || player._original?.attributes || {};

    if (attrs.passing?.[attrName] !== undefined) return attrs.passing[attrName];
    if (attrs.athleticism?.[attrName] !== undefined) return attrs.athleticism[attrName];
    if (attrs.ballSkills?.[attrName] !== undefined) return attrs.ballSkills[attrName];
    if (attrs.blocking?.[attrName] !== undefined) return attrs.blocking[attrName];
    if (attrs.defense?.[attrName] !== undefined) return attrs.defense[attrName];
    if (attrs.kicking?.[attrName] !== undefined) return attrs.kicking[attrName];
    if (attrs.kickingPunting?.[attrName] !== undefined) return attrs.kickingPunting[attrName];
    if (attrs.intangibles?.[attrName] !== undefined) return attrs.intangibles[attrName];
    if (attrs[attrName] !== undefined) return attrs[attrName];

    const baseOverall = player.overall || 70;
    const variance = Math.floor(Math.random() * 20) - 10;
    return Math.max(40, Math.min(120, baseOverall + variance));
}

function getAttributeColorClass(value) {
    if (value >= 100) return 'attr-elite';
    if (value >= 85) return 'attr-high';
    if (value >= 70) return 'attr-good';
    if (value >= 55) return 'attr-average';
    return 'attr-low';
}

function getOverallColorClass(overall) {
    if (overall >= 90) return 'elite';
    if (overall >= 80) return 'high';
    if (overall >= 70) return 'good';
    if (overall >= 60) return 'average';
    return 'low';
}

function getPotentialGrade(potential) {
    if (typeof potential === 'string') return potential;
    if (potential >= 95) return 'A+';
    if (potential >= 90) return 'A';
    if (potential >= 85) return 'A-';
    if (potential >= 80) return 'B+';
    if (potential >= 70) return 'B';
    if (potential >= 60) return 'B-';
    if (potential >= 50) return 'C+';
    if (potential >= 40) return 'C';
    return 'C-';
}

function getClassAbbrev(playerClass) {
    const classMap = {
        'Freshman': 'Fr', 'Sophomore': 'So', 'Junior': 'Jr', 'Senior': 'Sr',
        'FR': 'Fr', 'SO': 'So', 'JR': 'Jr', 'SR': 'Sr'
    };
    return classMap[playerClass] || playerClass || 'Fr';
}

function getGradeColorClass(grade) {
    if (!grade) return 'grade-c';
    if (grade.startsWith('A')) return 'grade-a';
    if (grade.startsWith('B')) return 'grade-b';
    if (grade.startsWith('C')) return 'grade-c';
    return 'grade-d';
}

// =============================================
// DEPTH CHART GENERATION
// =============================================

function generateDepthChart(roster) {
    const depthChart = {
        offense: {},
        defense: {},
        specialTeams: {}
    };

    Object.entries(DepthChartPositions).forEach(([groupKey, positions]) => {
        positions.forEach(pos => {
            depthChart[groupKey][pos.code] = [];
        });
    });

    const normalizedRoster = roster.map(normalizePlayer);
    const sortedRoster = DepthChartState.autoSort
        ? normalizedRoster.sort((a, b) => b.overall - a.overall)
        : normalizedRoster;

    sortedRoster.forEach(player => {
        const pos = PositionMapping[player.position] || player.position;
        const groupKey = PositionToGroup[pos];
        if (groupKey && depthChart[groupKey][pos]) {
            depthChart[groupKey][pos].push(player);
        }
    });

    // Add return specialists from fastest players
    const speedPlayers = normalizedRoster
        .filter(p => ['WR', 'RB', 'CB'].includes(PositionMapping[p.position]))
        .sort((a, b) => getAttributeValue(b, 'speed') - getAttributeValue(a, 'speed'))
        .slice(0, 3);

    if (depthChart.specialTeams.RS.length === 0) {
        depthChart.specialTeams.RS = speedPlayers;
    }

    DepthChartState.depthChart = depthChart;
    return depthChart;
}

// =============================================
// MAIN RENDER FUNCTION
// =============================================

function renderDepthChart(containerId = 'roster-display-container') {
    let container = document.getElementById(containerId);
    if (!container && containerId === 'roster-depth-chart-view') {
        container = document.getElementById('roster-display-container');
    }
    if (!container) {
        console.warn('Depth chart container not found:', containerId);
        return;
    }

    const roster = window.RosterManager?.currentRoster || window.currentRoster || window.RosterManager?.players || [];

    if (roster.length === 0) {
        container.innerHTML = `
            <div class="dc-empty">
                <i class="fas fa-clipboard-list"></i>
                <p>No roster loaded. Start a new dynasty or load a saved game.</p>
            </div>
        `;
        return;
    }

    const depthChart = generateDepthChart(roster);
    const schoolName = window.GameState?.schoolName || 'Your Team';

    container.innerHTML = `
        <div class="dc-advanced-wrapper">
            <div class="dc-page-header">
                <div class="dc-title-row">
                    <h2 class="dc-title">Depth Chart</h2>
                    <span class="dc-version">v${DEPTH_CHART_VERSION}</span>
                    ${DepthChartState.unsavedChanges ? '<span class="dc-unsaved-badge">Unsaved Changes</span>' : ''}
                </div>
                <div class="dc-header-actions">
                    <button class="dc-save-btn" onclick="saveDepthChartChanges()" ${!DepthChartState.unsavedChanges ? 'disabled' : ''}>
                        <i class="fas fa-save"></i> Save Changes
                    </button>
                </div>
            </div>

            <div class="dc-section-nav">
                <button class="dc-nav-arrow" onclick="navigateSection(-1)">
                    <i class="fas fa-arrow-left"></i>
                    <span id="dc-prev-section">General settings</span>
                </button>
                <div class="dc-section-dropdown">
                    <label>Section</label>
                    <select id="dc-section-select" onchange="changeSection(this.value)">
                        ${AllPositions.map(p => `
                            <option value="${p.code}" ${p.code === DepthChartState.currentSection ? 'selected' : ''}>
                                ${p.name}
                            </option>
                        `).join('')}
                    </select>
                </div>
                <button class="dc-nav-arrow" onclick="navigateSection(1)">
                    <span id="dc-next-section">Quarterback</span>
                    <i class="fas fa-arrow-right"></i>
                </button>
            </div>

            <div class="dc-main-content">
                ${DepthChartState.currentSection === 'general'
                    ? renderGeneralSettings(depthChart, schoolName)
                    : DepthChartState.currentSection === 'formation'
                        ? renderFormationOverrides(depthChart, schoolName)
                        : renderPositionDetail(depthChart, DepthChartState.currentSection, schoolName)
                }
            </div>
        </div>
    `;

    updateNavLabels();
    initDragAndDrop();
}

// =============================================
// GENERAL SETTINGS VIEW
// =============================================

function renderGeneralSettings(depthChart, schoolName) {
    return `
        <div class="dc-general-view">
            <div class="dc-general-header">
                <h3>${schoolName} Depth Chart</h3>
                <p>This is an overview of all positions, with general settings. Use the selector above to rearrange players in each position.</p>
            </div>

            <div class="dc-general-content">
                <div class="dc-positions-grid">
                    ${renderBallStatePositionGrid(depthChart)}
                </div>

                <div class="dc-settings-panel">
                    <label class="dc-checkbox-option">
                        <input type="checkbox" ${DepthChartState.showClassAndSnaps ? 'checked' : ''}
                               onchange="toggleShowClassSnaps(this.checked)">
                        <span>Show player class and snap percent</span>
                    </label>

                    <button class="dc-sort-btn" onclick="sortAllUnlocked()">
                        <i class="fas fa-sort-amount-down"></i>
                        Sort all unlocked positions by overall
                    </button>

                    <div class="dc-setting-section">
                        <div class="dc-setting-header">
                            <span>Autosorting</span>
                            <i class="fas fa-pencil-alt"></i>
                        </div>
                        <label class="dc-toggle-option">
                            <span>Autosort unlocked positions</span>
                            <input type="checkbox" ${DepthChartState.autoSort ? 'checked' : ''}
                                   onchange="toggleAutoSort(this.checked)">
                            <span class="dc-toggle-switch"></span>
                        </label>
                        <p class="dc-setting-desc">If enabled, all unlocked positions will be automatically sorted by overall.</p>
                    </div>

                    <div class="dc-setting-section">
                        <div class="dc-setting-header">
                            <span>Sub in backups on offense</span>
                            <i class="fas fa-football-ball"></i>
                        </div>
                        ${renderSubSettings('offense')}
                    </div>

                    <div class="dc-setting-section">
                        <div class="dc-setting-header">
                            <span>Sub in backups on defense</span>
                            <i class="fas fa-shield-alt"></i>
                        </div>
                        ${renderSubSettings('defense')}
                    </div>
                </div>
            </div>

            <div class="dc-injury-section">
                <h4><i class="fas fa-medkit"></i> Injury report</h4>
                <div class="dc-injury-content">
                    ${renderInjuryReport(depthChart)}
                </div>
            </div>
        </div>
    `;
}

function renderBallStatePositionGrid(depthChart) {
    // Updated Ball State layout with ALL positions visible:
    // Row 1: Offense - QB, RB, WR, TE, OL
    // Row 2: Defense - DL, LB, CB, S
    // Row 3: Special Teams - K, P, RS
    let html = '';

    // Offense Row
    html += '<div class="dc-section-row-header"><span><i class="fas fa-football-ball"></i> Offense</span></div>';
    html += '<div class="dc-positions-row">';
    ['QB', 'RB', 'WR', 'TE', 'OL'].forEach(pos => {
        html += renderGeneralPositionColumn(pos, depthChart);
    });
    html += '</div>';

    // Defense Row
    html += '<div class="dc-section-row-header"><span><i class="fas fa-shield-alt"></i> Defense</span></div>';
    html += '<div class="dc-positions-row">';
    ['DL', 'LB', 'CB', 'S'].forEach(pos => {
        html += renderGeneralPositionColumn(pos, depthChart);
    });
    html += '</div>';

    // Special Teams Row
    html += '<div class="dc-section-row-header"><span><i class="fas fa-star"></i> Special Teams</span></div>';
    html += '<div class="dc-positions-row">';
    ['K', 'P', 'RS'].forEach(pos => {
        html += renderGeneralPositionColumn(pos, depthChart);
    });
    html += '</div>';

    return html;
}

function renderGeneralPositionColumn(posCode, depthChart) {
    const groupKey = PositionToGroup[posCode];
    const players = groupKey ? (depthChart[groupKey]?.[posCode] || []) : [];
    const isLocked = DepthChartState.lockedPositions.has(posCode);

    // Ball State Style: General view shows NO photos, just names and OVR
    // No rank numbers - just player name and colored OVR
    // Show up to 10 players per position, or all if fewer
    const maxPlayersToShow = 10;
    const positionConfig = DepthChartPositions.offense.find(p => p.code === posCode)
        || DepthChartPositions.defense.find(p => p.code === posCode)
        || DepthChartPositions.specialTeams.find(p => p.code === posCode)
        || { name: posCode, slots: 3 };

    return `
        <div class="dc-gen-column" data-position="${posCode}" onclick="changeSection('${posCode}')">
            <div class="dc-gen-column-header">
                <span class="dc-gen-pos-name">${posCode}</span>
                <span class="dc-gen-pos-count">${players.length}</span>
                <button class="dc-lock-btn ${isLocked ? 'locked' : ''}"
                        onclick="event.stopPropagation(); togglePositionLock('${posCode}')"
                        title="${isLocked ? 'Unlock' : 'Lock'}">
                    <i class="fas fa-${isLocked ? 'lock' : 'lock-open'}"></i>
                </button>
            </div>
            <div class="dc-gen-players">
                ${players.slice(0, maxPlayersToShow).map((player, index) => `
                    <div class="dc-gen-player ${index === 0 ? 'starter' : ''}"
                         onmouseenter="showQuickPreview(event, '${player.id}')"
                         onmouseleave="hideQuickPreview()"
                         onclick="event.stopPropagation(); openFullPlayerCard('${player.id}')">
                        <span class="dc-gen-player-rank">${index + 1}</span>
                        <span class="dc-gen-player-name">${player.firstName.charAt(0)}. ${player.lastName}</span>
                        <span class="dc-gen-player-ovr ${getOverallColorClassBallState(player.overall)}">${player.overall}</span>
                    </div>
                `).join('')}
                ${players.length > maxPlayersToShow ? `<div class="dc-gen-more">+${players.length - maxPlayersToShow} more</div>` : ''}
                ${players.length === 0 ? `<div class="dc-gen-empty">No players</div>` : ''}
            </div>
        </div>
    `;
}

// Ball State style OVR colors (matches reference image exactly)
function getOverallColorClassBallState(overall) {
    if (overall >= 100) return 'ovr-elite';      // Gold/Yellow - 100+
    if (overall >= 95) return 'ovr-superstar';   // Purple - 95-99
    if (overall >= 90) return 'ovr-star';        // Green - 90-94
    if (overall >= 85) return 'ovr-good';        // Blue - 85-89
    if (overall >= 80) return 'ovr-solid';       // Light blue - 80-84
    return 'ovr-average';                         // Gray/white - below 80
}

function renderSubSettings(unit) {
    const settings = DepthChartState.subSettings[unit];
    const options = [
        { value: 'never', label: 'Never' },
        { value: 'up14', label: 'up 14' },
        { value: 'up21', label: 'up 21' },
        { value: 'up24', label: 'up 24' },
        { value: 'up27', label: 'up 27' },
        { value: 'up33', label: 'up 33' },
        { value: 'up36', label: 'up 36' }
    ];

    return `
        <div class="dc-sub-settings">
            <div class="dc-sub-row">
                <span>In the 3rd quarter when...</span>
                <select onchange="updateSubSetting('${unit}', 'q3', this.value)">
                    ${options.map(o => `<option value="${o.value}" ${settings.q3 === o.value ? 'selected' : ''}>${o.label}</option>`).join('')}
                </select>
            </div>
            <div class="dc-sub-row">
                <span>In the 4th quarter when...</span>
                <select onchange="updateSubSetting('${unit}', 'q4', this.value)">
                    ${options.map(o => `<option value="${o.value}" ${settings.q4 === o.value ? 'selected' : ''}>${o.label}</option>`).join('')}
                </select>
            </div>
            <div class="dc-sub-row">
                <span>In the last 5 min when...</span>
                <select onchange="updateSubSetting('${unit}', 'last5', this.value)">
                    ${options.map(o => `<option value="${o.value}" ${settings.last5 === o.value ? 'selected' : ''}>${o.label}</option>`).join('')}
                </select>
            </div>
        </div>
    `;
}

// =============================================
// POSITION DETAIL VIEW (Ball State Exact Layout)
// =============================================

function renderPositionDetail(depthChart, posCode, schoolName) {
    const groupKey = PositionToGroup[posCode];
    const players = groupKey ? (depthChart[groupKey]?.[posCode] || []) : [];
    const posName = AllPositions.find(p => p.code === posCode)?.name || posCode;
    const isLocked = DepthChartState.lockedPositions.has(posCode);

    const rotationSize = DepthChartState.rotationSize[posCode] || 1;

    // Split players into Active and Redshirting (Freshmen)
    const activePlayers = players.filter(p => getClassAbbrev(p.class) !== 'Fr').slice(0, Math.max(rotationSize + 2, 4));
    const redshirtPlayers = players.filter(p => getClassAbbrev(p.class) === 'Fr');

    return `
        <div class="dc-position-view">
            <!-- Ball State Style Header -->
            <div class="dc-position-header">
                <h2>${schoolName} ${posName}s</h2>
                <p>Drag and drop active players to rearrange them, and set their sub strategy and positional preference.</p>
            </div>

            <div class="dc-position-content">
                <!-- Left: Players List -->
                <div class="dc-players-section">
                    <!-- Active Players Section -->
                    <div class="dc-active-section">
                        <div class="dc-section-title-row">
                            <div class="dc-section-title-left">
                                <h4>Active players</h4>
                                <p>These players may be inserted in games, depending on your substitution strategy.</p>
                            </div>
                            <div class="dc-lock-status">
                                <span>${isLocked ? 'Locked' : 'Unlocked'}</span>
                                <button class="dc-lock-btn ${isLocked ? 'locked' : ''}"
                                        onclick="togglePositionLock('${posCode}')">
                                    <i class="fas fa-${isLocked ? 'lock' : 'lock-open'}"></i>
                                </button>
                            </div>
                        </div>

                        <div class="dc-players-table" id="dc-active-list" data-position="${posCode}">
                            <div class="dc-table-header">
                                <span class="dc-col-rank"></span>
                                <span class="dc-col-player">Player</span>
                                <span class="dc-col-attrs">Attributes</span>
                                <span class="dc-col-sub">Sub <i class="fas fa-info-circle"></i></span>
                                <span class="dc-col-pref">Pref <i class="fas fa-info-circle"></i></span>
                                <span class="dc-col-snaps">Snaps <i class="fas fa-info-circle"></i></span>
                                <span class="dc-col-actions"></span>
                            </div>
                            ${activePlayers.map((player, i) => renderDetailedPlayerRow(player, i + 1, posCode)).join('')}
                        </div>
                    </div>

                    <!-- Redshirting Players Section (Ball State Style) -->
                    ${redshirtPlayers.length > 0 ? `
                        <div class="dc-redshirt-section">
                            <div class="dc-section-title-row">
                                <div class="dc-section-title-left">
                                    <h4>Redshirting players</h4>
                                    <p>These players will preserve their redshirt unless injuries force them into action.</p>
                                </div>
                                <button class="dc-redshirt-toggle-btn">
                                    <i class="fas fa-user-graduate"></i>
                                </button>
                            </div>
                            <div class="dc-players-table redshirt" id="dc-redshirt-list" data-position="${posCode}">
                                ${redshirtPlayers.map((player, i) => renderDetailedPlayerRow(player, 'RS', posCode, true)).join('')}
                            </div>
                        </div>
                    ` : ''}

                    <div class="dc-position-note">
                        <i class="fas fa-info-circle"></i>
                        Changing the depth chart will take effect immediately, even when in-game.
                    </div>

                    <button class="dc-strategy-btn" onclick="setSubStrategyForAll('${posCode}')">
                        <i class="fas fa-clipboard-list"></i>
                        Set sub strategy for all players
                    </button>
                </div>

                <!-- Right: Sidebar (Ball State Layout) -->
                <div class="dc-position-sidebar">
                    <button class="dc-sort-active-btn" onclick="sortPositionByOverall('${posCode}')">
                        <i class="fas fa-sort-amount-down"></i>
                        Sort active players by overall
                    </button>

                    <div class="dc-sidebar-section">
                        <h5>Rotation size</h5>
                        <div class="dc-rotation-control">
                            <select onchange="setRotationSize('${posCode}', this.value)">
                                ${[1, 2, 3, 4, 5].map(n => `
                                    <option value="${n}" ${rotationSize === n ? 'selected' : ''}>${n} player${n > 1 ? 's' : ''}</option>
                                `).join('')}
                            </select>
                            <div class="dc-rotation-arrows">
                                <button onclick="adjustRotation('${posCode}', -1)"><i class="fas fa-arrow-left"></i></button>
                                <button onclick="adjustRotation('${posCode}', 1)"><i class="fas fa-arrow-right"></i></button>
                            </div>
                        </div>
                        <p class="dc-sidebar-desc">Set max players in core rotation during games. They may not all be subbed in.</p>
                    </div>

                    <div class="dc-sidebar-section">
                        <h5>Injury</h5>
                        <label class="dc-toggle-option">
                            <span>Bench players with major injury</span>
                            <input type="checkbox" checked>
                            <span class="dc-toggle-switch"></span>
                        </label>
                        <p class="dc-sidebar-desc">If enabled, players with major injuries will avoid being subbed in during games.</p>
                    </div>

                    <div class="dc-sidebar-section">
                        <h5>Mass redshirt</h5>
                        <div class="dc-mass-redshirt-btns">
                            <button class="dc-redshirt-btn freshmen" onclick="massRedshirt('${posCode}', 'freshmen')">
                                <i class="fas fa-user-graduate"></i> All freshmen
                            </button>
                            <button class="dc-redshirt-btn all" onclick="massRedshirt('${posCode}', 'all')">
                                <i class="fas fa-users"></i> All players
                            </button>
                        </div>
                        <p class="dc-sidebar-desc">These can be used to redshirt several players at once.</p>
                    </div>

                    <div class="dc-sidebar-section">
                        <h5>Offensive scheme</h5>
                        <div class="dc-scheme-display">
                            <span>Balanced / Pass First</span>
                            <i class="fas fa-external-link-alt"></i>
                        </div>
                    </div>

                    <a href="#" class="dc-learn-more">
                        <i class="fas fa-info-circle"></i>
                        Learn more about stamina
                    </a>
                </div>
            </div>
        </div>
    `;
}

function renderDetailedPlayerRow(player, rank, posCode, isBench = false) {
    const keyAttrs = window.PositionKeyAttributes[posCode] || ['speed', 'strength', 'agility', 'awareness'];
    const displayAttrs = keyAttrs.slice(0, 6);

    return `
        <div class="dc-player-row ${rank === 1 ? 'starter' : ''} ${isBench ? 'bench' : ''}"
             data-player-id="${player.id}"
             draggable="true"
             ondragstart="handleDragStart(event)"
             ondragover="handleDragOver(event)"
             ondrop="handleDrop(event)"
             ondragend="handleDragEnd(event)">
            <span class="dc-col-rank">${rank}</span>
            <div class="dc-col-player" onclick="openFullPlayerCard('${player.id}')">
                <div class="dc-detail-player-photo">
                    ${player.faceImage
                        ? `<img src="${player.faceImage}" alt="${player.firstName}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">`
                        : ''
                    }
                    <span class="dc-detail-player-jersey" ${player.faceImage ? 'style="display:none"' : ''}>#${player.jerseyNumber}</span>
                </div>
                <div class="dc-player-info-text">
                    <div class="dc-player-main-info">
                        <span class="dc-player-pos-badge">${player.position}</span>
                        <span class="dc-player-full-name">${player.firstName} ${player.lastName}</span>
                        ${player.potential === 'A+' || player.potential === 'A' ?
                            `<span class="dc-player-flag high-pot" title="High Potential"><i class="fas fa-bookmark"></i></span>` : ''}
                    </div>
                    <div class="dc-player-sub-info">
                        <span class="dc-player-class">${getClassAbbrev(player.class)}</span>
                        <span class="dc-player-archetype">${player.archetype || 'Balanced'}</span>
                    </div>
                </div>
            </div>
            <div class="dc-col-attrs">
                <div class="dc-player-ratings">
                    <div class="dc-ovr-badge ${getOverallColorClass(player.overall)}">
                        <span class="dc-ovr-val">${player.overall}</span>
                        <span class="dc-ovr-label">OVR</span>
                    </div>
                    <div class="dc-pot-badge">
                        <span class="dc-pot-val ${getPotentialGrade(player.potential) === 'A+' ? 'elite' : ''}">${getPotentialGrade(player.potential)}</span>
                        <span class="dc-pot-label">POT</span>
                    </div>
                </div>
                <div class="dc-attr-grid">
                    ${displayAttrs.slice(0, 3).map(attr => {
                        const val = getAttributeValue(player, attr);
                        return `
                            <div class="dc-attr-item">
                                <span class="dc-attr-name">${AttributeShortNames[attr] || attr}</span>
                                <span class="dc-attr-value ${getAttributeColorClass(val)}">${val}</span>
                            </div>
                        `;
                    }).join('')}
                </div>
                <div class="dc-attr-grid">
                    ${displayAttrs.slice(3, 6).map(attr => {
                        const val = getAttributeValue(player, attr);
                        return `
                            <div class="dc-attr-item">
                                <span class="dc-attr-name">${AttributeShortNames[attr] || attr}</span>
                                <span class="dc-attr-value ${getAttributeColorClass(val)}">${val}</span>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
            <div class="dc-col-sub">
                <span class="dc-sub-type">Standard</span>
            </div>
            <div class="dc-col-pref">
                <span>Auto</span>
            </div>
            <div class="dc-col-snaps">
                <span class="dc-snap-pct">0%</span>
            </div>
            <div class="dc-col-actions">
                <button class="dc-row-menu" onclick="showPlayerMenu('${player.id}')">
                    <i class="fas fa-ellipsis-h"></i>
                </button>
            </div>
        </div>
    `;
}

// =============================================
// INJURY REPORT
// =============================================

function renderInjuryReport(depthChart) {
    const allPlayers = [];
    Object.values(depthChart).forEach(group => {
        Object.values(group).forEach(players => {
            allPlayers.push(...players.filter(p => p.injured));
        });
    });

    if (allPlayers.length === 0) {
        return '<p class="dc-no-injuries">No injuries found.</p>';
    }

    return allPlayers.map(p => `
        <div class="dc-injury-item">
            <span class="dc-injury-pos">${p.position}</span>
            <span class="dc-injury-name">${p.firstName} ${p.lastName}</span>
            <span class="dc-injury-type">${p.injuryType || 'Day-to-day'}</span>
        </div>
    `).join('');
}

// =============================================
// QUICK PREVIEW (Hover)
// =============================================

let quickPreviewTimeout = null;

function showQuickPreview(event, playerId) {
    clearTimeout(quickPreviewTimeout);

    quickPreviewTimeout = setTimeout(() => {
        const roster = window.RosterManager?.currentRoster || window.RosterManager?.players || [];
        const player = roster.find(p => p.id === playerId);
        if (!player) return;

        const normalized = normalizePlayer(player);
        hideQuickPreview();

        const preview = document.createElement('div');
        preview.id = 'dc-quick-preview';
        preview.className = 'dc-quick-preview';

        const posCode = PositionMapping[normalized.position] || normalized.position;
        const keyAttrs = window.PositionKeyAttributes[posCode] || [];

        preview.innerHTML = `
            <div class="dc-preview-header">
                <div class="dc-preview-photo">
                    ${normalized.faceImage
                        ? `<img src="${normalized.faceImage}" alt="${normalized.firstName}">`
                        : `<span>#${normalized.jerseyNumber}</span>`
                    }
                </div>
                <div class="dc-preview-info">
                    <span class="dc-preview-pos">${normalized.position}</span>
                    <span class="dc-preview-name">${normalized.firstName} ${normalized.lastName}</span>
                    <span class="dc-preview-details">${getClassAbbrev(normalized.class)} • ${normalized.archetype}</span>
                </div>
            </div>
            <div class="dc-preview-ratings">
                <div class="dc-preview-ovr ${getOverallColorClass(normalized.overall)}">
                    <span>${normalized.overall}</span> OVR
                </div>
                <div class="dc-preview-pot">
                    <span>${getPotentialGrade(normalized.potential)}</span> POT
                </div>
                <div class="dc-preview-dur ${getGradeColorClass(normalized.durability)}">
                    <span>${normalized.durability}</span> DUR
                </div>
            </div>
            <div class="dc-preview-attrs">
                ${keyAttrs.slice(0, 4).map(attr => {
                    const val = getAttributeValue(normalized, attr);
                    return `
                        <div class="dc-preview-attr">
                            <span class="dc-preview-attr-name">${AttributeShortNames[attr]}</span>
                            <span class="dc-preview-attr-val ${getAttributeColorClass(val)}">${val}</span>
                        </div>
                    `;
                }).join('')}
            </div>
            <div class="dc-preview-footer">Click for full player card</div>
        `;

        document.body.appendChild(preview);

        const rect = event.target.getBoundingClientRect();
        preview.style.left = `${rect.right + 10}px`;
        preview.style.top = `${rect.top}px`;

        const previewRect = preview.getBoundingClientRect();
        if (previewRect.right > window.innerWidth) {
            preview.style.left = `${rect.left - previewRect.width - 10}px`;
        }
        if (previewRect.bottom > window.innerHeight) {
            preview.style.top = `${window.innerHeight - previewRect.height - 10}px`;
        }

        preview.classList.add('active');
    }, 300);
}

function hideQuickPreview() {
    clearTimeout(quickPreviewTimeout);
    const preview = document.getElementById('dc-quick-preview');
    if (preview) preview.remove();
}

// =============================================
// FULL PLAYER CARD MODAL
// =============================================

function openFullPlayerCard(playerId) {
    hideQuickPreview();

    const roster = window.RosterManager?.currentRoster || window.RosterManager?.players || [];
    const player = roster.find(p => p.id === playerId);

    if (!player) {
        console.warn('Player not found:', playerId);
        return;
    }

    const normalized = normalizePlayer(player);
    DepthChartState.selectedPlayer = normalized;

    let modal = document.getElementById('dc-player-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'dc-player-modal';
        modal.className = 'dc-player-modal';
        document.body.appendChild(modal);
    }

    modal.innerHTML = `
        <div class="dc-modal-overlay" onclick="closeFullPlayerCard()"></div>
        <div class="dc-modal-content">
            <button class="dc-modal-close" onclick="closeFullPlayerCard()">
                <i class="fas fa-times"></i>
            </button>

            <div class="dc-modal-header">
                <div class="dc-modal-breadcrumb">
                    <span>League</span> • <span>${window.GameState?.schoolName || 'Your Team'}</span> • <span>${normalized.firstName} ${normalized.lastName}</span>
                </div>
                <button class="dc-edit-player-btn" onclick="editPlayerName('${playerId}')">
                    <i class="fas fa-pencil-alt"></i> Edit player
                </button>
            </div>

            <div class="dc-modal-player-card">
                <div class="dc-modal-photo-section">
                    ${normalized.faceImage
                        ? `<img src="${normalized.faceImage}" alt="${normalized.firstName}" class="dc-modal-photo">`
                        : `<div class="dc-modal-photo-placeholder"><span>#${normalized.jerseyNumber}</span></div>`
                    }
                    <span class="dc-modal-jersey-badge">${normalized.jerseyNumber}</span>
                </div>

                <div class="dc-modal-info-section">
                    <div class="dc-modal-pos-line">
                        <span class="dc-modal-pos">${normalized.position}</span>
                        <span class="dc-modal-name">${normalized.firstName} ${normalized.lastName}</span>
                        <span class="dc-modal-class">${getClassAbbrev(normalized.class)}</span>
                    </div>
                    <div class="dc-modal-physical">
                        ${normalized.height || '6\'0"'}, ${normalized.weight || 180} lbs
                        <span class="dc-modal-archetype">${normalized.archetype || 'Balanced'}</span>
                    </div>
                    <div class="dc-modal-ratings-row">
                        <div class="dc-modal-ovr ${getOverallColorClass(normalized.overall)}">
                            <span class="dc-modal-ovr-val">${normalized.overall}</span>
                            <span class="dc-modal-ovr-label">OVR</span>
                        </div>
                        <div class="dc-modal-pot ${getPotentialGrade(normalized.potential) === 'A+' ? 'elite' : ''}">
                            <span class="dc-modal-pot-val">${getPotentialGrade(normalized.potential)}</span>
                            <span class="dc-modal-pot-label">POT</span>
                        </div>
                        <div class="dc-modal-dur ${getGradeColorClass(normalized.durability)}">
                            <span class="dc-modal-dur-val">${normalized.durability}</span>
                            <span class="dc-modal-dur-label">DUR</span>
                        </div>
                    </div>
                    <div class="dc-modal-hometown">
                        <i class="fas fa-map-marker-alt"></i> Hometown: ${normalized.hometown || 'Unknown'}
                    </div>
                    <div class="dc-modal-traits">
                        ${normalized.personalityTraits.map(trait => `
                            <span class="dc-trait-badge">★ ${trait}</span>
                        `).join('')}
                    </div>
                </div>

                <div class="dc-modal-stars-section">
                    <div class="dc-modal-year-badge">2024-25 HS</div>
                    <div class="dc-modal-stars">
                        ${renderStarsLarge(Math.ceil(normalized.overall / 20))}
                    </div>
                </div>
            </div>

            <div class="dc-modal-tabs">
                <button class="dc-modal-tab active" onclick="switchPlayerTab('stats')">
                    <i class="fas fa-chart-bar"></i> Stats
                </button>
                <button class="dc-modal-tab" onclick="switchPlayerTab('gamelog')">
                    <i class="fas fa-clipboard-list"></i> Game Log
                </button>
                <button class="dc-modal-tab" onclick="switchPlayerTab('attributes')">
                    <i class="fas fa-sliders-h"></i> Attributes
                </button>
            </div>

            <div class="dc-modal-tab-content" id="dc-tab-content">
                ${renderPlayerStatsTab(normalized)}
            </div>
        </div>
    `;

    modal.classList.add('active');
}

function closeFullPlayerCard() {
    const modal = document.getElementById('dc-player-modal');
    if (modal) modal.classList.remove('active');
    DepthChartState.selectedPlayer = null;
}

function switchPlayerTab(tab) {
    const tabs = document.querySelectorAll('.dc-modal-tab');
    tabs.forEach(t => t.classList.remove('active'));
    event.target.closest('.dc-modal-tab').classList.add('active');

    const content = document.getElementById('dc-tab-content');
    const player = DepthChartState.selectedPlayer;

    if (tab === 'stats') {
        content.innerHTML = renderPlayerStatsTab(player);
    } else if (tab === 'gamelog') {
        content.innerHTML = renderPlayerGameLogTab(player);
    } else if (tab === 'attributes') {
        content.innerHTML = renderPlayerAttributesTab(player);
    }
}

function renderPlayerStatsTab(player) {
    return `
        <div class="dc-stats-tab">
            <div class="dc-history-section">
                <h4>Player Team History</h4>
                <table class="dc-history-table">
                    <thead>
                        <tr><th>Year</th><th>Pos</th><th>Class</th><th>Team</th><th>Games</th><th>Awards</th></tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>2024</td>
                            <td>${player.position}</td>
                            <td>${getClassAbbrev(player.class)}</td>
                            <td>${window.GameState?.schoolName || 'Your Team'}</td>
                            <td>0</td>
                            <td>-</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div class="dc-stats-row">
                <div class="dc-injury-history">
                    <h4>Injury History</h4>
                    <p class="dc-no-data">No injuries found.</p>
                </div>
                <div class="dc-awards-section">
                    <h4>Awards</h4>
                    <p class="dc-no-data">No awards yet.</p>
                </div>
            </div>
        </div>
    `;
}

function renderPlayerGameLogTab(player) {
    return `
        <div class="dc-gamelog-tab">
            <h4>Game Log - 2024 Season</h4>
            <p class="dc-no-data">No games played yet.</p>
        </div>
    `;
}

function renderPlayerAttributesTab(player) {
    const posCode = PositionMapping[player.position] || player.position;

    return `
        <div class="dc-attributes-tab">
            <!-- Ball State Style Summary Bar -->
            <div class="dc-attr-summary-bar">
                <div class="dc-attr-summary-item">
                    <span class="dc-summary-label">OVERALL (${posCode}):</span>
                    <span class="dc-summary-value ${getOverallColorClass(player.overall)}">${player.overall}</span>
                </div>
                <div class="dc-attr-summary-item">
                    <span class="dc-summary-label">POTENTIAL:</span>
                    <span class="dc-summary-value ${getGradeColorClass(getPotentialGrade(player.potential))}">${getPotentialGrade(player.potential)}</span>
                </div>
                <div class="dc-attr-summary-item">
                    <span class="dc-summary-label">DURABILITY:</span>
                    <span class="dc-summary-value ${getGradeColorClass(player.durability)}">${player.durability}</span>
                </div>
            </div>

            <!-- Attribute Categories + Radar Chart -->
            <div class="dc-attr-main-row">
                <div class="dc-attr-categories-grid">
                    ${renderAttributeCategoryBoxes(player, posCode)}
                </div>
                <div class="dc-radar-section">
                    <h4>Attributes</h4>
                    <div class="dc-radar-container">${renderRadarChart(player)}</div>
                </div>
            </div>

            <!-- Bottom Row: Attributes Over Time & Overall by Position -->
            <div class="dc-attr-bottom-row">
                <div class="dc-attr-over-time">
                    <h4>Attributes over time</h4>
                    ${renderAttributesOverTime(player)}
                </div>
                <div class="dc-overall-by-pos">
                    <h4>Overall by position</h4>
                    ${renderOverallByPosition(player)}
                </div>
            </div>
        </div>
    `;
}

// Position-specific attribute categories (Ball State exact layout)
const PositionAttributeCategories = {
    'K': {
        athleticism: { name: 'Athleticism', attrs: ['height', 'weight', 'speed', 'evasion', 'strength'] },
        ballSkills: { name: 'Ball Skills', attrs: ['ballCarrierVision', 'ballSecurity', 'catching', 'routeRunning'] },
        passing: { name: 'Passing', attrs: ['armStrength', 'accuracy', 'quarterbackIQ'] },
        defense: { name: 'Defense', attrs: ['tackling', 'blockShedding', 'pursuit'] },
        blocking: { name: 'Blocking', attrs: ['runBlocking', 'passBlocking'] },
        kickingPunting: { name: 'Kicking & Punting', attrs: ['kickPower', 'kickAccuracy', 'puntPower'] }
    },
    'P': {
        athleticism: { name: 'Athleticism', attrs: ['height', 'weight', 'speed', 'evasion', 'strength'] },
        ballSkills: { name: 'Ball Skills', attrs: ['ballCarrierVision', 'ballSecurity', 'catching', 'routeRunning'] },
        passing: { name: 'Passing', attrs: ['armStrength', 'accuracy', 'quarterbackIQ'] },
        defense: { name: 'Defense', attrs: ['tackling', 'blockShedding', 'pursuit'] },
        blocking: { name: 'Blocking', attrs: ['runBlocking', 'passBlocking'] },
        kickingPunting: { name: 'Kicking & Punting', attrs: ['kickPower', 'kickAccuracy', 'puntPower', 'puntAccuracy'] }
    },
    'RS': {
        athleticism: { name: 'Athleticism', attrs: ['height', 'weight', 'speed', 'evasion', 'strength'] },
        ballSkills: { name: 'Ball Skills', attrs: ['ballCarrierVision', 'ballSecurity', 'catching', 'routeRunning'] },
        passing: { name: 'Passing', attrs: ['armStrength', 'accuracy', 'quarterbackIQ'] },
        defense: { name: 'Defense', attrs: ['tackling', 'blockShedding', 'pursuit', 'manCoverage', 'zoneCoverage', 'defensiveIQ'] },
        blocking: { name: 'Blocking', attrs: ['runBlocking', 'passBlocking'] },
        kickingPunting: { name: 'Kicking & Punting', attrs: ['kickPower', 'kickAccuracy', 'puntPower', 'puntAccuracy'] }
    },
    'RB': {
        athleticism: { name: 'Athleticism', attrs: ['height', 'weight', 'speed', 'evasion', 'strength'] },
        ballSkills: { name: 'Ball Skills', attrs: ['ballCarrierVision', 'ballSecurity', 'catching', 'routeRunning'] },
        passing: { name: 'Passing', attrs: ['armStrength', 'accuracy', 'quarterbackIQ'] },
        defense: { name: 'Defense', attrs: ['tackling', 'blockShedding', 'pursuit', 'manCoverage', 'zoneCoverage', 'defensiveIQ'] },
        blocking: { name: 'Blocking', attrs: ['runBlocking', 'passBlocking'] },
        kickingPunting: { name: 'Kicking & Punting', attrs: ['kickPower', 'kickAccuracy', 'puntPower', 'puntAccuracy'] }
    }
};

// Extended attribute display names
const ExtendedAttributeNames = {
    ...AttributeDisplayNames,
    'height': 'Height',
    'weight': 'Weight',
    'evasion': 'Evasion',
    'armStrength': 'Arm Strength',
    'quarterbackIQ': 'Quarterback IQ',
    'defensiveIQ': 'Defensive IQ'
};

function renderAttributeCategoryBoxes(player, posCode) {
    // Use position-specific categories if available, otherwise default
    const posCategories = PositionAttributeCategories[posCode];

    if (posCategories) {
        return Object.entries(posCategories).map(([key, cat]) =>
            renderAttributeCategoryBoxCustom(cat, player)
        ).join('');
    }

    // Default categories
    return Object.entries(AttributeCategories).map(([key, cat]) =>
        renderAttributeCategoryBox(cat, player)
    ).join('');
}

function renderAttributeCategoryBoxCustom(category, player) {
    const attrs = category.attrs || [];

    return `
        <div class="dc-attr-cat-box">
            <div class="dc-attr-cat-header">
                <span class="dc-attr-cat-name">${category.name}</span>
            </div>
            <div class="dc-attr-cat-list">
                ${attrs.map(attr => {
                    // Handle height/weight as strings
                    if (attr === 'height') {
                        return `
                            <div class="dc-attr-cat-row">
                                <span class="dc-attr-cat-attr-name">Height</span>
                                <span class="dc-attr-cat-attr-val">${player.height || "6' 0\""}</span>
                            </div>
                        `;
                    }
                    if (attr === 'weight') {
                        return `
                            <div class="dc-attr-cat-row">
                                <span class="dc-attr-cat-attr-name">Weight</span>
                                <span class="dc-attr-cat-attr-val">${player.weight || 180} lbs</span>
                            </div>
                        `;
                    }

                    const val = getAttributeValue(player, attr);
                    return `
                        <div class="dc-attr-cat-row">
                            <span class="dc-attr-cat-attr-name">${ExtendedAttributeNames[attr] || AttributeDisplayNames[attr] || attr}</span>
                            <span class="dc-attr-cat-attr-val ${getAttributeColorClass(val)}">${val}</span>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
}

function renderAttributeCategoryBox(category, player) {
    const attrs = category.attrs || [];
    const avgValue = attrs.reduce((sum, attr) => sum + getAttributeValue(player, attr), 0) / attrs.length;

    return `
        <div class="dc-attr-cat-box" style="--cat-color: ${category.color}">
            <div class="dc-attr-cat-header">
                <span class="dc-attr-cat-name">${category.name}</span>
                <span class="dc-attr-cat-avg ${getAttributeColorClass(avgValue)}">${Math.round(avgValue)}</span>
            </div>
            <div class="dc-attr-cat-list">
                ${attrs.map(attr => {
                    const val = getAttributeValue(player, attr);
                    return `
                        <div class="dc-attr-cat-row">
                            <span class="dc-attr-cat-attr-name">${AttributeDisplayNames[attr] || attr}</span>
                            <span class="dc-attr-cat-attr-val ${getAttributeColorClass(val)}">${val}</span>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
}

function renderRadarChart(player) {
    const categories = Object.entries(AttributeCategories).map(([key, cat]) => {
        const avg = cat.attrs.reduce((sum, attr) => sum + getAttributeValue(player, attr), 0) / cat.attrs.length;
        return { name: cat.name, value: Math.round(avg), color: cat.color };
    });

    const size = 200;
    const center = size / 2;
    const radius = 80;
    const angleStep = (Math.PI * 2) / categories.length;

    const points = categories.map((cat, i) => {
        const angle = i * angleStep - Math.PI / 2;
        const valueRadius = (cat.value / 120) * radius;
        return {
            x: center + Math.cos(angle) * valueRadius,
            y: center + Math.sin(angle) * valueRadius,
            labelX: center + Math.cos(angle) * (radius + 20),
            labelY: center + Math.sin(angle) * (radius + 20),
            name: cat.name.split(' ')[0],
            value: cat.value
        };
    });

    const polygonPoints = points.map(p => `${p.x},${p.y}`).join(' ');

    let levelLines = '';
    for (let level = 1; level <= 5; level++) {
        const levelRadius = (level / 5) * radius;
        const levelPoints = categories.map((_, i) => {
            const angle = i * angleStep - Math.PI / 2;
            return `${center + Math.cos(angle) * levelRadius},${center + Math.sin(angle) * levelRadius}`;
        }).join(' ');
        levelLines += `<polygon points="${levelPoints}" class="dc-radar-level"/>`;
    }

    let axisLines = '';
    categories.forEach((_, i) => {
        const angle = i * angleStep - Math.PI / 2;
        axisLines += `<line x1="${center}" y1="${center}" x2="${center + Math.cos(angle) * radius}" y2="${center + Math.sin(angle) * radius}" class="dc-radar-axis"/>`;
    });

    let labels = '';
    points.forEach(p => {
        labels += `<text x="${p.labelX}" y="${p.labelY}" class="dc-radar-label" text-anchor="middle">${p.name}</text>`;
        labels += `<text x="${p.labelX}" y="${p.labelY + 12}" class="dc-radar-value ${getAttributeColorClass(p.value)}" text-anchor="middle">${p.value}</text>`;
    });

    return `
        <svg viewBox="0 0 ${size} ${size}" class="dc-radar-svg">
            ${levelLines}
            ${axisLines}
            <polygon points="${polygonPoints}" class="dc-radar-polygon"/>
            ${labels}
        </svg>
    `;
}

function renderAttributesOverTime(player) {
    const currentYear = 2024;
    const currentClass = getClassAbbrev(player.class);
    const classYear = { 'Fr': 1, 'So': 2, 'Jr': 3, 'Sr': 4 }[currentClass] || 1;

    const years = [];
    for (let i = 0; i < classYear; i++) {
        years.push({
            year: currentYear - (classYear - 1 - i),
            overall: Math.max(40, player.overall - (classYear - 1 - i) * 5 + Math.floor(Math.random() * 3)),
            potential: player.potential
        });
    }

    return `
        <table class="dc-time-table">
            <thead><tr><th>Year</th><th>OVR</th><th>POT</th><th>Change</th></tr></thead>
            <tbody>
                ${years.map((y, i) => {
                    const change = i > 0 ? y.overall - years[i-1].overall : 0;
                    const changeClass = change > 0 ? 'positive' : change < 0 ? 'negative' : '';
                    return `
                        <tr>
                            <td>${y.year}</td>
                            <td class="${getOverallColorClass(y.overall)}">${y.overall}</td>
                            <td>${getPotentialGrade(y.potential)}</td>
                            <td class="${changeClass}">${change > 0 ? '+' : ''}${change || '-'}</td>
                        </tr>
                    `;
                }).join('')}
            </tbody>
        </table>
    `;
}

function renderOverallByPosition(player) {
    const primaryPos = PositionMapping[player.position] || player.position;
    const allPositions = ['QB', 'RB', 'WR', 'TE', 'OL', 'DL', 'LB', 'CB', 'S', 'K', 'P'];

    const posOveralls = allPositions.map(pos => {
        if (pos === primaryPos) {
            return { pos, overall: player.overall, isPrimary: true };
        }
        const reduction = Math.floor(Math.random() * 15) + 10;
        return { pos, overall: Math.max(40, player.overall - reduction), isPrimary: false };
    });

    return `
        <div class="dc-pos-overall-grid">
            ${posOveralls.map(p => `
                <div class="dc-pos-ovr-item ${p.isPrimary ? 'primary' : ''}">
                    <span class="dc-pos-ovr-pos">${p.pos}</span>
                    <span class="dc-pos-ovr-val ${getOverallColorClass(p.overall)}">${p.overall}</span>
                </div>
            `).join('')}
        </div>
    `;
}

function renderStarsLarge(count) {
    let html = '';
    for (let i = 0; i < 5; i++) {
        html += `<i class="fas fa-star ${i < count ? 'filled' : ''}"></i>`;
    }
    return html;
}

// =============================================
// DRAG AND DROP
// =============================================

let draggedElement = null;
let draggedPlayerId = null;

function initDragAndDrop() {
    document.querySelectorAll('.dc-player-row[draggable="true"]').forEach(row => {
        row.addEventListener('dragstart', handleDragStart);
        row.addEventListener('dragover', handleDragOver);
        row.addEventListener('drop', handleDrop);
        row.addEventListener('dragend', handleDragEnd);
    });
}

function handleDragStart(e) {
    draggedElement = e.target.closest('.dc-player-row');
    draggedPlayerId = draggedElement.dataset.playerId;
    draggedElement.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', draggedPlayerId);
}

function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';

    const target = e.target.closest('.dc-player-row');
    if (target && target !== draggedElement) {
        const rect = target.getBoundingClientRect();
        const midY = rect.top + rect.height / 2;

        if (e.clientY < midY) {
            target.classList.add('drag-above');
            target.classList.remove('drag-below');
        } else {
            target.classList.add('drag-below');
            target.classList.remove('drag-above');
        }
    }
}

function handleDrop(e) {
    e.preventDefault();

    const target = e.target.closest('.dc-player-row');
    if (!target || target === draggedElement) return;

    const container = target.parentElement;
    const rows = Array.from(container.querySelectorAll('.dc-player-row'));
    const draggedIndex = rows.indexOf(draggedElement);
    const targetIndex = rows.indexOf(target);

    DepthChartState.playerMoves.push({
        type: 'reorder',
        playerId: draggedPlayerId,
        from: draggedIndex,
        to: targetIndex
    });
    DepthChartState.unsavedChanges = true;

    if (target.classList.contains('drag-above')) {
        container.insertBefore(draggedElement, target);
    } else {
        container.insertBefore(draggedElement, target.nextSibling);
    }

    updateRankNumbers(container);
    updateSaveIndicator();
}

function handleDragEnd(e) {
    draggedElement?.classList.remove('dragging');
    document.querySelectorAll('.dc-player-row').forEach(row => {
        row.classList.remove('drag-above', 'drag-below');
    });
    draggedElement = null;
    draggedPlayerId = null;
}

function updateRankNumbers(container) {
    const rows = container.querySelectorAll('.dc-player-row');
    rows.forEach((row, i) => {
        const rankSpan = row.querySelector('.dc-col-rank');
        if (rankSpan) rankSpan.textContent = i + 1;
        row.classList.toggle('starter', i === 0);
    });
}

function updateSaveIndicator() {
    const saveBtn = document.querySelector('.dc-save-btn');
    if (saveBtn) saveBtn.disabled = !DepthChartState.unsavedChanges;

    const unsavedBadge = document.querySelector('.dc-unsaved-badge');
    if (!unsavedBadge && DepthChartState.unsavedChanges) {
        const titleRow = document.querySelector('.dc-title-row');
        if (titleRow) {
            const badge = document.createElement('span');
            badge.className = 'dc-unsaved-badge';
            badge.textContent = 'Unsaved Changes';
            titleRow.appendChild(badge);
        }
    }
}

// =============================================
// SAVE FUNCTIONALITY
// =============================================

function saveDepthChartChanges() {
    if (!DepthChartState.unsavedChanges) return;

    const saveData = {
        depthChartOrder: {},
        subSettings: DepthChartState.subSettings,
        lockedPositions: Array.from(DepthChartState.lockedPositions),
        rotationSize: DepthChartState.rotationSize,
        moves: DepthChartState.playerMoves,
        timestamp: Date.now()
    };

    if (DepthChartState.depthChart) {
        Object.entries(DepthChartState.depthChart).forEach(([group, positions]) => {
            Object.entries(positions).forEach(([pos, players]) => {
                saveData.depthChartOrder[pos] = players.map(p => p.id);
            });
        });
    }

    const schoolId = window.GameState?.schoolId || 'default';
    localStorage.setItem(`depthChart_${schoolId}`, JSON.stringify(saveData));

    DepthChartState.unsavedChanges = false;
    DepthChartState.playerMoves = [];

    const saveBtn = document.querySelector('.dc-save-btn');
    if (saveBtn) {
        saveBtn.disabled = true;
        saveBtn.innerHTML = '<i class="fas fa-check"></i> Saved!';
        setTimeout(() => {
            saveBtn.innerHTML = '<i class="fas fa-save"></i> Save Changes';
        }, 2000);
    }

    const badge = document.querySelector('.dc-unsaved-badge');
    if (badge) badge.remove();

    console.log('Depth chart saved!', saveData);
}

function loadDepthChartSave() {
    const schoolId = window.GameState?.schoolId || 'default';
    const saved = localStorage.getItem(`depthChart_${schoolId}`);

    if (saved) {
        try {
            const data = JSON.parse(saved);
            DepthChartState.subSettings = data.subSettings || DepthChartState.subSettings;
            DepthChartState.lockedPositions = new Set(data.lockedPositions || []);
            DepthChartState.rotationSize = data.rotationSize || {};
            console.log('Depth chart loaded from save');
            return data;
        } catch (e) {
            console.error('Failed to load depth chart save:', e);
        }
    }
    return null;
}

// =============================================
// NAVIGATION & CONTROLS
// =============================================

function changeSection(sectionCode) {
    DepthChartState.currentSection = sectionCode;
    renderDepthChart();
}

function navigateSection(direction) {
    const currentIndex = AllPositions.findIndex(p => p.code === DepthChartState.currentSection);
    let newIndex = currentIndex + direction;
    if (newIndex < 0) newIndex = AllPositions.length - 1;
    if (newIndex >= AllPositions.length) newIndex = 0;
    changeSection(AllPositions[newIndex].code);
}

function updateNavLabels() {
    const currentIndex = AllPositions.findIndex(p => p.code === DepthChartState.currentSection);
    const prevIndex = currentIndex === 0 ? AllPositions.length - 1 : currentIndex - 1;
    const nextIndex = currentIndex === AllPositions.length - 1 ? 0 : currentIndex + 1;

    const prevLabel = document.getElementById('dc-prev-section');
    const nextLabel = document.getElementById('dc-next-section');

    if (prevLabel) prevLabel.textContent = AllPositions[prevIndex].name;
    if (nextLabel) nextLabel.textContent = AllPositions[nextIndex].name;
}

function togglePositionLock(posCode) {
    if (DepthChartState.lockedPositions.has(posCode)) {
        DepthChartState.lockedPositions.delete(posCode);
    } else {
        DepthChartState.lockedPositions.add(posCode);
    }
    DepthChartState.unsavedChanges = true;
    renderDepthChart();
}

function toggleAutoSort(enabled) {
    DepthChartState.autoSort = enabled;
    DepthChartState.unsavedChanges = true;
    renderDepthChart();
}

function toggleShowClassSnaps(show) {
    DepthChartState.showClassAndSnaps = show;
    renderDepthChart();
}

function updateSubSetting(unit, quarter, value) {
    DepthChartState.subSettings[unit][quarter] = value;
    DepthChartState.unsavedChanges = true;
    updateSaveIndicator();
}

function setRotationSize(posCode, size) {
    DepthChartState.rotationSize[posCode] = parseInt(size);
    DepthChartState.unsavedChanges = true;
    renderDepthChart();
}

function adjustRotation(posCode, delta) {
    const current = DepthChartState.rotationSize[posCode] || 2;
    const newSize = Math.max(1, Math.min(5, current + delta));
    setRotationSize(posCode, newSize);
}

function sortAllUnlocked() {
    DepthChartState.autoSort = true;
    DepthChartState.unsavedChanges = true;
    renderDepthChart();
}

function sortPositionByOverall(posCode) {
    if (!DepthChartState.lockedPositions.has(posCode)) {
        DepthChartState.unsavedChanges = true;
        renderDepthChart();
    }
}

function showPlayerMenu(playerId) {
    console.log('Player menu:', playerId);
}

function setSubStrategyForAll(posCode) {
    console.log('Set sub strategy for all:', posCode);
}

// =============================================
// MASS REDSHIRT FUNCTIONALITY
// =============================================

function massRedshirt(posCode, type) {
    const groupKey = PositionToGroup[posCode];
    if (!groupKey || !DepthChartState.depthChart) return;

    const players = DepthChartState.depthChart[groupKey]?.[posCode] || [];

    if (type === 'freshmen') {
        // Redshirt all freshmen at this position
        const freshmen = players.filter(p => getClassAbbrev(p.class) === 'Fr');
        console.log(`Redshirting ${freshmen.length} freshmen at ${posCode}`);
        freshmen.forEach(p => {
            p.isRedshirting = true;
        });
    } else if (type === 'all') {
        // Redshirt all players at this position
        console.log(`Redshirting all ${players.length} players at ${posCode}`);
        players.forEach(p => {
            p.isRedshirting = true;
        });
    }

    DepthChartState.unsavedChanges = true;
    renderDepthChart();
}

// =============================================
// FORMATION OVERRIDES VIEW
// =============================================

function renderFormationOverrides(depthChart, schoolName) {
    return `
        <div class="dc-formation-view">
            <div class="dc-formation-header">
                <h3>${schoolName} Formation Overrides</h3>
                <p>Configure specific player assignments for different offensive and defensive formations.</p>
            </div>

            <div class="dc-formation-content">
                <div class="dc-formation-section">
                    <h4><i class="fas fa-football-ball"></i> Offensive Formations</h4>
                    <div class="dc-formation-list">
                        ${renderFormationCard('I-Form', 'Standard I-Formation with fullback', 'offense')}
                        ${renderFormationCard('Singleback', 'Single back formation', 'offense')}
                        ${renderFormationCard('Shotgun', 'Quarterback in shotgun', 'offense')}
                        ${renderFormationCard('Pistol', 'Pistol formation', 'offense')}
                        ${renderFormationCard('Goal Line', 'Heavy formation for short yardage', 'offense')}
                    </div>
                </div>

                <div class="dc-formation-section">
                    <h4><i class="fas fa-shield-alt"></i> Defensive Formations</h4>
                    <div class="dc-formation-list">
                        ${renderFormationCard('4-3', 'Standard 4-3 defense', 'defense')}
                        ${renderFormationCard('3-4', '3-4 defense with 4 linebackers', 'defense')}
                        ${renderFormationCard('Nickel', '5 defensive backs', 'defense')}
                        ${renderFormationCard('Dime', '6 defensive backs', 'defense')}
                        ${renderFormationCard('Goal Line', 'Heavy run defense', 'defense')}
                    </div>
                </div>

                <div class="dc-formation-section">
                    <h4><i class="fas fa-star"></i> Special Teams</h4>
                    <div class="dc-formation-list">
                        ${renderFormationCard('Kickoff', 'Kickoff coverage team', 'special')}
                        ${renderFormationCard('Kick Return', 'Kickoff return formation', 'special')}
                        ${renderFormationCard('Punt', 'Punt team', 'special')}
                        ${renderFormationCard('Punt Return', 'Punt return formation', 'special')}
                        ${renderFormationCard('Field Goal', 'Field goal/PAT unit', 'special')}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderFormationCard(name, description, type) {
    const iconClass = type === 'offense' ? 'fa-football-ball' :
                     type === 'defense' ? 'fa-shield-alt' : 'fa-star';

    return `
        <div class="dc-formation-card" onclick="openFormationEditor('${name}', '${type}')">
            <div class="dc-formation-card-icon">
                <i class="fas ${iconClass}"></i>
            </div>
            <div class="dc-formation-card-info">
                <span class="dc-formation-name">${name}</span>
                <span class="dc-formation-desc">${description}</span>
            </div>
            <div class="dc-formation-card-arrow">
                <i class="fas fa-chevron-right"></i>
            </div>
        </div>
    `;
}

function openFormationEditor(formationName, type) {
    console.log(`Opening formation editor for ${formationName} (${type})`);
    // TODO: Implement formation-specific player assignment editor
}

// =============================================
// NAME EDITING
// =============================================

function editPlayerName(playerId) {
    const roster = window.RosterManager?.players || window.RosterManager?.currentRoster || [];
    const player = roster.find(p => p.id === playerId);
    if (!player) return;

    const normalized = normalizePlayer(player);

    let editModal = document.getElementById('name-edit-modal');
    if (!editModal) {
        editModal = document.createElement('div');
        editModal.id = 'name-edit-modal';
        editModal.className = 'name-edit-modal';
        document.body.appendChild(editModal);
    }

    editModal.innerHTML = `
        <div class="modal-overlay" onclick="closeNameEdit()"></div>
        <div class="name-edit-content">
            <h3>Edit Player</h3>
            <div class="name-edit-form">
                <div class="form-group">
                    <label>First Name</label>
                    <input type="text" id="edit-first-name" value="${normalized.firstName}" maxlength="20">
                </div>
                <div class="form-group">
                    <label>Last Name</label>
                    <input type="text" id="edit-last-name" value="${normalized.lastName}" maxlength="25">
                </div>
            </div>
            <div class="name-edit-actions">
                <button class="btn-cancel" onclick="closeNameEdit()">Cancel</button>
                <button class="btn-save" onclick="savePlayerName('${playerId}')">Save</button>
            </div>
        </div>
    `;

    editModal.classList.add('active');
    document.getElementById('edit-first-name').focus();
}

function savePlayerName(playerId) {
    const firstName = document.getElementById('edit-first-name').value.trim();
    const lastName = document.getElementById('edit-last-name').value.trim();

    if (!firstName || !lastName) {
        alert('Please enter both first and last name');
        return;
    }

    const roster = window.RosterManager?.players || window.RosterManager?.currentRoster || [];
    const player = roster.find(p => p.id === playerId);

    if (player) {
        if (player.header) {
            player.header.firstName = firstName;
            player.header.lastName = lastName;
        } else {
            player.firstName = firstName;
            player.lastName = lastName;
            player.first_name = firstName;
            player.last_name = lastName;
        }
        DepthChartState.unsavedChanges = true;
        renderDepthChart();
        openFullPlayerCard(playerId);
    }

    closeNameEdit();
}

function closeNameEdit() {
    const modal = document.getElementById('name-edit-modal');
    if (modal) modal.classList.remove('active');
}

// =============================================
// INITIALIZATION
// =============================================

function initDepthChart() {
    console.log(`Depth Chart v${DEPTH_CHART_VERSION} initialized`);
    loadDepthChartSave();
}

// =============================================
// EXPORTS
// =============================================

window.DEPTH_CHART_VERSION = DEPTH_CHART_VERSION;
window.DepthChartPositions = DepthChartPositions;
window.DepthChartState = DepthChartState;
window.AttributeCategories = AttributeCategories;
window.getPositionArchetypes = getPositionArchetypes; // Helper function for archetypes (includes RS)
window.PersonalityTraits = PersonalityTraits;

window.generateDepthChart = generateDepthChart;
window.renderDepthChart = renderDepthChart;
window.initDepthChart = initDepthChart;

window.changeSection = changeSection;
window.navigateSection = navigateSection;
window.togglePositionLock = togglePositionLock;
window.toggleAutoSort = toggleAutoSort;
window.toggleShowClassSnaps = toggleShowClassSnaps;
window.updateSubSetting = updateSubSetting;
window.setRotationSize = setRotationSize;
window.adjustRotation = adjustRotation;
window.sortAllUnlocked = sortAllUnlocked;
window.sortPositionByOverall = sortPositionByOverall;

window.showQuickPreview = showQuickPreview;
window.hideQuickPreview = hideQuickPreview;
window.openFullPlayerCard = openFullPlayerCard;
window.closeFullPlayerCard = closeFullPlayerCard;
window.switchPlayerTab = switchPlayerTab;

window.handleDragStart = handleDragStart;
window.handleDragOver = handleDragOver;
window.handleDrop = handleDrop;
window.handleDragEnd = handleDragEnd;

window.saveDepthChartChanges = saveDepthChartChanges;
window.loadDepthChartSave = loadDepthChartSave;

window.showPlayerMenu = showPlayerMenu;
window.setSubStrategyForAll = setSubStrategyForAll;
window.massRedshirt = massRedshirt;
window.openFormationEditor = openFormationEditor;
window.editPlayerName = editPlayerName;
window.savePlayerName = savePlayerName;
window.closeNameEdit = closeNameEdit;

console.log('[depth-chart.js] Script fully loaded. window.renderDepthChart =', typeof window.renderDepthChart);
