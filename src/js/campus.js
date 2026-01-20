/**
 * High School Football Sim - Campus Screen
 * Modular composited campus with inspector panel
 */

// =============================================
// CAMPUS MANIFEST (Embedded for file:// compatibility)
// =============================================

const CampusManifest = {
    canvas: { w: 1920, h: 1080 },
    facilities: [
        {
            id: "stadium",
            name: "Football Stadium",
            icon: "fas fa-futbol",
            z: 60,
            anchor: { x: 860, y: 560 },
            size: { w: 920, h: 480 },
            badgePoint: { x: 1320, y: 640 },
            focusPoint: { x: 1320, y: 760 },
            hotspot: {
                polygon: [
                    [1020, 660], [1160, 600], [1420, 600], [1605, 685],
                    [1605, 850], [1450, 950], [1180, 950], [1020, 855]
                ]
            },
            hasSublayers: true,
            effects: [
                { type: "positive", icon: "fas fa-ticket-alt", text: "Ticket revenue" },
                { type: "positive", icon: "fas fa-users", text: "Recruiting appeal" },
                { type: "neutral", icon: "fas fa-broadcast-tower", text: "Media coverage" }
            ]
        },
        {
            id: "practice_fields",
            name: "Practice Fields",
            icon: "fas fa-flag",
            z: 40,
            anchor: { x: 90, y: 600 },
            size: { w: 760, h: 390 },
            badgePoint: { x: 420, y: 640 },
            focusPoint: { x: 470, y: 780 },
            hotspot: {
                polygon: [
                    [140, 700], [250, 640], [720, 640], [820, 710],
                    [820, 920], [700, 965], [240, 965], [140, 910]
                ]
            },
            effects: [
                { type: "positive", icon: "fas fa-running", text: "Player development" },
                { type: "positive", icon: "fas fa-shield-alt", text: "Injury prevention" }
            ]
        },
        {
            id: "weight_room",
            name: "Weight Room",
            icon: "fas fa-dumbbell",
            z: 55,
            anchor: { x: 270, y: 410 },
            size: { w: 360, h: 230 },
            badgePoint: { x: 390, y: 420 },
            focusPoint: { x: 450, y: 520 },
            hotspot: {
                polygon: [
                    [300, 455], [410, 420], [575, 420], [620, 460],
                    [620, 590], [560, 625], [360, 625], [300, 585]
                ]
            },
            effects: [
                { type: "positive", icon: "fas fa-fist-raised", text: "Strength gains" },
                { type: "positive", icon: "fas fa-heartbeat", text: "Conditioning" }
            ]
        },
        {
            id: "locker_room",
            name: "Locker Room",
            icon: "fas fa-door-open",
            z: 58,
            anchor: { x: 720, y: 640 },
            size: { w: 340, h: 230 },
            badgePoint: { x: 840, y: 650 },
            focusPoint: { x: 890, y: 760 },
            hotspot: {
                polygon: [
                    [760, 680], [860, 650], [1020, 650], [1065, 690],
                    [1065, 825], [1005, 860], [810, 860], [760, 820]
                ]
            },
            effects: [
                { type: "positive", icon: "fas fa-heart", text: "Team morale" },
                { type: "positive", icon: "fas fa-medal", text: "Player pride" }
            ]
        },
        {
            id: "film_room",
            name: "Film Room",
            icon: "fas fa-video",
            z: 57,
            anchor: { x: 675, y: 470 },
            size: { w: 310, h: 190 },
            badgePoint: { x: 760, y: 470 },
            focusPoint: { x: 820, y: 560 },
            hotspot: {
                polygon: [
                    [700, 500], [790, 475], [930, 475], [970, 510],
                    [970, 610], [915, 640], [740, 640], [700, 610]
                ]
            },
            effects: [
                { type: "positive", icon: "fas fa-brain", text: "Game preparation" },
                { type: "positive", icon: "fas fa-chess", text: "Strategy development" }
            ]
        },
        {
            id: "track_recovery",
            name: "Track / Recovery",
            icon: "fas fa-heartbeat",
            z: 45,
            anchor: { x: 1230, y: 300 },
            size: { w: 620, h: 320 },
            badgePoint: { x: 1540, y: 320 },
            focusPoint: { x: 1540, y: 450 },
            hotspot: {
                polygon: [
                    [1280, 360], [1400, 320], [1745, 320], [1840, 380],
                    [1840, 525], [1710, 600], [1385, 600], [1280, 535]
                ]
            },
            effects: [
                { type: "positive", icon: "fas fa-band-aid", text: "Injury recovery" },
                { type: "positive", icon: "fas fa-bolt", text: "Speed training" }
            ]
        },
        {
            id: "campus_general",
            name: "School Campus",
            icon: "fas fa-school",
            z: 25,
            anchor: { x: 220, y: 110 },
            size: { w: 980, h: 320 },
            badgePoint: { x: 520, y: 140 },
            focusPoint: { x: 710, y: 260 },
            hotspot: {
                polygon: [
                    [260, 170], [380, 125], [1080, 125], [1160, 190],
                    [1160, 320], [1040, 385], [360, 385], [260, 320]
                ]
            },
            effects: [
                { type: "positive", icon: "fas fa-graduation-cap", text: "Academic support" },
                { type: "neutral", icon: "fas fa-building", text: "School prestige" }
            ]
        }
    ],
    globalFocusPoints: {
        overview: { x: 960, y: 540 },
        gameday: { x: 1320, y: 760 },
        trainingDistrict: { x: 470, y: 780 },
        academicsDistrict: { x: 710, y: 260 }
    }
};

// =============================================
// CAMPUS STATE
// =============================================

const CampusState = {
    selectedFacility: null,
    debugMode: false,
    facilities: {
        stadium: {
            level: 1,           // All facilities start at Level 1 (Tier 1)
            condition: 75,
            underConstruction: false,
            maintenanceLevel: 1, // 0=deferred, 1=standard, 2=aggressive
            custom: {
                fieldSurface: "grass",
                crowdLevel: 1,
                bandLevel: 1
            }
        },
        practice_fields: {
            level: 1,
            condition: 75,
            underConstruction: false,
            maintenanceLevel: 1
        },
        weight_room: {
            level: 1,
            condition: 75,
            underConstruction: false,
            maintenanceLevel: 1
        },
        locker_room: {
            level: 1,
            condition: 75,
            underConstruction: false,
            maintenanceLevel: 1
        },
        film_room: {
            level: 1,
            condition: 75,
            underConstruction: false,
            maintenanceLevel: 1
        },
        track_recovery: {
            level: 1,
            condition: 75,
            underConstruction: false,
            maintenanceLevel: 1
        },
        campus_general: {
            level: 1,
            condition: 75,
            underConstruction: false,
            maintenanceLevel: 1
        }
    }
};

// =============================================
// UTILITY FUNCTIONS
// =============================================

/**
 * Convert level (1-10) to visual tier (1-5)
 */
function levelToTier(level) {
    return Math.ceil(level / 2);
}

/**
 * Get condition stage from condition value (0-100)
 */
function getConditionStage(condition) {
    if (condition >= 85) return { stage: 'clean', label: 'Excellent', class: 'good' };
    if (condition >= 70) return { stage: 'light', label: 'Good', class: 'good' };
    if (condition >= 50) return { stage: 'visible', label: 'Fair', class: 'fair' };
    if (condition >= 30) return { stage: 'degraded', label: 'Poor', class: 'poor' };
    return { stage: 'critical', label: 'Critical', class: 'critical' };
}

/**
 * Generate CSS filter string based on condition
 */
function conditionToFilter(condition) {
    const t = (100 - condition) / 100; // 0..1 wear intensity
    const brightness = 1 - 0.18 * t;
    const saturate = 1 - 0.35 * t;
    const contrast = 1 - 0.10 * t;
    return `brightness(${brightness.toFixed(2)}) saturate(${saturate.toFixed(2)}) contrast(${contrast.toFixed(2)})`;
}

/**
 * Get wear overlay opacity based on condition
 */
function getWearOpacity(condition) {
    if (condition >= 85) return 0;
    if (condition >= 70) return 0.2;
    if (condition >= 50) return 0.45;
    if (condition >= 30) return 0.7;
    return 1.0;
}

/**
 * Convert polygon points to SVG path string
 */
function polygonToPath(polygon) {
    return polygon.map((point, i) => {
        return `${i === 0 ? 'M' : 'L'}${point[0]},${point[1]}`;
    }).join(' ') + ' Z';
}

/**
 * Calculate average campus condition
 */
function getAverageCampusCondition() {
    const facilities = Object.values(CampusState.facilities);
    const total = facilities.reduce((sum, f) => sum + f.condition, 0);
    return Math.round(total / facilities.length);
}

/**
 * Calculate weekly maintenance cost
 */
function getMaintenanceCost(facilityId) {
    const facility = CampusState.facilities[facilityId];
    const baseCost = facility.level * 200;
    const multipliers = [0.5, 1.0, 1.5]; // deferred, standard, aggressive
    return baseCost * multipliers[facility.maintenanceLevel];
}

/**
 * Get total weekly maintenance budget
 */
function getTotalMaintenanceBudget() {
    return Object.keys(CampusState.facilities).reduce((total, id) => {
        return total + getMaintenanceCost(id);
    }, 0);
}

// =============================================
// RENDER FUNCTIONS
// =============================================

/**
 * Initialize the campus screen
 */
function initCampus() {
    console.log('Campus: Initializing...');

    // Set team logo background
    updateCampusTeamLogo();

    renderHotspots();
    renderBadges();
    updateHUD();
    bindCampusEvents();

    // Apply initial condition filters (placeholder until we have assets)
    applyConditionEffects();

    console.log('Campus: Initialization complete');
}

/**
 * Update the team logo background on the campus
 */
function updateCampusTeamLogo() {
    const logoImg = document.getElementById('campus-team-logo');
    if (!logoImg) return;

    // Get logo URL from GameState
    if (window.GameState && window.GameState.team && window.GameState.team.logoUrl) {
        logoImg.src = window.GameState.team.logoUrl;
        logoImg.style.display = 'block';
        console.log('[Campus] Team logo set:', window.GameState.team.logoUrl);
    } else {
        // Hide the logo if none available
        logoImg.style.display = 'none';
        console.log('[Campus] No team logo available');
    }
}

/**
 * Render SVG hotspots for all facilities
 */
function renderHotspots() {
    const hotspotsEl = document.getElementById('hotspots');
    if (!hotspotsEl) return;

    // Clear existing
    hotspotsEl.innerHTML = '';

    // Add hotspot for each facility
    CampusManifest.facilities.forEach(facility => {
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', polygonToPath(facility.hotspot.polygon));
        path.setAttribute('class', 'hotspot');
        path.setAttribute('data-facility', facility.id);

        // Add alert class if critical
        const state = CampusState.facilities[facility.id];
        if (state && state.condition < 30) {
            path.classList.add('alert');
        }

        hotspotsEl.appendChild(path);
    });
}

/**
 * Render facility badges on the campus
 */
function renderBadges() {
    const badgesEl = document.getElementById('uiBadges');
    if (!badgesEl) return;

    // Clear existing
    badgesEl.innerHTML = '';

    const stageEl = document.getElementById('campusStage');
    if (!stageEl) return;

    const stageRect = stageEl.getBoundingClientRect();
    const scaleX = stageRect.width / CampusManifest.canvas.w;
    const scaleY = stageRect.height / CampusManifest.canvas.h;

    CampusManifest.facilities.forEach(facility => {
        const state = CampusState.facilities[facility.id];
        if (!state) return;

        const conditionInfo = getConditionStage(state.condition);
        const tier = levelToTier(state.level);

        const badge = document.createElement('div');
        badge.className = 'facility-badge';
        badge.setAttribute('data-facility', facility.id);
        badge.style.left = `${(facility.badgePoint.x / CampusManifest.canvas.w) * 100}%`;
        badge.style.top = `${(facility.badgePoint.y / CampusManifest.canvas.h) * 100}%`;

        badge.innerHTML = `
            <span class="tier-indicator">T${tier}</span>
            <span>${facility.name}</span>
            <span class="condition-dot ${conditionInfo.class}"></span>
            ${state.condition < 30 ? '<i class="fas fa-exclamation-triangle alert-icon"></i>' : ''}
        `;

        badgesEl.appendChild(badge);
    });
}

/**
 * Update the HUD with current stats
 */
function updateHUD() {
    // Treasury
    const treasuryEl = document.getElementById('hud-treasury');
    if (treasuryEl && window.GameState) {
        treasuryEl.textContent = formatCurrency(window.GameState.finances.balance);
    }

    // Maintenance Budget
    const budgetEl = document.getElementById('hud-maintenance');
    if (budgetEl) {
        budgetEl.textContent = formatCurrency(getTotalMaintenanceBudget()) + '/wk';
    }

    // Average Condition
    const conditionEl = document.getElementById('hud-condition');
    if (conditionEl) {
        const avgCondition = getAverageCampusCondition();
        const conditionInfo = getConditionStage(avgCondition);
        conditionEl.textContent = `${avgCondition}%`;
        conditionEl.className = `hud-value condition-${conditionInfo.class}`;
    }

    // Prestige
    const prestigeEl = document.getElementById('hud-prestige');
    if (prestigeEl && window.GameState) {
        prestigeEl.textContent = window.GameState.team.prestige;
    }
}

/**
 * Apply condition-based visual effects to facilities
 * (Placeholder - will apply to actual facility layers when assets exist)
 */
function applyConditionEffects() {
    // This will apply CSS filters to facility layers based on condition
    // For now, we'll just log the intended effects
    Object.entries(CampusState.facilities).forEach(([id, state]) => {
        const filter = conditionToFilter(state.condition);
        const wearOpacity = getWearOpacity(state.condition);
        console.log(`Campus: ${id} - filter: ${filter}, wearOpacity: ${wearOpacity}`);
    });
}

/**
 * Select a facility and show in inspector
 */
function selectFacility(facilityId) {
    // Update state
    CampusState.selectedFacility = facilityId;

    // Update hotspot styling
    document.querySelectorAll('#hotspots .hotspot').forEach(el => {
        el.classList.remove('selected');
        if (el.dataset.facility === facilityId) {
            el.classList.add('selected');
        }
    });

    // Update badge styling
    document.querySelectorAll('.facility-badge').forEach(el => {
        el.classList.remove('selected');
        if (el.dataset.facility === facilityId) {
            el.classList.add('selected');
        }
    });

    // Update inspector
    updateInspector(facilityId);
}

/**
 * Deselect current facility
 */
function deselectFacility() {
    CampusState.selectedFacility = null;

    document.querySelectorAll('#hotspots .hotspot').forEach(el => {
        el.classList.remove('selected');
    });

    document.querySelectorAll('.facility-badge').forEach(el => {
        el.classList.remove('selected');
    });

    // Show empty state in inspector
    const emptyEl = document.querySelector('.inspector-empty');
    const contentEl = document.querySelector('.inspector-content');

    if (emptyEl) emptyEl.style.display = 'flex';
    if (contentEl) contentEl.classList.remove('active');
}

/**
 * Update inspector panel with facility details
 */
function updateInspector(facilityId) {
    const manifest = CampusManifest.facilities.find(f => f.id === facilityId);
    const state = CampusState.facilities[facilityId];

    if (!manifest || !state) return;

    // Hide empty state, show content
    const emptyEl = document.querySelector('.inspector-empty');
    const contentEl = document.querySelector('.inspector-content');

    if (emptyEl) emptyEl.style.display = 'none';
    if (contentEl) contentEl.classList.add('active');

    // Update header
    const iconEl = document.querySelector('.inspector-icon');
    const titleEl = document.querySelector('.inspector-title');
    const tierEl = document.querySelector('.inspector-tier');
    const conditionEl = document.querySelector('.inspector-condition');

    if (iconEl) iconEl.innerHTML = `<i class="${manifest.icon}"></i>`;
    if (titleEl) titleEl.textContent = manifest.name;
    if (tierEl) tierEl.textContent = `Tier ${levelToTier(state.level)} (Lvl ${state.level})`;

    const conditionInfo = getConditionStage(state.condition);
    if (conditionEl) {
        conditionEl.innerHTML = `
            <span class="condition-dot ${conditionInfo.class}"></span>
            ${state.condition}% ${conditionInfo.label}
        `;
    }

    // Update stadium preview (stadium only)
    updateStadiumPreview(facilityId);

    // Update film room preview (film room only)
    updateFilmRoomPreview(facilityId);

    // Update campus preview (campus only)
    updateCampusPreview(facilityId);

    // Update locker room preview (locker room only)
    updateLockerRoomPreview(facilityId);

    // Update weight room preview (weight room only)
    updateWeightRoomPreview(facilityId);

    // Update track/recovery preview (track_recovery only)
    updateTrackRecoveryPreview(facilityId);

    // Update practice fields preview (practice_fields only)
    updatePracticeFieldsPreview(facilityId);

    // Update effects
    const effectsEl = document.querySelector('.effects-chips');
    if (effectsEl && manifest.effects) {
        effectsEl.innerHTML = manifest.effects.map(effect => `
            <div class="effect-chip ${effect.type}">
                <i class="${effect.icon}"></i>
                ${effect.text}
            </div>
        `).join('');
    }

    // Update maintenance slider
    const maintenanceSlider = document.getElementById('maintenance-slider');
    const maintenanceCost = document.getElementById('maintenance-cost');

    if (maintenanceSlider) {
        maintenanceSlider.value = state.maintenanceLevel;
    }
    if (maintenanceCost) {
        maintenanceCost.textContent = formatCurrency(getMaintenanceCost(facilityId)) + '/wk';
    }

    // Update upgrade section
    updateUpgradeSection(facilityId);

    // Show/hide customization section (stadium only)
    const customSection = document.getElementById('customization-section');
    if (customSection) {
        customSection.style.display = facilityId === 'stadium' ? 'block' : 'none';
    }

    // Update history trend
    updateHistoryTrend(facilityId);
}

/**
 * Update stadium preview image based on tier and region
 */
function updateStadiumPreview(facilityId) {
    const previewSection = document.getElementById('stadium-preview-section');
    const previewImg = document.getElementById('stadium-preview-img');
    const regionBadge = document.getElementById('stadium-region-badge');

    if (!previewSection || !previewImg || !regionBadge) return;

    // Only show for stadium
    if (facilityId !== 'stadium') {
        previewSection.style.display = 'none';
        return;
    }

    previewSection.style.display = 'block';

    // Get stadium tier from level
    const state = CampusState.facilities.stadium;
    const tier = levelToTier(state.level);

    // Get team region from GameState (or default)
    let region = 'default';
    let regionName = 'Standard';
    let teamState = 'TX'; // Default to Texas

    if (window.GameState && window.GameState.team) {
        teamState = window.GameState.team.state || 'TX';
    }

    // Use STADIUM_CONFIG to get the region if available
    let asset = 'stadium-tier2-d.png'; // Default fallback

    if (window.STADIUM_CONFIG) {
        region = window.STADIUM_CONFIG.getRegion(teamState);
        const regionData = window.STADIUM_CONFIG.regions[region];
        if (regionData) {
            regionName = regionData.name;
        }

        // Get the stadium asset
        asset = window.STADIUM_CONFIG.getStadiumAsset(tier, teamState);
    } else {
        // Fallback if STADIUM_CONFIG not loaded
        const assetMap = {
            1: 'stadium-tier1-a.png',
            2: 'stadium-tier2-d.png',
            3: 'stadium-tier3-b.png',
            4: 'stadium-tier4.png',
            5: 'stadium-tier5-a.png'
        };
        asset = assetMap[tier] || assetMap[2];
    }

    // Set the image source
    previewImg.src = `assets/stadiums/${asset}`;
    previewImg.alt = `Tier ${tier} ${regionName} Stadium`;

    // Add error handler for missing images
    previewImg.onerror = function() {
        console.warn(`Stadium image not found: assets/stadiums/${asset}`);
        // Try a placeholder or hide the preview
        this.style.display = 'none';
        previewSection.innerHTML = `
            <div style="padding: 40px; text-align: center; color: var(--text-muted);">
                <i class="fas fa-image" style="font-size: 48px; margin-bottom: 12px; opacity: 0.3;"></i>
                <p>Stadium image not found</p>
                <small style="opacity: 0.6;">Expected: assets/stadiums/${asset}</small>
            </div>
        `;
    };

    // Show image if it loads successfully
    previewImg.onload = function() {
        this.style.display = 'block';
    };

    // Update region badge
    regionBadge.textContent = regionName;
    regionBadge.className = `stadium-region-badge ${region}`;

    // Apply condition-based filter to the preview image
    const condition = state.condition;
    previewImg.style.filter = conditionToFilter(condition);
}

/**
 * Update film room preview image based on tier
 */
function updateFilmRoomPreview(facilityId) {
    const previewSection = document.getElementById('filmroom-preview-section');
    const previewImg = document.getElementById('filmroom-preview-img');
    const tierBadge = document.getElementById('filmroom-tier-badge');
    const bonusList = document.getElementById('filmroom-bonuses');

    if (!previewSection || !previewImg) return;

    // Only show for film_room
    if (facilityId !== 'film_room') {
        previewSection.style.display = 'none';
        return;
    }

    previewSection.style.display = 'block';

    // Get film room tier from level
    const state = CampusState.facilities.film_room;
    const tier = levelToTier(state.level);

    // Use FILMROOM_CONFIG to get the asset if available
    if (window.FILMROOM_CONFIG) {
        const info = window.FILMROOM_CONFIG.getFilmRoomInfo(state.level);
        previewImg.src = info.assetPath;
        previewImg.alt = `Tier ${tier} ${info.tierName} Film Room`;

        // Update tier badge
        if (tierBadge) {
            tierBadge.textContent = info.tierName;
            tierBadge.className = `filmroom-tier-badge tier-${tier}`;
        }

        // Update bonuses list
        if (bonusList) {
            const bonuses = info.bonuses;
            const descriptions = window.FILMROOM_CONFIG.bonusDescriptions;

            bonusList.innerHTML = Object.entries(bonuses)
                .filter(([key, value]) => value !== 0)
                .slice(0, 4) // Show top 4 bonuses
                .map(([key, value]) => {
                    const desc = descriptions[key];
                    const valueClass = value > 0 ? 'positive' : 'negative';
                    const valueStr = value > 0 ? `+${value}%` : `${value}%`;
                    return `
                        <div class="filmroom-bonus ${valueClass}">
                            <i class="${desc?.icon || 'fas fa-chart-line'}"></i>
                            <span class="bonus-name">${desc?.name || key}</span>
                            <span class="bonus-value">${valueStr}</span>
                        </div>
                    `;
                }).join('');
        }
    } else {
        // Fallback if FILMROOM_CONFIG not loaded
        previewImg.src = `assets/filmroom/filmroom-tier${tier}.png`;
        previewImg.alt = `Tier ${tier} Film Room`;
    }

    // Add error handler for missing images
    previewImg.onerror = function() {
        console.warn(`Film room image not found: ${this.src}`);
        this.style.display = 'none';
    };

    previewImg.onload = function() {
        this.style.display = 'block';
    };

    // Apply condition-based filter
    previewImg.style.filter = conditionToFilter(state.condition);
}

/**
 * Update campus preview image based on tier
 */
function updateCampusPreview(facilityId) {
    const previewSection = document.getElementById('campus-preview-section');
    const previewImg = document.getElementById('campus-preview-img');
    const tierBadge = document.getElementById('campus-tier-badge');
    const bonusList = document.getElementById('campus-bonuses');

    if (!previewSection || !previewImg) return;

    // Only show for campus_general
    if (facilityId !== 'campus_general') {
        previewSection.style.display = 'none';
        return;
    }

    previewSection.style.display = 'block';

    // Get campus tier from level
    const state = CampusState.facilities.campus_general;
    const tier = levelToTier(state.level);

    // Use CAMPUS_CONFIG to get the asset if available
    if (window.CAMPUS_CONFIG) {
        const info = window.CAMPUS_CONFIG.getCampusInfo(state.level);
        previewImg.src = info.assetPath;
        previewImg.alt = `Tier ${tier} ${info.tierName} Campus`;

        // Update tier badge
        if (tierBadge) {
            tierBadge.textContent = info.tierName;
            tierBadge.className = `campus-tier-badge tier-${tier}`;
        }

        // Update bonuses list - show key bonuses
        if (bonusList) {
            const bonuses = info.bonuses;
            const keyBonuses = [
                { key: 'recruitingAppeal', name: 'Recruiting', icon: 'fas fa-user-plus' },
                { key: 'coachAttraction', name: 'Coaches', icon: 'fas fa-user-tie' },
                { key: 'boosterEngagement', name: 'Boosters', icon: 'fas fa-hand-holding-usd' },
                { key: 'mediaExposure', name: 'Exposure', icon: 'fas fa-tv' }
            ];

            bonusList.innerHTML = keyBonuses.map(({ key, name, icon }) => {
                const value = bonuses[key];
                const valueClass = value > 0 ? 'positive' : value < 0 ? 'negative' : 'neutral';
                const valueStr = value > 0 ? `+${value}%` : value < 0 ? `${value}%` : '0%';
                return `
                    <div class="campus-bonus ${valueClass}">
                        <i class="${icon}"></i>
                        <span class="bonus-name">${name}</span>
                        <span class="bonus-value">${valueStr}</span>
                    </div>
                `;
            }).join('');
        }
    } else {
        // Fallback if CAMPUS_CONFIG not loaded
        previewImg.src = `assets/campus/campus-tier${tier}.png`;
        previewImg.alt = `Tier ${tier} Campus`;
    }

    // Add error handler for missing images
    previewImg.onerror = function() {
        console.warn(`Campus image not found: ${this.src}`);
        this.style.display = 'none';
    };

    previewImg.onload = function() {
        this.style.display = 'block';
    };

    // Apply condition-based filter
    previewImg.style.filter = conditionToFilter(state.condition);
}

/**
 * Update locker room preview image based on tier
 */
function updateLockerRoomPreview(facilityId) {
    const previewSection = document.getElementById('locker-room-preview-section');
    const previewImg = document.getElementById('locker-room-preview-img');
    const tierBadge = document.getElementById('locker-room-tier-badge');
    const bonusList = document.getElementById('locker-room-bonuses');

    if (!previewSection || !previewImg) return;

    // Only show for locker_room
    if (facilityId !== 'locker_room') {
        previewSection.style.display = 'none';
        return;
    }

    previewSection.style.display = 'block';

    // Get locker room tier from level
    const state = CampusState.facilities.locker_room;
    const tier = levelToTier(state.level);

    // Use LOCKER_ROOM_CONFIG to get the asset if available
    if (window.LOCKER_ROOM_CONFIG) {
        const info = window.LOCKER_ROOM_CONFIG.getLockerRoomInfo(state.level);
        previewImg.src = info.assetPath;
        previewImg.alt = `Tier ${tier} ${info.tierName} Locker Room`;

        // Update tier badge
        if (tierBadge) {
            tierBadge.textContent = info.tierName;
            tierBadge.className = `locker-room-tier-badge tier-${tier}`;
        }

        // Update bonuses list - show key bonuses
        if (bonusList) {
            const bonuses = info.bonuses;
            const keyBonuses = [
                { key: 'teamMorale', name: 'Morale', icon: 'fas fa-heart' },
                { key: 'teamChemistry', name: 'Chemistry', icon: 'fas fa-users' },
                { key: 'halftimeRecovery', name: 'Recovery', icon: 'fas fa-battery-half' },
                { key: 'recruitImpression', name: 'Recruiting', icon: 'fas fa-star' }
            ];

            bonusList.innerHTML = keyBonuses.map(({ key, name, icon }) => {
                const value = bonuses[key];
                const valueClass = value > 0 ? 'positive' : value < 0 ? 'negative' : 'neutral';
                const valueStr = value > 0 ? `+${value}%` : value < 0 ? `${value}%` : '0%';
                return `
                    <div class="locker-room-bonus ${valueClass}">
                        <i class="${icon}"></i>
                        <span class="bonus-name">${name}</span>
                        <span class="bonus-value">${valueStr}</span>
                    </div>
                `;
            }).join('');
        }
    } else {
        // Fallback if LOCKER_ROOM_CONFIG not loaded
        previewImg.src = `assets/locker-room/locker-room-tier${tier}.png`;
        previewImg.alt = `Tier ${tier} Locker Room`;
    }

    // Add error handler for missing images
    previewImg.onerror = function() {
        console.warn(`Locker room image not found: ${this.src}`);
        this.style.display = 'none';
    };

    previewImg.onload = function() {
        this.style.display = 'block';
    };

    // Apply condition-based filter
    previewImg.style.filter = conditionToFilter(state.condition);
}

/**
 * Update weight room preview image based on tier
 */
function updateWeightRoomPreview(facilityId) {
    const previewSection = document.getElementById('weight-room-preview-section');
    const previewImg = document.getElementById('weight-room-preview-img');
    const tierBadge = document.getElementById('weight-room-tier-badge');
    const bonusList = document.getElementById('weight-room-bonuses');

    if (!previewSection || !previewImg) return;

    // Only show for weight_room
    if (facilityId !== 'weight_room') {
        previewSection.style.display = 'none';
        return;
    }

    previewSection.style.display = 'block';

    // Get weight room tier from level
    const state = CampusState.facilities.weight_room;
    const tier = levelToTier(state.level);

    // Use WEIGHT_ROOM_CONFIG to get the asset if available
    if (window.WEIGHT_ROOM_CONFIG) {
        const info = window.WEIGHT_ROOM_CONFIG.getWeightRoomInfo(state.level);
        previewImg.src = info.assetPath;
        previewImg.alt = `Tier ${tier} ${info.tierName} Weight Room`;

        // Update tier badge
        if (tierBadge) {
            tierBadge.textContent = info.tierName;
            tierBadge.className = `weight-room-tier-badge tier-${tier}`;
        }

        // Update bonuses list - show key bonuses
        if (bonusList) {
            const bonuses = info.bonuses;
            const keyBonuses = [
                { key: 'strengthDev', name: 'Strength', icon: 'fas fa-dumbbell' },
                { key: 'conditioningDev', name: 'Conditioning', icon: 'fas fa-heartbeat' },
                { key: 'injuryPrevention', name: 'Injury Prev', icon: 'fas fa-shield-alt' },
                { key: 'offseasonGains', name: 'Off-Season', icon: 'fas fa-calendar-alt' }
            ];

            bonusList.innerHTML = keyBonuses.map(({ key, name, icon }) => {
                const value = bonuses[key];
                const valueClass = value > 0 ? 'positive' : value < 0 ? 'negative' : 'neutral';
                const valueStr = value > 0 ? `+${value}%` : value < 0 ? `${value}%` : '0%';
                return `
                    <div class="weight-room-bonus ${valueClass}">
                        <i class="${icon}"></i>
                        <span class="bonus-name">${name}</span>
                        <span class="bonus-value">${valueStr}</span>
                    </div>
                `;
            }).join('');
        }
    } else {
        // Fallback if WEIGHT_ROOM_CONFIG not loaded
        previewImg.src = `assets/weight-room/weight-room-tier${tier}.png`;
        previewImg.alt = `Tier ${tier} Weight Room`;
    }

    // Add error handler for missing images
    previewImg.onerror = function() {
        console.warn(`Weight room image not found: ${this.src}`);
        this.style.display = 'none';
    };

    previewImg.onload = function() {
        this.style.display = 'block';
    };

    // Apply condition-based filter
    previewImg.style.filter = conditionToFilter(state.condition);
}

/**
 * Update track/recovery preview image based on tier
 */
function updateTrackRecoveryPreview(facilityId) {
    const previewSection = document.getElementById('track-recovery-preview-section');
    const previewImg = document.getElementById('track-recovery-preview-img');
    const tierBadge = document.getElementById('track-recovery-tier-badge');
    const bonusList = document.getElementById('track-recovery-bonuses');

    if (!previewSection || !previewImg) return;

    // Only show for track_recovery
    if (facilityId !== 'track_recovery') {
        previewSection.style.display = 'none';
        return;
    }

    previewSection.style.display = 'block';

    // Get track/recovery tier from level
    const state = CampusState.facilities.track_recovery;
    const tier = levelToTier(state.level);

    // Use TRACK_RECOVERY_CONFIG to get the asset if available
    if (window.TRACK_RECOVERY_CONFIG) {
        const info = window.TRACK_RECOVERY_CONFIG.getTrackRecoveryInfo(state.level);
        previewImg.src = info.assetPath;
        previewImg.alt = `Tier ${tier} ${info.tierName} Track / Recovery`;

        // Update tier badge
        if (tierBadge) {
            tierBadge.textContent = info.tierName;
            tierBadge.className = `track-recovery-tier-badge tier-${tier}`;
        }

        // Update bonuses list - show key bonuses
        if (bonusList) {
            const bonuses = info.bonuses;
            const keyBonuses = [
                { key: 'injuryRecovery', name: 'Recovery', icon: 'fas fa-band-aid' },
                { key: 'fatigueRecovery', name: 'Fatigue', icon: 'fas fa-battery-half' },
                { key: 'speedDev', name: 'Speed', icon: 'fas fa-bolt' },
                { key: 'availability', name: 'Availability', icon: 'fas fa-user-check' }
            ];

            bonusList.innerHTML = keyBonuses.map(({ key, name, icon }) => {
                const value = bonuses[key];
                const valueClass = value > 0 ? 'positive' : value < 0 ? 'negative' : 'neutral';
                const valueStr = value > 0 ? `+${value}%` : value < 0 ? `${value}%` : '0%';
                return `
                    <div class="track-recovery-bonus ${valueClass}">
                        <i class="${icon}"></i>
                        <span class="bonus-name">${name}</span>
                        <span class="bonus-value">${valueStr}</span>
                    </div>
                `;
            }).join('');
        }
    } else {
        // Fallback if TRACK_RECOVERY_CONFIG not loaded
        previewImg.src = `assets/track-recovery/track-recovery-tier${tier}.png`;
        previewImg.alt = `Tier ${tier} Track / Recovery`;
    }

    // Add error handler for missing images
    previewImg.onerror = function() {
        console.warn(`Track/Recovery image not found: ${this.src}`);
        this.style.display = 'none';
    };

    previewImg.onload = function() {
        this.style.display = 'block';
    };

    // Apply condition-based filter
    previewImg.style.filter = conditionToFilter(state.condition);
}

/**
 * Update practice fields preview image based on tier
 */
function updatePracticeFieldsPreview(facilityId) {
    const previewSection = document.getElementById('practice-fields-preview-section');
    const previewImg = document.getElementById('practice-fields-preview-img');
    const tierBadge = document.getElementById('practice-fields-tier-badge');
    const bonusList = document.getElementById('practice-fields-bonuses');

    if (!previewSection || !previewImg) return;

    // Only show for practice_fields
    if (facilityId !== 'practice_fields') {
        previewSection.style.display = 'none';
        return;
    }

    previewSection.style.display = 'block';

    // Get practice fields tier from level
    const state = CampusState.facilities.practice_fields;
    const tier = levelToTier(state.level);

    // Use PRACTICE_FIELDS_CONFIG to get the asset if available
    if (window.PRACTICE_FIELDS_CONFIG) {
        const info = window.PRACTICE_FIELDS_CONFIG.getPracticeFieldsInfo(state.level);
        previewImg.src = info.assetPath;
        previewImg.alt = `Tier ${tier} ${info.tierName} Practice Fields`;

        // Update tier badge
        if (tierBadge) {
            tierBadge.textContent = info.tierName;
            tierBadge.className = `practice-fields-tier-badge tier-${tier}`;
        }

        // Update bonuses list - show key bonuses
        if (bonusList) {
            const bonuses = info.bonuses;
            const keyBonuses = [
                { key: 'playerDev', name: 'Development', icon: 'fas fa-chart-line' },
                { key: 'practiceEfficiency', name: 'Efficiency', icon: 'fas fa-bullseye' },
                { key: 'practiceInjuryPrev', name: 'Safety', icon: 'fas fa-shield-alt' },
                { key: 'schemeInstall', name: 'Schemes', icon: 'fas fa-book-open' }
            ];

            bonusList.innerHTML = keyBonuses.map(({ key, name, icon }) => {
                const value = bonuses[key];
                const valueClass = value > 0 ? 'positive' : value < 0 ? 'negative' : 'neutral';
                const valueStr = value > 0 ? `+${value}%` : value < 0 ? `${value}%` : '0%';
                return `
                    <div class="practice-fields-bonus ${valueClass}">
                        <i class="${icon}"></i>
                        <span class="bonus-name">${name}</span>
                        <span class="bonus-value">${valueStr}</span>
                    </div>
                `;
            }).join('');
        }
    } else {
        // Fallback if PRACTICE_FIELDS_CONFIG not loaded
        previewImg.src = `assets/practice-fields/practice-fields-tier${tier}.png`;
        previewImg.alt = `Tier ${tier} Practice Fields`;
    }

    // Add error handler for missing images
    previewImg.onerror = function() {
        console.warn(`Practice fields image not found: ${this.src}`);
        this.style.display = 'none';
    };

    previewImg.onload = function() {
        this.style.display = 'block';
    };

    // Apply condition-based filter
    previewImg.style.filter = conditionToFilter(state.condition);
}

/**
 * Update upgrade section for selected facility
 */
function updateUpgradeSection(facilityId) {
    const state = CampusState.facilities[facilityId];
    if (!state) return;

    const currentTier = levelToTier(state.level);
    const nextLevel = state.level + 1;
    const nextTier = levelToTier(nextLevel);

    const upgradeTitleEl = document.querySelector('.upgrade-title');
    const upgradeCostEl = document.querySelector('.upgrade-cost');
    const upgradeDescEl = document.querySelector('.upgrade-description');
    const upgradeBtnEl = document.querySelector('.upgrade-btn');

    if (state.level >= 10) {
        // Max level
        if (upgradeTitleEl) upgradeTitleEl.textContent = 'Max Level';
        if (upgradeCostEl) upgradeCostEl.textContent = '';
        if (upgradeDescEl) upgradeDescEl.textContent = 'This facility is fully upgraded.';
        if (upgradeBtnEl) {
            upgradeBtnEl.textContent = 'Fully Upgraded';
            upgradeBtnEl.disabled = true;
        }
    } else {
        const cost = nextLevel * 25000; // Simple cost formula
        const tierChange = nextTier > currentTier;

        if (upgradeTitleEl) {
            upgradeTitleEl.textContent = tierChange
                ? `Upgrade to Tier ${nextTier}`
                : `Upgrade to Level ${nextLevel}`;
        }
        if (upgradeCostEl) upgradeCostEl.textContent = formatCurrency(cost);
        if (upgradeDescEl) {
            upgradeDescEl.textContent = tierChange
                ? `Major upgrade! New visual appearance and improved bonuses.`
                : `Incremental improvement to facility performance.`;
        }
        if (upgradeBtnEl) {
            const canAfford = window.GameState && window.GameState.finances.balance >= cost;
            upgradeBtnEl.textContent = canAfford ? 'Start Upgrade' : 'Insufficient Funds';
            upgradeBtnEl.disabled = !canAfford || state.underConstruction;
        }
    }
}

/**
 * Update history trend visualization
 */
function updateHistoryTrend(facilityId) {
    const trendEl = document.querySelector('.history-trend');
    if (!trendEl) return;

    // Generate mock historical data (would come from save state)
    const history = [];
    const currentCondition = CampusState.facilities[facilityId].condition;

    for (let i = 0; i < 12; i++) {
        // Simulate some historical variation
        const variance = Math.random() * 20 - 10;
        history.push(Math.max(0, Math.min(100, currentCondition + variance)));
    }

    trendEl.innerHTML = history.map(value => {
        const height = value * 0.5; // Scale to 50px max
        let colorClass = 'high';
        if (value < 50) colorClass = 'low';
        else if (value < 70) colorClass = 'medium';

        return `<div class="trend-bar ${colorClass}" style="height: ${height}px"></div>`;
    }).join('');
}

// =============================================
// EVENT HANDLERS
// =============================================

/**
 * Bind all campus event listeners
 */
function bindCampusEvents() {
    // Hotspot clicks
    document.getElementById('hotspots')?.addEventListener('click', (e) => {
        const hotspot = e.target.closest('.hotspot');
        if (hotspot) {
            const facilityId = hotspot.dataset.facility;
            selectFacility(facilityId);
        }
    });

    // Badge clicks
    document.getElementById('uiBadges')?.addEventListener('click', (e) => {
        const badge = e.target.closest('.facility-badge');
        if (badge) {
            const facilityId = badge.dataset.facility;
            selectFacility(facilityId);
        }
    });

    // Inspector close button
    document.querySelector('.inspector-close')?.addEventListener('click', () => {
        deselectFacility();
    });

    // Maintenance slider
    document.getElementById('maintenance-slider')?.addEventListener('input', (e) => {
        const facilityId = CampusState.selectedFacility;
        if (facilityId) {
            CampusState.facilities[facilityId].maintenanceLevel = parseInt(e.target.value);
            const costEl = document.getElementById('maintenance-cost');
            if (costEl) {
                costEl.textContent = formatCurrency(getMaintenanceCost(facilityId)) + '/wk';
            }
            updateHUD();
        }
    });

    // Upgrade button
    document.querySelector('.upgrade-btn')?.addEventListener('click', () => {
        const facilityId = CampusState.selectedFacility;
        if (facilityId) {
            startUpgrade(facilityId);
        }
    });

    // Stadium customization options
    document.querySelectorAll('.custom-option').forEach(option => {
        option.addEventListener('click', () => {
            const group = option.closest('.customization-grid');
            group?.querySelectorAll('.custom-option').forEach(o => o.classList.remove('selected'));
            option.classList.add('selected');

            // Update state
            const customType = option.dataset.type;
            const customValue = option.dataset.value;
            if (customType && CampusState.facilities.stadium.custom) {
                CampusState.facilities.stadium.custom[customType] = customValue;
            }
        });
    });

    // Debug mode toggle (Ctrl+Shift+D)
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.shiftKey && e.key === 'D') {
            toggleDebugMode();
        }
    });

    // Click outside to deselect
    document.getElementById('campusStage')?.addEventListener('click', (e) => {
        if (e.target.id === 'campusStage' || e.target.classList.contains('campus-layer')) {
            deselectFacility();
        }
    });

    // Window resize - update badge positions
    window.addEventListener('resize', debounce(() => {
        renderBadges();
    }, 250));
}

/**
 * Start facility upgrade
 */
function startUpgrade(facilityId) {
    const state = CampusState.facilities[facilityId];
    if (!state || state.level >= 10 || state.underConstruction) return;

    const cost = (state.level + 1) * 25000;

    if (window.GameState && window.GameState.finances.balance >= cost) {
        window.GameState.finances.balance -= cost;
        state.underConstruction = true;

        // In real implementation, this would queue a construction event
        // For now, just complete instantly for testing
        setTimeout(() => {
            state.level++;
            state.underConstruction = false;
            state.condition = Math.min(100, state.condition + 20); // Upgrades restore some condition

            renderBadges();
            updateHUD();

            if (CampusState.selectedFacility === facilityId) {
                updateInspector(facilityId);
            }

            console.log(`Campus: Upgraded ${facilityId} to level ${state.level}`);
        }, 1000);

        updateInspector(facilityId);
        updateHUD();
    }
}

/**
 * Toggle debug mode
 */
function toggleDebugMode() {
    CampusState.debugMode = !CampusState.debugMode;
    document.querySelector('.campus-page')?.classList.toggle('debug-mode', CampusState.debugMode);

    if (CampusState.debugMode) {
        renderDebugInfo();
    }

    console.log(`Campus: Debug mode ${CampusState.debugMode ? 'enabled' : 'disabled'}`);
}

/**
 * Render debug information
 */
function renderDebugInfo() {
    let debugPanel = document.querySelector('.debug-panel');

    if (!debugPanel) {
        debugPanel = document.createElement('div');
        debugPanel.className = 'debug-panel';
        document.body.appendChild(debugPanel);
    }

    const selected = CampusState.selectedFacility;
    const manifest = selected ? CampusManifest.facilities.find(f => f.id === selected) : null;
    const state = selected ? CampusState.facilities[selected] : null;

    debugPanel.innerHTML = `
        <h4>Debug Mode (Ctrl+Shift+D to toggle)</h4>
        <div class="debug-info"><strong>Canvas:</strong> ${CampusManifest.canvas.w}x${CampusManifest.canvas.h}</div>
        <div class="debug-info"><strong>Selected:</strong> ${selected || 'None'}</div>
        ${manifest ? `
            <div class="debug-info"><strong>Anchor:</strong> ${manifest.anchor.x}, ${manifest.anchor.y}</div>
            <div class="debug-info"><strong>Size:</strong> ${manifest.size.w}x${manifest.size.h}</div>
            <div class="debug-info"><strong>Z-Index:</strong> ${manifest.z}</div>
        ` : ''}
        ${state ? `
            <div class="debug-info"><strong>Level:</strong> ${state.level} (Tier ${levelToTier(state.level)})</div>
            <div class="debug-info"><strong>Condition:</strong> ${state.condition}%</div>
            <div class="debug-info"><strong>Filter:</strong> ${conditionToFilter(state.condition)}</div>
        ` : ''}
    `;
}

/**
 * Debounce utility
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Format currency for display
 */
function formatCurrency(amount) {
    // Use STADIUM_CONFIG formatter if available, otherwise use Intl
    if (window.STADIUM_CONFIG && window.STADIUM_CONFIG.formatCurrency) {
        return window.STADIUM_CONFIG.formatCurrency(amount);
    }
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0
    }).format(amount);
}

// =============================================
// EXPORTS
// =============================================

window.CampusManifest = CampusManifest;
window.CampusState = CampusState;
window.initCampus = initCampus;
window.updateCampusTeamLogo = updateCampusTeamLogo;
window.selectFacility = selectFacility;
window.deselectFacility = deselectFacility;
window.toggleDebugMode = toggleDebugMode;
window.updateStadiumPreview = updateStadiumPreview;
window.updateFilmRoomPreview = updateFilmRoomPreview;
window.updateCampusPreview = updateCampusPreview;
window.updateLockerRoomPreview = updateLockerRoomPreview;
window.updateWeightRoomPreview = updateWeightRoomPreview;
window.updateTrackRecoveryPreview = updateTrackRecoveryPreview;
window.updatePracticeFieldsPreview = updatePracticeFieldsPreview;
