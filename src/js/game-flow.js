/**
 * High School Football Sim - Game Flow
 * Handles title screen, school selection, and game initialization
 */

// =============================================
// GAME VERSION
// =============================================

const GAME_VERSION = '2.4';
const VERSION_DATE = '2026-01-20';

// =============================================
// STATE ABBREVIATIONS
// =============================================

const STATE_NAMES = {
    'AL': 'Alabama', 'AK': 'Alaska', 'AZ': 'Arizona', 'AR': 'Arkansas',
    'CA': 'California', 'CO': 'Colorado', 'CT': 'Connecticut', 'DE': 'Delaware',
    'FL': 'Florida', 'GA': 'Georgia', 'HI': 'Hawaii', 'ID': 'Idaho',
    'IL': 'Illinois', 'IN': 'Indiana', 'IA': 'Iowa', 'KS': 'Kansas',
    'KY': 'Kentucky', 'LA': 'Louisiana', 'ME': 'Maine', 'MD': 'Maryland',
    'MA': 'Massachusetts', 'MI': 'Michigan', 'MN': 'Minnesota', 'MS': 'Mississippi',
    'MO': 'Missouri', 'MT': 'Montana', 'NE': 'Nebraska', 'NV': 'Nevada',
    'NH': 'New Hampshire', 'NJ': 'New Jersey', 'NM': 'New Mexico', 'NY': 'New York',
    'NC': 'North Carolina', 'ND': 'North Dakota', 'OH': 'Ohio', 'OK': 'Oklahoma',
    'OR': 'Oregon', 'PA': 'Pennsylvania', 'RI': 'Rhode Island', 'SC': 'South Carolina',
    'SD': 'South Dakota', 'TN': 'Tennessee', 'TX': 'Texas', 'UT': 'Utah',
    'VT': 'Vermont', 'VA': 'Virginia', 'WA': 'Washington', 'WV': 'West Virginia',
    'WI': 'Wisconsin', 'WY': 'Wyoming'
};

// =============================================
// GAME FLOW STATE
// =============================================

const GameFlow = {
    currentScreen: 'title',
    selectedState: null,
    selectedDivision: null,
    selectedSchoolId: null,

    // Game settings
    settings: {
        difficulty: 'jv',        // freshman, jv, varsity
        development: 'normal',   // fast, normal, slow
        recruiting: 'normal',    // easy, normal, competitive
        finances: 'middle',      // poor, middle, rich
        injuries: 'normal',      // off, low, normal, realistic
        dynamicMode: false       // true = start with nothing
    },

    // Staff setup data
    staff: {
        ad: { name: '', photoId: 1 },
        headCoach: { name: '', photoId: 1, attributes: {} },
        offensiveCoordinator: { name: '', photoId: 2, attributes: {} },
        defensiveCoordinator: { name: '', photoId: 3, attributes: {} }
    }
};

// Coach photo path - we have 2000 coach images (s1.png through s2000.png)
const COACH_PHOTO_PATH = 'assets/faces/Caras FoF9/random-faces/coaches/';
const TOTAL_COACH_PHOTOS = 2000;

// Pre-selected coach photo IDs for the 12 selectable options (spread across the pool for variety)
const COACH_PHOTO_OPTIONS = [1, 167, 333, 500, 667, 833, 1000, 1167, 1333, 1500, 1667, 1833];

// Track which staff member's photo is being selected
let currentPhotoSelectType = null;

/**
 * Get the full path for a coach photo
 */
function getCoachPhotoPath(photoIndex) {
    // photoIndex is 1-8, map to actual file IDs
    const actualId = COACH_PHOTO_OPTIONS[photoIndex - 1] || 1;
    return `${COACH_PHOTO_PATH}s${actualId}.png`;
}

/**
 * Generate random coach attributes
 */
function generateCoachAttributes(role) {
    // Base ranges vary by role
    let baseMin = 60, baseMax = 85;

    if (role === 'headCoach') {
        baseMin = 65;
        baseMax = 90;
    }

    const randomInRange = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

    return {
        overall: randomInRange(baseMin, baseMax),
        experience: randomInRange(1, 30),           // Years of experience
        gameManagement: randomInRange(baseMin, baseMax),
        recruiting: randomInRange(baseMin, baseMax),
        playerDevelopment: randomInRange(baseMin, baseMax),
        motivation: randomInRange(baseMin, baseMax),
        discipline: randomInRange(baseMin, baseMax),
        offenseScheme: randomInRange(baseMin, baseMax),  // For OC
        defenseScheme: randomInRange(baseMin, baseMax),  // For DC (future)
        specialTeams: randomInRange(baseMin, baseMax)
    };
}

// Coach names database
const COACH_FIRST_NAMES = [
    'Mike', 'John', 'David', 'Steve', 'Chris', 'Tom', 'Jim', 'Bill', 'Dan', 'Mark',
    'Kevin', 'Brian', 'Matt', 'Jason', 'Ryan', 'Eric', 'Jeff', 'Scott', 'Joe', 'Rob',
    'Tony', 'Larry', 'Gary', 'Tim', 'Greg', 'Paul', 'James', 'Frank', 'Nick', 'Pete'
];

const COACH_LAST_NAMES = [
    'Thompson', 'Johnson', 'Williams', 'Smith', 'Brown', 'Davis', 'Miller', 'Wilson',
    'Anderson', 'Taylor', 'Thomas', 'Moore', 'Jackson', 'Martin', 'Lee', 'Garcia',
    'Martinez', 'Robinson', 'Clark', 'Rodriguez', 'Lewis', 'Walker', 'Hall', 'Allen',
    'Young', 'King', 'Wright', 'Scott', 'Hill', 'Green', 'Adams', 'Baker', 'Nelson'
];

/**
 * Generate a random coach name
 */
function generateRandomCoachName() {
    const firstName = COACH_FIRST_NAMES[Math.floor(Math.random() * COACH_FIRST_NAMES.length)];
    const lastName = COACH_LAST_NAMES[Math.floor(Math.random() * COACH_LAST_NAMES.length)];
    return `${firstName} ${lastName}`;
}

// =============================================
// SAVE/LOAD GAME SYSTEM
// =============================================

const SAVE_KEY_PREFIX = 'hsFootballSim_save_';
const MAX_SAVE_SLOTS = 2;  // Two dynasty save slots
let currentSaveSlot = 1;   // Active save slot

/**
 * Get save key for a specific slot
 */
function getSaveKey(slot) {
    return `${SAVE_KEY_PREFIX}${slot}`;
}

/**
 * Save the current game state to a specific slot
 */
function saveGame(slot = currentSaveSlot) {
    // Get school data for logo persistence
    let schoolData = null;
    if (GameFlow.selectedSchoolId) {
        schoolData = window.getSchoolById ? window.getSchoolById(GameFlow.selectedSchoolId) : null;
    }

    const saveData = {
        version: GAME_VERSION,
        slot: slot,
        timestamp: Date.now(),
        gameFlow: {
            selectedSchoolId: GameFlow.selectedSchoolId,
            settings: GameFlow.settings
        },
        // Store school data for logo persistence
        schoolData: schoolData ? {
            id: schoolData.id,
            name: schoolData.name,
            mascot: schoolData.mascot,
            fullName: schoolData.fullName || `${schoolData.name} ${schoolData.mascot}`,
            logoUrl: schoolData.logoUrl,
            colors: schoolData.colors,
            city: schoolData.city,
            state: schoolData.state,
            section: schoolData.section,
            division: schoolData.division
        } : null,
        gameState: window.GameState ? {
            currentWeek: window.GameState.currentWeek,
            currentSeason: window.GameState.currentSeason,
            selectedSchoolId: window.GameState.selectedSchoolId,
            team: window.GameState.team,
            rival: window.GameState.rival,
            coach: window.GameState.coach,
            ad: window.GameState.ad,
            teamStats: window.GameState.teamStats,
            schedule: window.GameState.schedule,
            roster: window.GameState.roster,
            finances: window.GameState.finances
        } : null
    };

    try {
        localStorage.setItem(getSaveKey(slot), JSON.stringify(saveData));
        currentSaveSlot = slot;
        console.log(`Game saved to slot ${slot}! Version ${GAME_VERSION}`, new Date(saveData.timestamp).toLocaleString());
        return true;
    } catch (e) {
        console.error('Failed to save game:', e);
        return false;
    }
}

/**
 * Load a saved game from a specific slot
 */
function loadGame(slot = currentSaveSlot) {
    try {
        const saveJson = localStorage.getItem(getSaveKey(slot));
        if (!saveJson) {
            console.log(`No saved game found in slot ${slot}`);
            return null;
        }

        const saveData = JSON.parse(saveJson);
        console.log(`Game loaded from slot ${slot}:`, new Date(saveData.timestamp).toLocaleString());
        return saveData;
    } catch (e) {
        console.error('Failed to load game:', e);
        return null;
    }
}

/**
 * Check if a saved game exists in a specific slot
 */
function hasSavedGame(slot) {
    if (slot === undefined) {
        // Check any slot
        for (let i = 1; i <= MAX_SAVE_SLOTS; i++) {
            if (localStorage.getItem(getSaveKey(i)) !== null) {
                return true;
            }
        }
        return false;
    }
    return localStorage.getItem(getSaveKey(slot)) !== null;
}

/**
 * Get all saved games
 */
function getAllSaves() {
    const saves = [];
    for (let i = 1; i <= MAX_SAVE_SLOTS; i++) {
        const saveJson = localStorage.getItem(getSaveKey(i));
        if (saveJson) {
            try {
                const saveData = JSON.parse(saveJson);
                saves.push({
                    slot: i,
                    data: saveData
                });
            } catch (e) {
                console.error(`Error parsing save slot ${i}:`, e);
            }
        } else {
            saves.push({
                slot: i,
                data: null
            });
        }
    }
    return saves;
}

/**
 * Delete saved game from a specific slot
 */
function deleteSavedGame(slot) {
    localStorage.removeItem(getSaveKey(slot));
    console.log(`Saved game deleted from slot ${slot}`);
}

/**
 * Confirm before deleting saved game
 */
function confirmDeleteSave(slot = currentSaveSlot) {
    const saveData = loadGame(slot);
    const teamName = saveData?.schoolData?.fullName || saveData?.gameState?.team?.displayName || 'Unknown Team';

    if (confirm(`Are you sure you want to delete "${teamName}" save?\nThis cannot be undone!`)) {
        deleteSavedGame(slot);
        alert('Save deleted.');
        updateSaveLoadUI();
        updateContinueButton();
        return true;
    }
    return false;
}

/**
 * Get the most recent save slot
 */
function getMostRecentSave() {
    let mostRecent = null;
    let latestTime = 0;

    for (let i = 1; i <= MAX_SAVE_SLOTS; i++) {
        const saveData = loadGame(i);
        if (saveData && saveData.timestamp > latestTime) {
            latestTime = saveData.timestamp;
            mostRecent = { slot: i, data: saveData };
        }
    }
    return mostRecent;
}

/**
 * Get first empty save slot, or oldest if all full
 */
function getNextAvailableSlot() {
    // First, try to find an empty slot
    for (let i = 1; i <= MAX_SAVE_SLOTS; i++) {
        if (!hasSavedGame(i)) {
            return i;
        }
    }
    // All slots full, return slot 1 by default
    return 1;
}

/**
 * Continue from a saved game
 */
async function continueGame(slot) {
    // If no slot specified, use most recent
    if (slot === undefined) {
        const mostRecent = getMostRecentSave();
        if (!mostRecent) {
            alert('No saved game found!');
            return;
        }
        slot = mostRecent.slot;
    }

    const saveData = loadGame(slot);
    if (!saveData) {
        alert('No saved game found!');
        return;
    }

    currentSaveSlot = slot;

    // Restore GameFlow settings
    if (saveData.gameFlow) {
        GameFlow.selectedSchoolId = saveData.gameFlow.selectedSchoolId;
        GameFlow.settings = saveData.gameFlow.settings || GameFlow.settings;
    }

    // Restore GameState
    if (saveData.gameState && window.GameState) {
        Object.assign(window.GameState, saveData.gameState);

        // Ensure team logo is preserved from saved schoolData
        if (saveData.schoolData && window.GameState.team) {
            window.GameState.team.logoUrl = saveData.schoolData.logoUrl;
            window.GameState.team.colors = saveData.schoolData.colors;
        }
    }

    // Show the game
    showScreen('game');

    // Load roster from database for this school
    const schoolId = GameFlow.selectedSchoolId || window.GameState?.selectedSchoolId;
    if (schoolId) {
        await loadRosterFromDatabase(schoolId);
    }

    // Update dashboard
    if (window.updateDashboard) {
        window.updateDashboard();
    }

    console.log(`Game continued from slot ${slot}, version ${saveData.version}`);
}

/**
 * Update save/load UI (for Trophy Room or settings)
 */
function updateSaveLoadUI() {
    const savesList = document.getElementById('saves-list');
    if (!savesList) return;

    const saves = getAllSaves();
    savesList.innerHTML = '';

    saves.forEach(save => {
        const slotDiv = document.createElement('div');
        slotDiv.className = 'save-slot';

        if (save.data) {
            const teamName = save.data.schoolData?.fullName || save.data.gameState?.team?.displayName || 'Unknown Team';
            const logoUrl = save.data.schoolData?.logoUrl || '';
            const week = save.data.gameState?.currentWeek || 1;
            const season = save.data.gameState?.currentSeason || 1;
            const date = new Date(save.data.timestamp).toLocaleDateString();
            const time = new Date(save.data.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
            const version = save.data.version || '0.1';

            slotDiv.innerHTML = `
                <div class="save-slot-info">
                    ${logoUrl ? `<img src="${logoUrl}" alt="" class="save-logo">` : '<i class="fas fa-football-ball save-logo-icon"></i>'}
                    <div class="save-details">
                        <span class="save-team">${teamName}</span>
                        <span class="save-meta">Season ${season}, Week ${week}</span>
                        <span class="save-date">${date} ${time} • v${version}</span>
                    </div>
                </div>
                <div class="save-slot-actions">
                    <button class="btn-load" onclick="continueGame(${save.slot})">
                        <i class="fas fa-play"></i> Load
                    </button>
                    <button class="btn-delete" onclick="confirmDeleteSave(${save.slot})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            slotDiv.classList.add('has-save');
        } else {
            slotDiv.innerHTML = `
                <div class="save-slot-info">
                    <i class="fas fa-save save-logo-icon empty"></i>
                    <div class="save-details">
                        <span class="save-team empty">Empty Slot ${save.slot}</span>
                        <span class="save-meta">No save data</span>
                    </div>
                </div>
                <div class="save-slot-actions">
                    <button class="btn-new" onclick="goToSelection(); currentSaveSlot = ${save.slot};">
                        <i class="fas fa-plus"></i> New Game
                    </button>
                </div>
            `;
            slotDiv.classList.add('empty-slot');
        }

        savesList.appendChild(slotDiv);
    });
}

// =============================================
// SCREEN NAVIGATION
// =============================================

/**
 * Show a specific screen
 */
function showScreen(screenId) {
    // Hide all screens
    document.querySelectorAll('.game-screen').forEach(screen => {
        screen.classList.remove('active');
    });

    // Show target screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
        GameFlow.currentScreen = screenId;
    }

    // Handle game container visibility
    const gameContainer = document.getElementById('game-container');
    if (screenId === 'game') {
        gameContainer.style.display = 'flex';
        // Hide all game screens since we're in the main game now
        document.querySelectorAll('.game-screen').forEach(screen => {
            screen.classList.remove('active');
        });
    } else {
        gameContainer.style.display = 'none';
    }
}

/**
 * Go to title screen
 */
function goToTitle() {
    showScreen('title-screen');
}

/**
 * Go to school selection screen
 */
function goToSelection() {
    showScreen('selection-screen');
    populateStateDropdown();
}

/**
 * Proceed to staff setup screen after school selection
 */
function goToStaffSetup() {
    if (!GameFlow.selectedSchoolId) {
        alert('Please select a school first!');
        return;
    }

    // Initialize staff with names, photos, and attributes
    // AD defaults to Keith Morton (can be changed by user)
    GameFlow.staff.ad.name = 'Keith Morton';
    GameFlow.staff.ad.photoId = Math.floor(Math.random() * 12) + 1;

    GameFlow.staff.headCoach.name = generateRandomCoachName();
    GameFlow.staff.headCoach.photoId = Math.floor(Math.random() * 12) + 1;
    GameFlow.staff.headCoach.attributes = generateCoachAttributes('headCoach');

    GameFlow.staff.offensiveCoordinator.name = generateRandomCoachName();
    GameFlow.staff.offensiveCoordinator.photoId = Math.floor(Math.random() * 12) + 1;
    GameFlow.staff.offensiveCoordinator.attributes = generateCoachAttributes('coordinator');

    GameFlow.staff.defensiveCoordinator.name = generateRandomCoachName();
    GameFlow.staff.defensiveCoordinator.photoId = Math.floor(Math.random() * 12) + 1;
    GameFlow.staff.defensiveCoordinator.attributes = generateCoachAttributes('coordinator');

    // Update staff setup screen with values
    updateStaffSetupScreen();

    // Show staff setup screen
    showScreen('staff-setup-screen');
}

/**
 * Update the staff setup screen with current staff data
 */
function updateStaffSetupScreen() {
    // AD Name and Photo
    const adNameInput = document.getElementById('setup-ad-name');
    if (adNameInput) {
        adNameInput.value = GameFlow.staff.ad.name;
    }
    updatePhotoPreview('ad');

    // Head Coach
    const headCoachNameInput = document.getElementById('setup-hc-name');
    if (headCoachNameInput) {
        headCoachNameInput.value = GameFlow.staff.headCoach.name;
    }
    updatePhotoPreview('hc');
    updateCoachAttributesDisplay('hc', GameFlow.staff.headCoach.attributes);

    // Offensive Coordinator
    const ocNameInput = document.getElementById('setup-oc-name');
    if (ocNameInput) {
        ocNameInput.value = GameFlow.staff.offensiveCoordinator.name;
    }
    updatePhotoPreview('oc');
    updateCoachAttributesDisplay('oc', GameFlow.staff.offensiveCoordinator.attributes);

    // Defensive Coordinator
    const dcNameInput = document.getElementById('setup-dc-name');
    if (dcNameInput) {
        dcNameInput.value = GameFlow.staff.defensiveCoordinator.name;
    }
    updatePhotoPreview('dc');
    updateCoachAttributesDisplay('dc', GameFlow.staff.defensiveCoordinator.attributes);
}

/**
 * Update the coach attributes display
 */
function updateCoachAttributesDisplay(coachType, attributes) {
    if (!attributes) return;

    // Update overall badge
    const overallBadge = document.getElementById(`${coachType}-overall`);
    if (overallBadge) {
        const overallValue = overallBadge.querySelector('.overall-value');
        if (overallValue) {
            overallValue.textContent = attributes.overall;
            // Color code based on overall
            overallBadge.className = 'staff-overall-badge ' + getOverallColorClass(attributes.overall);
        }
    }

    // Update attributes section
    const attrsContainer = document.getElementById(`${coachType}-attributes`);
    if (attrsContainer) {
        // Define which attributes to show based on coach type
        let attrsToShow = [];
        if (coachType === 'hc') {
            attrsToShow = [
                { key: 'gameManagement', label: 'Game Mgmt', icon: 'chess' },
                { key: 'recruiting', label: 'Recruiting', icon: 'user-plus' },
                { key: 'playerDevelopment', label: 'Development', icon: 'chart-line' },
                { key: 'motivation', label: 'Motivation', icon: 'fire' },
                { key: 'experience', label: 'Experience', icon: 'award', suffix: ' yrs' }
            ];
        } else if (coachType === 'ac') {
            attrsToShow = [
                { key: 'playerDevelopment', label: 'Development', icon: 'chart-line' },
                { key: 'discipline', label: 'Discipline', icon: 'gavel' },
                { key: 'motivation', label: 'Motivation', icon: 'fire' },
                { key: 'specialTeams', label: 'Special Teams', icon: 'running' },
                { key: 'experience', label: 'Experience', icon: 'award', suffix: ' yrs' }
            ];
        } else if (coachType === 'oc') {
            attrsToShow = [
                { key: 'offenseScheme', label: 'Scheme', icon: 'project-diagram' },
                { key: 'gameManagement', label: 'Play Calling', icon: 'clipboard-list' },
                { key: 'playerDevelopment', label: 'Development', icon: 'chart-line' },
                { key: 'recruiting', label: 'Recruiting', icon: 'user-plus' },
                { key: 'experience', label: 'Experience', icon: 'award', suffix: ' yrs' }
            ];
        }

        attrsContainer.innerHTML = `
            <div class="staff-attrs-grid">
                ${attrsToShow.map(attr => {
                    const value = attributes[attr.key] || 0;
                    const displayValue = attr.suffix ? value + attr.suffix : value;
                    const colorClass = attr.key === 'experience' ? '' : getAttrColorClass(value);
                    return `
                        <div class="staff-attr-item">
                            <i class="fas fa-${attr.icon}"></i>
                            <span class="attr-label">${attr.label}</span>
                            <span class="attr-value ${colorClass}">${displayValue}</span>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }
}

/**
 * Get color class for overall rating
 */
function getOverallColorClass(overall) {
    if (overall >= 90) return 'ovr-elite';
    if (overall >= 80) return 'ovr-high';
    if (overall >= 70) return 'ovr-good';
    if (overall >= 60) return 'ovr-average';
    return 'ovr-low';
}

/**
 * Get color class for attribute value
 */
function getAttrColorClass(value) {
    if (value >= 90) return 'attr-elite';
    if (value >= 80) return 'attr-high';
    if (value >= 70) return 'attr-good';
    if (value >= 60) return 'attr-average';
    return 'attr-low';
}

/**
 * Update the single photo preview for a staff member
 */
function updatePhotoPreview(staffType) {
    const previewImg = document.getElementById(`${staffType}-photo-preview`);
    if (!previewImg) return;

    let photoId;
    switch(staffType) {
        case 'ad':
            photoId = GameFlow.staff.ad.photoId;
            break;
        case 'hc':
            photoId = GameFlow.staff.headCoach.photoId;
            break;
        case 'oc':
            photoId = GameFlow.staff.offensiveCoordinator.photoId;
            break;
        case 'dc':
            photoId = GameFlow.staff.defensiveCoordinator.photoId;
            break;
    }

    const photoPath = getCoachPhotoPath(photoId);
    previewImg.src = photoPath;
    previewImg.onerror = function() {
        this.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%232d3748'/%3E%3Ctext x='50' y='55' text-anchor='middle' fill='white' font-size='24' font-family='Arial'%3E${staffType.toUpperCase()}%3C/text%3E%3C/svg%3E`;
    };
}

/**
 * Open the photo selection modal
 */
function openPhotoModal(staffType) {
    currentPhotoSelectType = staffType;
    const modal = document.getElementById('photo-modal-overlay');
    const grid = document.getElementById('photo-modal-grid');

    if (!modal || !grid) return;

    // Get current selection
    let currentPhotoId;
    switch(staffType) {
        case 'ad':
            currentPhotoId = GameFlow.staff.ad.photoId;
            break;
        case 'hc':
            currentPhotoId = GameFlow.staff.headCoach.photoId;
            break;
        case 'oc':
            currentPhotoId = GameFlow.staff.offensiveCoordinator.photoId;
            break;
        case 'dc':
            currentPhotoId = GameFlow.staff.defensiveCoordinator.photoId;
            break;
    }

    // Generate photo options (12 coach photos from our pool)
    let photosHtml = '';
    for (let i = 1; i <= 12; i++) {
        const isSelected = i === currentPhotoId;
        const photoPath = getCoachPhotoPath(i);
        photosHtml += `
            <div class="photo-modal-option ${isSelected ? 'selected' : ''}"
                 onclick="selectPhotoFromModal(${i})">
                <img src="${photoPath}" alt="Photo ${i}"
                     onerror="this.parentElement.style.display='none';">
            </div>
        `;
    }
    grid.innerHTML = photosHtml;

    // Show modal
    modal.classList.add('active');
}

/**
 * Close the photo selection modal
 */
function closePhotoModal() {
    const modal = document.getElementById('photo-modal-overlay');
    if (modal) {
        modal.classList.remove('active');
    }
    currentPhotoSelectType = null;
}

/**
 * Select a photo from the modal
 */
function selectPhotoFromModal(photoId) {
    if (!currentPhotoSelectType) return;

    // Update GameFlow staff based on type
    switch(currentPhotoSelectType) {
        case 'ad':
            GameFlow.staff.ad.photoId = photoId;
            break;
        case 'hc':
            GameFlow.staff.headCoach.photoId = photoId;
            break;
        case 'oc':
            GameFlow.staff.offensiveCoordinator.photoId = photoId;
            break;
        case 'dc':
            GameFlow.staff.defensiveCoordinator.photoId = photoId;
            break;
    }

    // Update the preview
    updatePhotoPreview(currentPhotoSelectType);

    // Close modal
    closePhotoModal();
}

/**
 * Randomize a coach's name
 */
function randomizeCoachName(coachType) {
    const newName = generateRandomCoachName();

    // Update GameFlow staff and input based on coach type
    switch(coachType) {
        case 'ad':
            GameFlow.staff.ad.name = newName;
            document.getElementById('setup-ad-name').value = newName;
            break;
        case 'hc':
            GameFlow.staff.headCoach.name = newName;
            document.getElementById('setup-hc-name').value = newName;
            break;
        case 'oc':
            GameFlow.staff.offensiveCoordinator.name = newName;
            document.getElementById('setup-oc-name').value = newName;
            break;
        case 'dc':
            GameFlow.staff.defensiveCoordinator.name = newName;
            document.getElementById('setup-dc-name').value = newName;
            break;
    }
}

/**
 * Save staff name from input
 */
function saveStaffName(coachType) {
    let inputElement;
    switch(coachType) {
        case 'ad':
            inputElement = document.getElementById('setup-ad-name');
            if (inputElement) GameFlow.staff.ad.name = inputElement.value;
            break;
        case 'hc':
            inputElement = document.getElementById('setup-hc-name');
            if (inputElement) GameFlow.staff.headCoach.name = inputElement.value;
            break;
        case 'oc':
            inputElement = document.getElementById('setup-oc-name');
            if (inputElement) GameFlow.staff.offensiveCoordinator.name = inputElement.value;
            break;
        case 'dc':
            inputElement = document.getElementById('setup-dc-name');
            if (inputElement) GameFlow.staff.defensiveCoordinator.name = inputElement.value;
            break;
    }
}

/**
 * Complete staff setup and start the game
 */
async function completeStaffSetup() {
    // Save all current input values
    saveStaffName('ad');
    saveStaffName('hc');
    saveStaffName('oc');
    saveStaffName('dc');

    // Validate names aren't empty
    if (!GameFlow.staff.ad.name || !GameFlow.staff.ad.name.trim()) {
        alert('Please enter a name for the Athletic Director.');
        return;
    }
    if (!GameFlow.staff.headCoach.name || !GameFlow.staff.headCoach.name.trim()) {
        alert('Please enter a name for the Head Coach.');
        return;
    }

    console.log('Staff setup complete:', GameFlow.staff);

    // Now proceed to start the game
    await startGame();

    // Auto-save after game starts with all setup data
    const slot = getNextAvailableSlot();
    if (saveGame(slot)) {
        currentSaveSlot = slot;
        console.log(`Dynasty auto-saved to slot ${slot}`);
        showSaveConfirmation();
    }
}

/**
 * Start the actual game
 */
async function startGame() {
    if (!GameFlow.selectedSchoolId) {
        alert('Please select a school first!');
        return;
    }

    // Store the FRONTEND ID for UI purposes (logos, display)
    const frontendSchoolId = GameFlow.selectedSchoolId;

    // Find the database school ID for roster/API calls
    const dbSchoolId = await findDatabaseSchoolId(GameFlow.selectedSchoolId);
    console.log('Mapped', frontendSchoolId, '->', dbSchoolId);

    // Update GameState with BOTH IDs
    if (window.GameState) {
        window.GameState.selectedSchoolId = frontendSchoolId;  // Frontend ID for UI
        window.GameState.databaseSchoolId = dbSchoolId;        // Database ID for API
        window.GameState.ad = {
            name: GameFlow.staff.ad.name,
            photoId: GameFlow.staff.ad.photoId
        };
        window.GameState.coach = {
            name: GameFlow.staff.headCoach.name,
            photoId: GameFlow.staff.headCoach.photoId,
            offensiveCoordinator: {
                name: GameFlow.staff.offensiveCoordinator.name,
                photoId: GameFlow.staff.offensiveCoordinator.photoId
            },
            defensiveCoordinator: {
                name: GameFlow.staff.defensiveCoordinator.name,
                photoId: GameFlow.staff.defensiveCoordinator.photoId
            }
        };
    }

    // Show game container and hide selection screens
    showScreen('game');

    // Initialize the game with the FRONTEND ID (for logos/display)
    if (window.initializeTeamData) {
        window.initializeTeamData(frontendSchoolId);
    }

    // Load roster from database API using DATABASE ID
    await loadRosterFromDatabase(dbSchoolId);

    if (window.updateDashboard) {
        window.updateDashboard();
    }

    // Initialize client-side schedule system
    initializeClientSchedule();

    // Also try API-based schedule (as backup)
    generateSeasonSchedule();

    console.log('Game started with school:', GameFlow.selectedSchoolId);
}

/**
 * Initialize client-side schedule system
 */
function initializeClientSchedule() {
    if (!window.initializeScheduleSystem) {
        console.warn('[GameFlow] Schedule system not loaded');
        return;
    }

    // Get all schools from SchoolDatabase
    const schools = window.SchoolDatabase || [];
    if (schools.length === 0) {
        console.warn('[GameFlow] No schools available for schedule generation');
        return;
    }

    console.log(`[GameFlow] Initializing schedule with ${schools.length} schools`);

    // Initialize the schedule system
    window.initializeScheduleSystem(schools);

    // Sync the current week with GameState
    if (window.ScheduleState && window.GameState) {
        window.ScheduleState.currentWeek = window.GameState.currentWeek || 1;
    }

    console.log('[GameFlow] Client-side schedule system initialized');
}

/**
 * Find the database school ID from a frontend school ID
 */
async function findDatabaseSchoolId(frontendId) {
    const API_BASE = 'http://localhost:3000/api';

    // If already in database format (STATE_CODE), return as-is
    // Pattern: 2 uppercase letters, underscore, 2-6 alphanumeric/special chars
    if (/^[A-Z]{2}_[A-Z0-9&]{2,6}$/.test(frontendId)) {
        return frontendId;
    }

    // Get school info from frontend SchoolDatabase
    const school = window.getSchoolById ? window.getSchoolById(frontendId) : null;
    if (!school) {
        console.warn('School not found in SchoolDatabase:', frontendId);
        return null;
    }

    // Try to find by name search in database
    try {
        const searchName = school.name || school.displayName?.split(' ')[0] || '';
        const state = school.state || '';

        const response = await fetch(`${API_BASE}/schools?state=${state}&search=${encodeURIComponent(searchName)}`);
        if (response.ok) {
            const data = await response.json();
            if (data.schools && data.schools.length > 0) {
                // Find best match
                const match = data.schools.find(s =>
                    s.name.toLowerCase().includes(searchName.toLowerCase()) ||
                    searchName.toLowerCase().includes(s.name.toLowerCase())
                );
                if (match) {
                    console.log(`Mapped ${frontendId} -> ${match.id} (${match.name})`);
                    return match.id;
                }
                // Return first result as fallback
                console.log(`Mapped ${frontendId} -> ${data.schools[0].id} (first match)`);
                return data.schools[0].id;
            }
        }
    } catch (error) {
        console.error('Error finding school:', error);
    }

    // Try direct state_abbr format
    const state = (school.state || '').toUpperCase();
    const namePart = (school.name || '').replace(/[^A-Za-z]/g, '').substring(0, 4).toUpperCase();
    const guessedId = `${state}_${namePart}`;
    console.log(`Guessing school ID: ${guessedId}`);
    return guessedId;
}

/**
 * Load roster from database API
 */
async function loadRosterFromDatabase(schoolId) {
    const API_BASE = 'http://localhost:3000/api';

    // Map frontend school ID to database format if needed
    let dbSchoolId = await findDatabaseSchoolId(schoolId);

    console.log('Loading roster for school:', dbSchoolId);
    if (!dbSchoolId) {
        console.error('Could not find database school ID for:', schoolId);
        // Fallback to generated roster
        if (window.initializeRoster) {
            window.initializeRoster(schoolId, 75);
        }
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/schools/${dbSchoolId}/roster`);
        if (response.ok) {
            const data = await response.json();
            const roster = data.roster || [];

            // Convert to RosterManager format
            const convertedRoster = roster.map(player => ({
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
                    starRating: player.star_rating || calculateStarRatingFromOverall(player.overall),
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
                }
            }));

            // Store in RosterManager
            if (window.RosterManager) {
                window.RosterManager.currentRoster = convertedRoster;
                window.currentRoster = convertedRoster;
                console.log('Stored roster in RosterManager:', window.RosterManager.currentRoster.length, 'players');
            }

            // Also store globally for depth-chart.js
            window.currentRoster = convertedRoster;

            console.log(`Loaded ${convertedRoster.length} players from database`);

            // Refresh depth chart if it's currently displayed
            if (window.renderDepthChart) {
                const depthChartView = document.getElementById('roster-depth-chart-view');
                if (depthChartView && depthChartView.style.display !== 'none') {
                    console.log('Refreshing depth chart with loaded roster');
                    window.renderDepthChart('roster-depth-chart-view');
                }
            }

            return convertedRoster;
        } else {
            console.error('Failed to fetch roster:', response.status);
            // Fallback to generated roster
            if (window.initializeRoster) {
                window.initializeRoster(schoolId, 75);
            }
        }
    } catch (error) {
        console.error('Error loading roster:', error);
        // Fallback to generated roster
        if (window.initializeRoster) {
            window.initializeRoster(schoolId, 75);
        }
    }
}

/**
 * Calculate star rating from overall
 */
function calculateStarRatingFromOverall(overall) {
    if (overall >= 90) return 5;
    if (overall >= 80) return 4;
    if (overall >= 70) return 3;
    if (overall >= 60) return 2;
    return 1;
}

/**
 * Generate season schedule via backend API
 */
async function generateSeasonSchedule() {
    const API_BASE = 'http://localhost:3000/api';
    const seasonYear = window.GameState?.currentSeason || 2024;

    try {
        const response = await fetch(`${API_BASE}/schedules/generate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ season_year: seasonYear })
        });

        if (response.ok) {
            const result = await response.json();
            console.log(`Schedule generated: ${result.games_created} games`);
        }
    } catch (error) {
        console.warn('Could not generate schedule:', error.message);
    }
}

// =============================================
// DROPDOWN POPULATION
// =============================================

/**
 * Populate state dropdown from available schools
 */
function populateStateDropdown() {
    const stateSelect = document.getElementById('select-state');
    if (!stateSelect) return;

    // Get unique states from SchoolDatabase and SchoolLogos
    const states = new Set();

    if (window.SchoolDatabase) {
        window.SchoolDatabase.forEach(school => {
            if (school.state) states.add(school.state);
        });
    }

    if (window.SchoolLogos) {
        window.SchoolLogos.forEach(school => {
            if (school.state) states.add(school.state);
        });
    }

    // Sort states alphabetically
    const sortedStates = Array.from(states).sort();

    // Clear and populate dropdown
    stateSelect.innerHTML = '<option value="">-- Choose a State --</option>';

    sortedStates.forEach(stateCode => {
        const stateName = STATE_NAMES[stateCode] || stateCode;
        const option = document.createElement('option');
        option.value = stateCode;
        option.textContent = `${stateName} (${stateCode})`;
        stateSelect.appendChild(option);
    });
}

/**
 * Populate school dropdown based on selected state and division filter
 */
function populateSchoolDropdown(stateCode, divisionFilter) {
    const schoolSelect = document.getElementById('select-school');
    if (!schoolSelect) return;

    // Enable the dropdown
    schoolSelect.disabled = false;

    // Get schools for this state
    const schools = [];

    // First add schools from full database (have more data)
    if (window.SchoolDatabase) {
        window.SchoolDatabase.forEach(school => {
            if (school.state === stateCode) {
                // Apply division filter if set
                if (divisionFilter && school.division != divisionFilter) {
                    return;
                }
                schools.push({
                    id: school.id,
                    name: school.name,
                    mascot: school.mascot,
                    fullName: `${school.name} ${school.mascot}`,
                    city: school.city,
                    state: school.state,
                    division: school.division,
                    overall: school.overall,
                    prestige: school.prestige,
                    tradition: school.tradition,
                    attributes: school.attributes,
                    history: school.history,
                    section: school.section,
                    league: school.league,
                    logoUrl: school.logoUrl,
                    tags: school.tags,
                    rivalries: school.rivalries,
                    fromDatabase: true
                });
            }
        });
    }

    // Then add schools from logos list that aren't already in database
    if (window.SchoolLogos) {
        window.SchoolLogos.forEach(school => {
            if (school.state === stateCode) {
                // Check if already added from database
                const exists = schools.some(s =>
                    s.name.toLowerCase() === school.school.toLowerCase()
                );

                if (!exists) {
                    // Estimate overall and division from rank
                    const estimatedOverall = Math.max(75, 99 - school.rank);
                    const estimatedDivision = school.rank <= 10 ? '1' : school.rank <= 25 ? '2' : '3';
                    const estimatedPrestige = Math.max(60, 98 - school.rank);

                    // Apply division filter if set
                    if (divisionFilter && estimatedDivision != divisionFilter) {
                        return;
                    }

                    schools.push({
                        id: `${stateCode.toLowerCase()}_${school.city.toLowerCase().replace(/\s+/g, '_')}_${school.school.toLowerCase().replace(/\s+/g, '_')}`,
                        name: school.school,
                        mascot: school.mascot,
                        fullName: `${school.school} ${school.mascot}`,
                        city: school.city,
                        state: stateCode,
                        division: estimatedDivision,
                        overall: estimatedOverall,
                        prestige: estimatedPrestige,
                        tradition: Math.max(50, 90 - school.rank),
                        logoUrl: school.logoUrl,
                        fromLogos: true
                    });
                }
            }
        });
    }

    // Sort by name
    schools.sort((a, b) => a.name.localeCompare(b.name));

    // Populate dropdown
    if (schools.length === 0) {
        schoolSelect.innerHTML = '<option value="">-- No schools match filters --</option>';
    } else {
        schoolSelect.innerHTML = '<option value="">-- Choose a School --</option>';

        schools.forEach(school => {
            const option = document.createElement('option');
            option.value = school.id;
            const divLabel = school.division ? ` [D${school.division}]` : '';
            option.textContent = `${school.fullName} (${school.city})${divLabel}`;
            option.dataset.school = JSON.stringify(school);
            schoolSelect.appendChild(option);
        });
    }

    // Reset school preview
    hideSchoolPreview();
    GameFlow.selectedSchoolId = null;
    updateBeginButton();
}

/**
 * Select a random school from all available schools
 */
function selectRandomSchool() {
    // Collect all schools
    const allSchools = [];

    if (window.SchoolDatabase) {
        window.SchoolDatabase.forEach(school => {
            allSchools.push({
                id: school.id,
                name: school.name,
                mascot: school.mascot,
                fullName: `${school.name} ${school.mascot}`,
                city: school.city,
                state: school.state,
                division: school.division,
                overall: school.overall,
                prestige: school.prestige,
                tradition: school.tradition,
                attributes: school.attributes,
                history: school.history,
                section: school.section,
                league: school.league,
                logoUrl: school.logoUrl,
                tags: school.tags,
                rivalries: school.rivalries,
                fromDatabase: true
            });
        });
    }

    if (window.SchoolLogos) {
        window.SchoolLogos.forEach(school => {
            const exists = allSchools.some(s =>
                s.name.toLowerCase() === school.school.toLowerCase() && s.state === school.state
            );

            if (!exists) {
                const estimatedOverall = Math.max(75, 99 - school.rank);
                allSchools.push({
                    id: `${school.state.toLowerCase()}_${school.city.toLowerCase().replace(/\s+/g, '_')}_${school.school.toLowerCase().replace(/\s+/g, '_')}`,
                    name: school.school,
                    mascot: school.mascot,
                    fullName: `${school.school} ${school.mascot}`,
                    city: school.city,
                    state: school.state,
                    division: school.rank <= 10 ? '1' : school.rank <= 25 ? '2' : '3',
                    overall: estimatedOverall,
                    prestige: Math.max(60, 98 - school.rank),
                    tradition: Math.max(50, 90 - school.rank),
                    logoUrl: school.logoUrl,
                    fromLogos: true
                });
            }
        });
    }

    if (allSchools.length === 0) {
        alert('No schools available!');
        return;
    }

    // Pick a random school
    const randomIndex = Math.floor(Math.random() * allSchools.length);
    const randomSchool = allSchools[randomIndex];

    // Update the dropdowns to reflect the selection
    const stateSelect = document.getElementById('select-state');
    const divisionSelect = document.getElementById('select-division');

    if (stateSelect) {
        stateSelect.value = randomSchool.state;
        GameFlow.selectedState = randomSchool.state;
    }
    if (divisionSelect) {
        divisionSelect.value = '';
        GameFlow.selectedDivision = null;
    }

    // Populate schools for that state
    populateSchoolDropdown(randomSchool.state, null);

    // Select the random school in dropdown
    const schoolSelect = document.getElementById('select-school');
    if (schoolSelect) {
        schoolSelect.value = randomSchool.id;
    }

    // Show preview
    showSchoolPreview(randomSchool.id);

    console.log('Random school selected:', randomSchool.fullName);
}

/**
 * Show school preview when school is selected
 */
function showSchoolPreview(schoolId) {
    const preview = document.getElementById('school-preview');
    if (!preview) return;

    // Get school data
    let school = null;

    // First try full database
    if (window.getSchoolById) {
        school = window.getSchoolById(schoolId);
    }

    // If not found, get from dropdown data
    if (!school) {
        const schoolSelect = document.getElementById('select-school');
        const selectedOption = schoolSelect.querySelector(`option[value="${schoolId}"]`);
        if (selectedOption && selectedOption.dataset.school) {
            school = JSON.parse(selectedOption.dataset.school);
        }
    }

    if (!school) {
        hideSchoolPreview();
        return;
    }

    // Update preview elements
    const logoEl = document.getElementById('preview-logo');
    const nameEl = document.getElementById('preview-name');
    const locationEl = document.getElementById('preview-location');
    const leagueEl = document.getElementById('preview-league');
    const overallEl = document.getElementById('preview-overall');
    const offenseEl = document.getElementById('preview-offense');
    const defenseEl = document.getElementById('preview-defense');
    const boostersEl = document.getElementById('preview-boosters');
    const prestigeEl = document.getElementById('preview-prestige');
    const divisionEl = document.getElementById('preview-division');
    const titlesEl = document.getElementById('preview-titles');
    const tagsEl = document.getElementById('preview-tags');

    // Logo
    if (logoEl) {
        const logoUrl = school.logoUrl || (window.getSchoolLogo ? window.getSchoolLogo(school.name) : null);
        if (logoUrl) {
            logoEl.innerHTML = `<img src="${logoUrl}" alt="${school.mascot}">`;
        } else {
            logoEl.innerHTML = `<i class="fas fa-school" style="font-size: 32px; color: var(--text-muted);"></i>`;
        }
    }

    // Name
    if (nameEl) {
        nameEl.textContent = school.fullName || `${school.name} ${school.mascot}`;
    }

    // Location
    if (locationEl) {
        locationEl.textContent = `${school.city}, ${school.state}`;
    }

    // League
    if (leagueEl) {
        leagueEl.textContent = school.section && school.league
            ? `${school.section} • ${school.league}`
            : school.section || school.league || 'High School Football';
    }

    // Use overall from school data or calculate from attributes
    const overall = school.overall || Math.round(((school.attributes?.offense || 70) + (school.attributes?.defense || 70)) / 2);

    // Estimate offense/defense from overall if not provided
    const offense = school.attributes?.offense || Math.round(overall * 0.95 + Math.random() * 10 - 5);
    const defense = school.attributes?.defense || Math.round(overall * 0.95 + Math.random() * 10 - 5);

    // Boosters correlate with prestige/tradition
    const boosters = school.attributes?.boosters || Math.min(99, Math.round((school.prestige || 70) * 0.8 + (school.tradition || 70) * 0.2));

    // Primary Stats
    if (overallEl) overallEl.textContent = overall;
    if (offenseEl) offenseEl.textContent = Math.min(99, Math.max(50, offense));
    if (defenseEl) defenseEl.textContent = Math.min(99, Math.max(50, defense));
    if (boostersEl) boostersEl.textContent = Math.min(99, Math.max(30, boosters));

    // Secondary Stats
    if (divisionEl) divisionEl.textContent = school.division ? `D${school.division}` : '--';
    if (prestigeEl) prestigeEl.textContent = school.prestige || '--';
    if (titlesEl) titlesEl.textContent = school.history?.stateChampionships || '0';

    // Tags
    if (tagsEl && school.tags) {
        tagsEl.innerHTML = school.tags.map(tag => {
            const tagClass = ['powerhouse', 'historic', 'rising'].includes(tag) ? tag : '';
            return `<span class="school-tag ${tagClass}">${tag.replace(/_/g, ' ')}</span>`;
        }).join('');
    } else if (tagsEl) {
        tagsEl.innerHTML = '';
    }

    // Show preview
    preview.classList.add('active');

    // Update state
    GameFlow.selectedSchoolId = schoolId;
    updateBeginButton();
}

/**
 * Hide school preview
 */
function hideSchoolPreview() {
    const preview = document.getElementById('school-preview');
    if (preview) {
        preview.classList.remove('active');
    }
}

/**
 * Update the Begin Dynasty button state
 */
function updateBeginButton() {
    const btn = document.getElementById('btn-begin');
    if (btn) {
        if (GameFlow.selectedSchoolId) {
            btn.classList.add('ready');
        } else {
            btn.classList.remove('ready');
        }
    }
}

// =============================================
// EVENT LISTENERS
// =============================================

/**
 * Initialize game flow event listeners
 */
function initGameFlow() {
    // Title screen - Start button
    const startBtn = document.getElementById('btn-start');
    if (startBtn) {
        startBtn.addEventListener('click', goToSelection);
    }

    // Selection screen - Back button
    const backBtn = document.getElementById('btn-back');
    if (backBtn) {
        backBtn.addEventListener('click', goToTitle);
    }

    // Selection screen - Begin button (now goes to staff setup first)
    const beginBtn = document.getElementById('btn-begin');
    if (beginBtn) {
        beginBtn.addEventListener('click', goToStaffSetup);
    }

    // Staff setup screen - Back button
    const staffBackBtn = document.getElementById('btn-back-to-selection');
    if (staffBackBtn) {
        staffBackBtn.addEventListener('click', goToSelection);
    }

    // Staff setup screen - Continue button
    const staffContinueBtn = document.getElementById('btn-confirm-staff');
    if (staffContinueBtn) {
        staffContinueBtn.addEventListener('click', completeStaffSetup);
    }

    // Staff setup - Random name buttons
    const randomAdBtn = document.getElementById('btn-random-ad-name');
    if (randomAdBtn) {
        randomAdBtn.addEventListener('click', () => randomizeCoachName('ad'));
    }

    const randomHcBtn = document.getElementById('btn-random-hc-name');
    if (randomHcBtn) {
        randomHcBtn.addEventListener('click', () => randomizeCoachName('hc'));
    }

    const randomOcBtn = document.getElementById('btn-random-oc-name');
    if (randomOcBtn) {
        randomOcBtn.addEventListener('click', () => randomizeCoachName('oc'));
    }

    const randomDcBtn = document.getElementById('btn-random-dc-name');
    if (randomDcBtn) {
        randomDcBtn.addEventListener('click', () => randomizeCoachName('dc'));
    }

    const randomAcBtn = document.getElementById('btn-random-ac-name');
    if (randomAcBtn) {
        randomAcBtn.addEventListener('click', () => randomizeCoachName('ac'));
    }

    // State dropdown
    const stateSelect = document.getElementById('select-state');
    if (stateSelect) {
        stateSelect.addEventListener('change', (e) => {
            const stateCode = e.target.value;
            GameFlow.selectedState = stateCode;

            if (stateCode) {
                populateSchoolDropdown(stateCode, GameFlow.selectedDivision);
            } else {
                // Reset school dropdown
                const schoolSelect = document.getElementById('select-school');
                if (schoolSelect) {
                    schoolSelect.innerHTML = '<option value="">-- Choose a State First --</option>';
                    schoolSelect.disabled = true;
                }
                hideSchoolPreview();
                GameFlow.selectedSchoolId = null;
                updateBeginButton();
            }
        });
    }

    // Division dropdown
    const divisionSelect = document.getElementById('select-division');
    if (divisionSelect) {
        divisionSelect.addEventListener('change', (e) => {
            const division = e.target.value;
            GameFlow.selectedDivision = division || null;

            // Re-populate schools with new filter
            if (GameFlow.selectedState) {
                populateSchoolDropdown(GameFlow.selectedState, GameFlow.selectedDivision);
            }
        });
    }

    // Random school button
    const randomBtn = document.getElementById('btn-random');
    if (randomBtn) {
        randomBtn.addEventListener('click', selectRandomSchool);
    }

    // School dropdown
    const schoolSelect = document.getElementById('select-school');
    if (schoolSelect) {
        schoolSelect.addEventListener('change', (e) => {
            const schoolId = e.target.value;
            if (schoolId) {
                showSchoolPreview(schoolId);
            } else {
                hideSchoolPreview();
                GameFlow.selectedSchoolId = null;
                updateBeginButton();
            }
        });
    }

    // Load Game button - shows the load game screen
    const loadGameBtn = document.getElementById('btn-load-game');
    if (loadGameBtn) {
        loadGameBtn.addEventListener('click', showLoadGameScreen);
    }

    // Initialize settings buttons
    initSettingsButtons();

    // Check for saved game and show/hide continue button
    updateContinueButton();

    console.log('Game flow initialized');
}

/**
 * Initialize settings button handlers
 */
function initSettingsButtons() {
    // Handle all setting option groups
    const settingGroups = document.querySelectorAll('.setting-options');
    settingGroups.forEach(group => {
        const buttons = group.querySelectorAll('.setting-btn');
        const settingId = group.id.replace('setting-', '');

        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active from siblings
                buttons.forEach(b => b.classList.remove('active'));
                // Add active to clicked
                btn.classList.add('active');
                // Update GameFlow settings
                GameFlow.settings[settingId] = btn.dataset.value;
                console.log(`Setting ${settingId} = ${btn.dataset.value}`);
            });
        });
    });

    // Handle dynamic mode checkbox
    const dynamicCheckbox = document.getElementById('setting-dynamic');
    if (dynamicCheckbox) {
        dynamicCheckbox.addEventListener('change', (e) => {
            GameFlow.settings.dynamicMode = e.target.checked;
            console.log(`Dynamic mode = ${e.target.checked}`);

            // If dynamic mode is on, force finances to poor
            if (e.target.checked) {
                const financesGroup = document.getElementById('setting-finances');
                if (financesGroup) {
                    const buttons = financesGroup.querySelectorAll('.setting-btn');
                    buttons.forEach(b => b.classList.remove('active'));
                    const poorBtn = financesGroup.querySelector('[data-value="poor"]');
                    if (poorBtn) {
                        poorBtn.classList.add('active');
                        GameFlow.settings.finances = 'poor';
                    }
                }
            }
        });
    }
}

/**
 * Update the title screen buttons based on saved game existence
 */
function updateContinueButton() {
    const loadGameBtn = document.getElementById('btn-load-game');

    // Show/hide load game button based on whether any saves exist
    if (loadGameBtn) {
        loadGameBtn.style.display = hasSavedGame() ? 'inline-flex' : 'none';
    }

    // Update version display
    const versionEl = document.getElementById('game-version');
    if (versionEl) {
        versionEl.textContent = `v${GAME_VERSION}`;
    }

    // Update save/load UI if it exists
    updateSaveLoadUI();
}

/**
 * Show the Load Game screen with save slots
 */
function showLoadGameScreen() {
    showScreen('load-game-screen');
    populateLoadGameScreen();
}

/**
 * Populate the Load Game screen with save slots
 */
function populateLoadGameScreen() {
    const savesList = document.getElementById('load-saves-list');
    if (!savesList) return;

    const saves = getAllSaves();
    savesList.innerHTML = '';

    saves.forEach(save => {
        const slotDiv = document.createElement('div');
        slotDiv.className = 'save-slot';

        if (save.data) {
            const teamName = save.data.schoolData?.fullName || save.data.gameState?.team?.displayName || 'Unknown Team';
            const logoUrl = save.data.schoolData?.logoUrl || '';
            const week = save.data.gameState?.currentWeek || 1;
            const season = save.data.gameState?.currentSeason || 1;
            const record = save.data.gameState?.teamStats?.wins !== undefined
                ? `${save.data.gameState.teamStats.wins}-${save.data.gameState.teamStats.losses}`
                : '0-0';
            const date = new Date(save.data.timestamp).toLocaleDateString();
            const time = new Date(save.data.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
            const version = save.data.version || '0.1';

            slotDiv.innerHTML = `
                <div class="save-slot-info">
                    ${logoUrl ? `<img src="${logoUrl}" alt="" class="save-logo">` : '<i class="fas fa-football-ball save-logo-icon"></i>'}
                    <div class="save-details">
                        <span class="save-team">${teamName}</span>
                        <span class="save-meta">Season ${season} • Week ${week} • Record: ${record}</span>
                        <span class="save-date">${date} at ${time} • v${version}</span>
                    </div>
                </div>
                <div class="save-slot-actions">
                    <button class="btn-load" onclick="continueGame(${save.slot});">
                        <i class="fas fa-play"></i> Load Dynasty
                    </button>
                    <button class="btn-delete" onclick="if(confirmDeleteSave(${save.slot})) populateLoadGameScreen();">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            slotDiv.classList.add('has-save');
        } else {
            slotDiv.innerHTML = `
                <div class="save-slot-info">
                    <i class="fas fa-save save-logo-icon empty"></i>
                    <div class="save-details">
                        <span class="save-team empty">Empty Slot</span>
                        <span class="save-meta">No dynasty saved</span>
                    </div>
                </div>
                <div class="save-slot-actions">
                    <button class="btn-new" onclick="goToSelection(); currentSaveSlot = ${save.slot};">
                        <i class="fas fa-plus"></i> New Dynasty
                    </button>
                </div>
            `;
            slotDiv.classList.add('empty-slot');
        }

        savesList.appendChild(slotDiv);
    });
}

// =============================================
// IN-GAME SAVE SYSTEM
// =============================================

/**
 * Show the in-game save modal
 */
function showSaveGameModal() {
    let modal = document.getElementById('save-game-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'save-game-modal';
        modal.className = 'game-modal';
        modal.innerHTML = `
            <div class="modal-overlay" onclick="hideSaveGameModal()"></div>
            <div class="modal-content save-modal-content">
                <div class="modal-header">
                    <h2><i class="fas fa-save"></i> Save Dynasty</h2>
                    <button class="modal-close" onclick="hideSaveGameModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <p class="save-modal-info">Choose a save slot for your dynasty:</p>
                    <div id="save-slots-list" class="saves-list">
                        <!-- Populated dynamically -->
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }

    // Populate save slots
    const slotsList = document.getElementById('save-slots-list');
    const saves = getAllSaves();
    slotsList.innerHTML = '';

    saves.forEach(save => {
        const slotDiv = document.createElement('div');
        slotDiv.className = 'save-slot save-slot-selectable';

        if (save.data) {
            const teamName = save.data.schoolData?.fullName || save.data.gameState?.team?.displayName || 'Unknown Team';
            const logoUrl = save.data.schoolData?.logoUrl || '';
            const week = save.data.gameState?.currentWeek || 1;
            const season = save.data.gameState?.currentSeason || 1;
            const date = new Date(save.data.timestamp).toLocaleDateString();
            const time = new Date(save.data.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});

            // Check if this is the current game's slot
            const isCurrentSlot = save.slot === currentSaveSlot;

            slotDiv.innerHTML = `
                <div class="save-slot-info">
                    ${logoUrl ? `<img src="${logoUrl}" alt="" class="save-logo">` : '<i class="fas fa-football-ball save-logo-icon"></i>'}
                    <div class="save-details">
                        <span class="save-team">${teamName} ${isCurrentSlot ? '<span class="current-badge">Current</span>' : ''}</span>
                        <span class="save-meta">Season ${season} • Week ${week}</span>
                        <span class="save-date">${date} at ${time}</span>
                    </div>
                </div>
                <div class="save-slot-actions">
                    <button class="btn-save-overwrite" onclick="confirmSaveToSlot(${save.slot});">
                        <i class="fas fa-save"></i> ${isCurrentSlot ? 'Save' : 'Overwrite'}
                    </button>
                </div>
            `;
            slotDiv.classList.add('has-save');
        } else {
            slotDiv.innerHTML = `
                <div class="save-slot-info">
                    <i class="fas fa-save save-logo-icon empty"></i>
                    <div class="save-details">
                        <span class="save-team empty">Empty Slot</span>
                        <span class="save-meta">Available</span>
                    </div>
                </div>
                <div class="save-slot-actions">
                    <button class="btn-save-new" onclick="saveToSlot(${save.slot});">
                        <i class="fas fa-save"></i> Save Here
                    </button>
                </div>
            `;
            slotDiv.classList.add('empty-slot');
        }

        slotsList.appendChild(slotDiv);
    });

    modal.classList.add('active');
}

/**
 * Hide the save game modal
 */
function hideSaveGameModal() {
    const modal = document.getElementById('save-game-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

/**
 * Confirm overwriting an existing save
 */
function confirmSaveToSlot(slot) {
    const saveData = loadGame(slot);

    // If it's the current slot, just save without confirmation
    if (slot === currentSaveSlot) {
        saveToSlot(slot);
        return;
    }

    const teamName = saveData?.schoolData?.fullName || saveData?.gameState?.team?.displayName || 'Unknown Team';

    if (confirm(`This will overwrite your "${teamName}" dynasty. Are you sure?`)) {
        saveToSlot(slot);
    }
}

/**
 * Save game to a specific slot
 */
function saveToSlot(slot) {
    if (saveGame(slot)) {
        currentSaveSlot = slot;
        hideSaveGameModal();
        showSaveConfirmation();
    } else {
        alert('Failed to save game. Please try again.');
    }
}

/**
 * Show save confirmation toast
 */
function showSaveConfirmation() {
    let toast = document.getElementById('save-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'save-toast';
        toast.className = 'save-toast';
        document.body.appendChild(toast);
    }

    const teamName = window.GameState?.team?.displayName || 'Dynasty';
    toast.innerHTML = `<i class="fas fa-check-circle"></i> ${teamName} saved successfully!`;
    toast.classList.add('active');

    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initGameFlow);

// =============================================
// EXPORTS
// =============================================

window.GAME_VERSION = GAME_VERSION;
window.VERSION_DATE = VERSION_DATE;
window.GameFlow = GameFlow;
window.currentSaveSlot = currentSaveSlot;
window.showScreen = showScreen;
window.goToTitle = goToTitle;
window.goToSelection = goToSelection;
window.goToStaffSetup = goToStaffSetup;
window.startGame = startGame;
window.saveGame = saveGame;
window.loadGame = loadGame;
window.continueGame = continueGame;
window.hasSavedGame = hasSavedGame;
window.getAllSaves = getAllSaves;
window.getMostRecentSave = getMostRecentSave;
window.getNextAvailableSlot = getNextAvailableSlot;
window.deleteSavedGame = deleteSavedGame;
window.confirmDeleteSave = confirmDeleteSave;
window.updateSaveLoadUI = updateSaveLoadUI;
window.showLoadGameScreen = showLoadGameScreen;
window.populateLoadGameScreen = populateLoadGameScreen;
window.showSaveGameModal = showSaveGameModal;
window.hideSaveGameModal = hideSaveGameModal;
window.confirmSaveToSlot = confirmSaveToSlot;
window.saveToSlot = saveToSlot;
window.showSaveConfirmation = showSaveConfirmation;
// Staff setup exports
window.updateStaffSetupScreen = updateStaffSetupScreen;
window.openPhotoModal = openPhotoModal;
window.closePhotoModal = closePhotoModal;
window.selectPhotoFromModal = selectPhotoFromModal;
window.updatePhotoPreview = updatePhotoPreview;
window.randomizeCoachName = randomizeCoachName;
window.saveStaffName = saveStaffName;
window.completeStaffSetup = completeStaffSetup;
window.getCoachPhotoPath = getCoachPhotoPath;
window.generateCoachAttributes = generateCoachAttributes;
window.COACH_PHOTO_OPTIONS = COACH_PHOTO_OPTIONS;
window.updateCoachAttributesDisplay = updateCoachAttributesDisplay;
window.getOverallColorClass = getOverallColorClass;
window.getAttrColorClass = getAttrColorClass;
