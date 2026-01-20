/**
 * High School Football Sim - Player & Coach Card UI Components
 * Madden/College Football 25 style cards
 * Version 0.2.0
 */

// =============================================
// PLAYER CARD COMPONENT
// =============================================

/**
 * Create a player card HTML element
 * @param {Object} player - Player data object
 * @param {Object} options - Display options
 * @returns {HTMLElement} Card element
 */
function createPlayerCard(player, options = {}) {
    const {
        size = 'full',        // 'full', 'compact', 'mini'
        showStats = true,
        showAttributes = true,
        interactive = true,
        teamColors = null
    } = options;

    const card = document.createElement('div');
    card.className = `player-card player-card--${size}`;
    card.dataset.playerId = player.id;

    if (interactive) {
        card.classList.add('player-card--interactive');
    }

    // Get colors
    const primaryColor = teamColors?.[0] || '#1a1a2e';
    const secondaryColor = teamColors?.[1] || '#16213e';

    // Overall rating color
    const overallColor = getOverallColor(player.header.overall);

    card.innerHTML = `
        <div class="player-card__header" style="background: linear-gradient(135deg, ${primaryColor}, ${secondaryColor})">
            <div class="player-card__position-badge">${player.header.position}</div>
            <div class="player-card__overall" style="background: ${overallColor}">${player.header.overall}</div>
            ${player.header.schoolRecordHolder ? '<div class="player-card__record-badge" title="School Record Holder"><i class="fas fa-crown"></i></div>' : ''}
        </div>

        <div class="player-card__body">
            <div class="player-card__name-section">
                <div class="player-card__archetype">${player.header.archetype}</div>
                <h3 class="player-card__name">${player.header.firstName} ${player.header.lastName}</h3>
                <div class="player-card__class-info">${player.header.class} • ${player.header.height} • ${player.header.weight} lbs</div>
            </div>

            <div class="player-card__ratings">
                <div class="player-card__stars">
                    ${renderStars(player.header.starRating)}
                </div>
                <div class="player-card__grades">
                    <span class="grade grade--potential grade--${getGradeClass(player.header.potential)}" title="Potential">${player.header.potential}</span>
                    <span class="grade grade--durability grade--${getGradeClass(player.header.durability)}" title="Durability">${player.header.durability}</span>
                </div>
            </div>

            ${player.header.nationalRank ? `
            <div class="player-card__rankings">
                <span class="ranking"><i class="fas fa-globe"></i> #${player.header.nationalRank} National</span>
                ${player.header.positionRank ? `<span class="ranking"><i class="fas fa-user"></i> #${player.header.positionRank} ${player.header.position}</span>` : ''}
            </div>
            ` : ''}

            ${showAttributes && size === 'full' ? renderPlayerAttributes(player) : ''}

            ${showStats && player.careerStats ? renderPlayerQuickStats(player) : ''}

            <div class="player-card__footer">
                <span class="player-card__hometown"><i class="fas fa-map-marker-alt"></i> ${player.header.hometown}</span>
            </div>
        </div>
    `;

    if (interactive) {
        card.addEventListener('click', () => openPlayerDetailModal(player));
    }

    return card;
}

/**
 * Render star rating
 */
function renderStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

    let html = '';
    for (let i = 0; i < fullStars; i++) {
        html += '<i class="fas fa-star star--full"></i>';
    }
    if (hasHalf) {
        html += '<i class="fas fa-star-half-alt star--half"></i>';
    }
    for (let i = 0; i < emptyStars; i++) {
        html += '<i class="far fa-star star--empty"></i>';
    }
    return html;
}

/**
 * Get color based on overall rating
 */
function getOverallColor(overall) {
    if (overall >= 90) return '#ffd700'; // Gold - Elite
    if (overall >= 80) return '#9333ea'; // Purple - Star
    if (overall >= 70) return '#2563eb'; // Blue - Starter
    if (overall >= 60) return '#059669'; // Green - Backup
    return '#6b7280'; // Gray - Developmental
}

/**
 * Get grade class for styling
 */
function getGradeClass(grade) {
    if (grade.startsWith('A')) return 'a';
    if (grade.startsWith('B')) return 'b';
    if (grade.startsWith('C')) return 'c';
    if (grade.startsWith('D')) return 'd';
    return 'f';
}

/**
 * Render key attributes for a player based on position
 */
function renderPlayerAttributes(player) {
    const position = player.header.position;
    const attrs = player.attributes;

    // Get key attributes for position
    const keyAttrs = getKeyAttributesForPosition(position, attrs);

    return `
        <div class="player-card__attributes">
            ${keyAttrs.map(attr => `
                <div class="attribute-row">
                    <span class="attribute-name">${attr.name}</span>
                    <div class="attribute-bar-container">
                        <div class="attribute-bar" style="width: ${Math.min(100, attr.value)}%; background: ${getAttributeColor(attr.value)}"></div>
                    </div>
                    <span class="attribute-value ${attr.value >= 100 ? 'attribute-value--elite' : ''}">${attr.value}</span>
                </div>
            `).join('')}
        </div>
    `;
}

/**
 * Get key attributes to display based on position
 */
function getKeyAttributesForPosition(position, attrs) {
    const keyAttrs = [];

    switch (position) {
        case 'QB':
            keyAttrs.push(
                { name: 'Arm Strength', value: attrs.passing?.armStrength || 0 },
                { name: 'Accuracy', value: attrs.passing?.accuracy || 0 },
                { name: 'Speed', value: attrs.athleticism?.speed || 0 },
                { name: 'QB IQ', value: attrs.passing?.quarterbackIQ || 0 },
                { name: 'Throw on Run', value: attrs.passing?.throwOnRun || 0 },
                { name: 'Awareness', value: attrs.intangibles?.awareness || 0 }
            );
            break;

        case 'RB':
            keyAttrs.push(
                { name: 'Speed', value: attrs.athleticism?.speed || 0 },
                { name: 'Acceleration', value: attrs.athleticism?.acceleration || 0 },
                { name: 'Evasion', value: attrs.athleticism?.evasion || 0 },
                { name: 'BC Vision', value: attrs.ballSkills?.ballCarrierVision || 0 },
                { name: 'Catching', value: attrs.ballSkills?.catching || 0 },
                { name: 'Ball Security', value: attrs.ballSkills?.ballSecurity || 0 }
            );
            break;

        case 'WR':
            keyAttrs.push(
                { name: 'Speed', value: attrs.athleticism?.speed || 0 },
                { name: 'Catching', value: attrs.ballSkills?.catching || 0 },
                { name: 'Route Running', value: attrs.ballSkills?.routeRunning || 0 },
                { name: 'Release', value: attrs.ballSkills?.release || 0 },
                { name: 'CIT', value: attrs.ballSkills?.catchInTraffic || 0 },
                { name: 'Jumping', value: attrs.athleticism?.jumping || 0 }
            );
            break;

        case 'TE':
            keyAttrs.push(
                { name: 'Catching', value: attrs.ballSkills?.catching || 0 },
                { name: 'Run Block', value: attrs.blocking?.runBlocking || 0 },
                { name: 'Speed', value: attrs.athleticism?.speed || 0 },
                { name: 'Strength', value: attrs.athleticism?.strength || 0 },
                { name: 'Route Running', value: attrs.ballSkills?.routeRunning || 0 },
                { name: 'Pass Block', value: attrs.blocking?.passBlocking || 0 }
            );
            break;

        case 'OL':
            keyAttrs.push(
                { name: 'Run Block', value: attrs.blocking?.runBlocking || 0 },
                { name: 'Pass Block', value: attrs.blocking?.passBlocking || 0 },
                { name: 'Strength', value: attrs.athleticism?.strength || 0 },
                { name: 'Impact Block', value: attrs.blocking?.impactBlocking || 0 },
                { name: 'Awareness', value: attrs.intangibles?.awareness || 0 },
                { name: 'Stamina', value: attrs.athleticism?.stamina || 0 }
            );
            break;

        case 'DL':
            keyAttrs.push(
                { name: 'Pass Rush', value: attrs.defense?.passRush || 0 },
                { name: 'Block Shed', value: attrs.defense?.blockShedding || 0 },
                { name: 'Strength', value: attrs.athleticism?.strength || 0 },
                { name: 'Tackling', value: attrs.defense?.tackling || 0 },
                { name: 'Speed', value: attrs.athleticism?.speed || 0 },
                { name: 'Power Moves', value: attrs.defense?.powerMoves || 0 }
            );
            break;

        case 'LB':
            keyAttrs.push(
                { name: 'Tackling', value: attrs.defense?.tackling || 0 },
                { name: 'Pursuit', value: attrs.defense?.pursuit || 0 },
                { name: 'Play Rec', value: attrs.defense?.playRecognition || 0 },
                { name: 'Speed', value: attrs.athleticism?.speed || 0 },
                { name: 'Zone Cov', value: attrs.defense?.zoneCoverage || 0 },
                { name: 'Hit Power', value: attrs.defense?.hitPower || 0 }
            );
            break;

        case 'CB':
            keyAttrs.push(
                { name: 'Man Cov', value: attrs.defense?.manCoverage || 0 },
                { name: 'Zone Cov', value: attrs.defense?.zoneCoverage || 0 },
                { name: 'Speed', value: attrs.athleticism?.speed || 0 },
                { name: 'Agility', value: attrs.athleticism?.agility || 0 },
                { name: 'Play Rec', value: attrs.defense?.playRecognition || 0 },
                { name: 'Tackling', value: attrs.defense?.tackling || 0 }
            );
            break;

        case 'S':
            keyAttrs.push(
                { name: 'Zone Cov', value: attrs.defense?.zoneCoverage || 0 },
                { name: 'Tackling', value: attrs.defense?.tackling || 0 },
                { name: 'Hit Power', value: attrs.defense?.hitPower || 0 },
                { name: 'Speed', value: attrs.athleticism?.speed || 0 },
                { name: 'Play Rec', value: attrs.defense?.playRecognition || 0 },
                { name: 'Man Cov', value: attrs.defense?.manCoverage || 0 }
            );
            break;

        case 'K':
            keyAttrs.push(
                { name: 'Kick Power', value: attrs.kickingPunting?.kickPower || 0 },
                { name: 'Kick Acc', value: attrs.kickingPunting?.kickAccuracy || 0 },
                { name: 'Clutch', value: attrs.intangibles?.clutch || 0 },
                { name: 'Awareness', value: attrs.intangibles?.awareness || 0 }
            );
            break;

        case 'P':
            keyAttrs.push(
                { name: 'Punt Power', value: attrs.kickingPunting?.puntPower || 0 },
                { name: 'Punt Acc', value: attrs.kickingPunting?.puntAccuracy || 0 },
                { name: 'Awareness', value: attrs.intangibles?.awareness || 0 },
                { name: 'Clutch', value: attrs.intangibles?.clutch || 0 }
            );
            break;

        default:
            keyAttrs.push(
                { name: 'Speed', value: attrs.athleticism?.speed || 0 },
                { name: 'Strength', value: attrs.athleticism?.strength || 0 },
                { name: 'Awareness', value: attrs.intangibles?.awareness || 0 }
            );
    }

    return keyAttrs.slice(0, 6); // Max 6 attributes
}

/**
 * Get color for attribute value
 */
function getAttributeColor(value) {
    if (value >= 95) return '#ffd700'; // Gold
    if (value >= 85) return '#22c55e'; // Green
    if (value >= 75) return '#3b82f6'; // Blue
    if (value >= 65) return '#f59e0b'; // Orange
    if (value >= 50) return '#ef4444'; // Red
    return '#6b7280'; // Gray
}

/**
 * Render quick stats for player card
 */
function renderPlayerQuickStats(player) {
    const stats = player.careerStats;
    const position = player.header.position;

    let statsHtml = '';

    if (['QB'].includes(position) && stats.passing) {
        statsHtml = `
            <div class="quick-stat"><span class="stat-value">${stats.passing.yards || 0}</span><span class="stat-label">Pass Yds</span></div>
            <div class="quick-stat"><span class="stat-value">${stats.passing.touchdowns || 0}</span><span class="stat-label">Pass TD</span></div>
        `;
    } else if (['RB'].includes(position) && stats.rushing) {
        statsHtml = `
            <div class="quick-stat"><span class="stat-value">${stats.rushing.yards || 0}</span><span class="stat-label">Rush Yds</span></div>
            <div class="quick-stat"><span class="stat-value">${stats.rushing.touchdowns || 0}</span><span class="stat-label">Rush TD</span></div>
        `;
    } else if (['WR', 'TE'].includes(position) && stats.receiving) {
        statsHtml = `
            <div class="quick-stat"><span class="stat-value">${stats.receiving.receptions || 0}</span><span class="stat-label">Rec</span></div>
            <div class="quick-stat"><span class="stat-value">${stats.receiving.yards || 0}</span><span class="stat-label">Rec Yds</span></div>
        `;
    } else if (['DL', 'LB', 'CB', 'S'].includes(position) && stats.defense) {
        statsHtml = `
            <div class="quick-stat"><span class="stat-value">${stats.defense.tackles || 0}</span><span class="stat-label">Tackles</span></div>
            <div class="quick-stat"><span class="stat-value">${stats.defense.sacks || 0}</span><span class="stat-label">Sacks</span></div>
        `;
    }

    if (!statsHtml) return '';

    return `<div class="player-card__quick-stats">${statsHtml}</div>`;
}

/**
 * Open detailed player modal
 */
function openPlayerDetailModal(player) {
    // Create or update modal
    let modal = document.getElementById('player-detail-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'player-detail-modal';
        modal.className = 'detail-modal';
        document.body.appendChild(modal);
    }

    modal.innerHTML = `
        <div class="modal-overlay" onclick="closePlayerDetailModal()"></div>
        <div class="modal-content modal-content--large">
            <button class="modal-close" onclick="closePlayerDetailModal()">
                <i class="fas fa-times"></i>
            </button>

            <div class="player-detail">
                <div class="player-detail__header">
                    <div class="player-detail__overall" style="background: ${getOverallColor(player.header.overall)}">
                        ${player.header.overall}
                    </div>
                    <div class="player-detail__info">
                        <span class="player-detail__position">${player.header.position} • ${player.header.archetype}</span>
                        <h2 class="player-detail__name">${player.header.firstName} ${player.header.lastName}</h2>
                        <div class="player-detail__meta">
                            <span>${player.header.class}</span>
                            <span>${player.header.height}</span>
                            <span>${player.header.weight} lbs</span>
                            <span>${player.header.hometown}</span>
                        </div>
                        <div class="player-detail__ratings">
                            <div class="player-detail__stars">${renderStars(player.header.starRating)}</div>
                            <span class="grade grade--potential grade--${getGradeClass(player.header.potential)}">POT: ${player.header.potential}</span>
                            <span class="grade grade--durability grade--${getGradeClass(player.header.durability)}">DUR: ${player.header.durability}</span>
                        </div>
                    </div>
                </div>

                <div class="player-detail__body">
                    <div class="player-detail__section">
                        <h3>Attributes</h3>
                        ${renderFullAttributes(player)}
                    </div>

                    ${player.seasonStats && Object.keys(player.seasonStats).length > 0 ? `
                    <div class="player-detail__section">
                        <h3>Season Stats</h3>
                        ${renderSeasonStats(player)}
                    </div>
                    ` : ''}

                    ${player.schoolRecords && player.schoolRecords.length > 0 ? `
                    <div class="player-detail__section">
                        <h3>School Records</h3>
                        ${renderSchoolRecords(player)}
                    </div>
                    ` : ''}
                </div>
            </div>
        </div>
    `;

    modal.classList.add('active');
}

function closePlayerDetailModal() {
    const modal = document.getElementById('player-detail-modal');
    if (modal) modal.classList.remove('active');
}

/**
 * Render full attributes in modal
 */
function renderFullAttributes(player) {
    const attrs = player.attributes;
    const categories = [
        { name: 'Athleticism', data: attrs.athleticism },
        { name: 'Ball Skills', data: attrs.ballSkills },
        { name: 'Passing', data: attrs.passing },
        { name: 'Defense', data: attrs.defense },
        { name: 'Blocking', data: attrs.blocking },
        { name: 'Kicking', data: attrs.kickingPunting },
        { name: 'Intangibles', data: attrs.intangibles }
    ];

    return `
        <div class="attributes-grid">
            ${categories.filter(c => c.data && Object.values(c.data).some(v => typeof v === 'number' && v > 30)).map(cat => `
                <div class="attribute-category">
                    <h4>${cat.name}</h4>
                    ${Object.entries(cat.data).filter(([k, v]) => typeof v === 'number').map(([key, value]) => `
                        <div class="attribute-row">
                            <span class="attribute-name">${formatAttributeName(key)}</span>
                            <div class="attribute-bar-container">
                                <div class="attribute-bar" style="width: ${Math.min(100, value)}%; background: ${getAttributeColor(value)}"></div>
                            </div>
                            <span class="attribute-value ${value >= 100 ? 'attribute-value--elite' : ''}">${value}</span>
                        </div>
                    `).join('')}
                </div>
            `).join('')}
        </div>
    `;
}

function formatAttributeName(name) {
    return name.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()).trim();
}

function renderSeasonStats(player) {
    const seasons = Object.entries(player.seasonStats).sort((a, b) => b[0] - a[0]);
    return `
        <div class="season-stats-table">
            ${seasons.map(([year, stats]) => `
                <div class="season-row">
                    <span class="season-year">${year} (${stats.class})</span>
                    <span class="season-games">${stats.gamesPlayed || 0} GP</span>
                    ${renderPositionStats(player.header.position, stats)}
                </div>
            `).join('')}
        </div>
    `;
}

function renderPositionStats(position, stats) {
    if (['QB'].includes(position) && stats.passing) {
        return `<span>${stats.passing.yards} yds, ${stats.passing.touchdowns} TD</span>`;
    }
    if (['RB'].includes(position) && stats.rushing) {
        return `<span>${stats.rushing.yards} yds, ${stats.rushing.touchdowns} TD</span>`;
    }
    if (['WR', 'TE'].includes(position) && stats.receiving) {
        return `<span>${stats.receiving.receptions} rec, ${stats.receiving.yards} yds</span>`;
    }
    return '';
}

function renderSchoolRecords(player) {
    return `
        <ul class="records-list">
            ${player.schoolRecords.map(rec => `
                <li><strong>${rec.record}:</strong> ${rec.value} (${rec.year || rec.years})</li>
            `).join('')}
        </ul>
    `;
}

// =============================================
// COACH CARD COMPONENT
// =============================================

/**
 * Create a coach card HTML element
 */
function createCoachCard(coach, options = {}) {
    const {
        size = 'full',
        showHistory = true,
        interactive = true
    } = options;

    const card = document.createElement('div');
    card.className = `coach-card coach-card--${size}`;
    card.dataset.coachId = coach.id;

    if (interactive) {
        card.classList.add('coach-card--interactive');
    }

    const levelColor = getLevelColor(coach.header.level);
    const record = coach.careerStats.headCoaching.overallRecord;
    const winPct = record.percentage ? (record.percentage * 100).toFixed(1) : '0.0';

    card.innerHTML = `
        <div class="coach-card__header">
            <div class="coach-card__level" style="background: ${levelColor}">
                <span class="level-number">${coach.header.level}</span>
                <span class="level-label">LVL</span>
            </div>
            <div class="coach-card__role-badge">${coach.header.role}</div>
        </div>

        <div class="coach-card__body">
            <div class="coach-card__title">${coach.header.title}</div>
            <h3 class="coach-card__name">${coach.header.firstName} ${coach.header.lastName}</h3>
            <div class="coach-card__meta">Age ${coach.header.age} • ${coach.header.hometown}</div>

            <div class="coach-card__schemes">
                <span class="scheme scheme--offense" title="Offensive Scheme">${coach.header.offensiveScheme}</span>
                <span class="scheme scheme--defense" title="Defensive Scheme">${coach.header.defensiveScheme}</span>
            </div>

            <div class="coach-card__record">
                <div class="record-main">
                    <span class="record-value">${record.wins}-${record.losses}</span>
                    <span class="record-label">Career Record</span>
                </div>
                <div class="record-pct">
                    <span class="pct-value">${winPct}%</span>
                    <span class="pct-label">Win %</span>
                </div>
            </div>

            <div class="coach-card__trophies">
                ${coach.careerStats.headCoaching.stateChampionships > 0 ? `
                    <div class="trophy trophy--state" title="State Championships">
                        <i class="fas fa-trophy"></i>
                        <span>${coach.careerStats.headCoaching.stateChampionships}</span>
                    </div>
                ` : ''}
                ${coach.careerStats.headCoaching.leagueChampionships > 0 ? `
                    <div class="trophy trophy--league" title="League Championships">
                        <i class="fas fa-medal"></i>
                        <span>${coach.careerStats.headCoaching.leagueChampionships}</span>
                    </div>
                ` : ''}
            </div>

            ${size === 'full' ? renderCoachAttributes(coach) : ''}

            <div class="coach-card__legacy">
                <span class="legacy-score">${coach.careerStats.legacyScore.toLocaleString()}</span>
                <span class="legacy-label">Legacy Score</span>
            </div>
        </div>
    `;

    if (interactive) {
        card.addEventListener('click', () => openCoachDetailModal(coach));
    }

    return card;
}

/**
 * Get color based on coach level
 */
function getLevelColor(level) {
    if (level >= 45) return '#ffd700'; // Gold - Legend
    if (level >= 35) return '#9333ea'; // Purple - Elite
    if (level >= 25) return '#2563eb'; // Blue - Veteran
    if (level >= 15) return '#059669'; // Green - Established
    if (level >= 5) return '#f59e0b'; // Orange - Rising
    return '#6b7280'; // Gray - Rookie
}

/**
 * Render coach attributes
 */
function renderCoachAttributes(coach) {
    const attrs = coach.attributes;

    // Calculate category averages
    const offenseAvg = Math.round(Object.values(attrs.offense).reduce((a, b) => a + b, 0) / Object.keys(attrs.offense).length);
    const defenseAvg = Math.round(Object.values(attrs.defense).reduce((a, b) => a + b, 0) / Object.keys(attrs.defense).length);
    const managementAvg = Math.round(Object.values(attrs.management).reduce((a, b) => a + b, 0) / Object.keys(attrs.management).length);

    return `
        <div class="coach-card__attributes">
            <div class="coach-attr">
                <span class="coach-attr-value" style="color: ${getAttributeColor(offenseAvg)}">${offenseAvg}</span>
                <span class="coach-attr-label">Offense</span>
            </div>
            <div class="coach-attr">
                <span class="coach-attr-value" style="color: ${getAttributeColor(defenseAvg)}">${defenseAvg}</span>
                <span class="coach-attr-label">Defense</span>
            </div>
            <div class="coach-attr">
                <span class="coach-attr-value" style="color: ${getAttributeColor(managementAvg)}">${managementAvg}</span>
                <span class="coach-attr-label">Management</span>
            </div>
        </div>
    `;
}

/**
 * Open detailed coach modal
 */
function openCoachDetailModal(coach) {
    let modal = document.getElementById('coach-detail-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'coach-detail-modal';
        modal.className = 'detail-modal';
        document.body.appendChild(modal);
    }

    const record = coach.careerStats.headCoaching.overallRecord;

    modal.innerHTML = `
        <div class="modal-overlay" onclick="closeCoachDetailModal()"></div>
        <div class="modal-content modal-content--large">
            <button class="modal-close" onclick="closeCoachDetailModal()">
                <i class="fas fa-times"></i>
            </button>

            <div class="coach-detail">
                <div class="coach-detail__header">
                    <div class="coach-detail__level" style="background: ${getLevelColor(coach.header.level)}">
                        <span class="level-big">${coach.header.level}</span>
                        <span class="level-label">LEVEL</span>
                    </div>
                    <div class="coach-detail__info">
                        <span class="coach-detail__title">${coach.header.title}</span>
                        <h2 class="coach-detail__name">${coach.header.firstName} ${coach.header.lastName}</h2>
                        <div class="coach-detail__meta">
                            <span>${coach.header.role}</span>
                            <span>Age ${coach.header.age}</span>
                            <span>${coach.header.hometown}</span>
                        </div>
                        <div class="coach-detail__record-big">
                            ${record.wins}-${record.losses} (${(record.percentage * 100).toFixed(1)}%)
                        </div>
                    </div>
                </div>

                <div class="coach-detail__body">
                    <div class="coach-detail__section">
                        <h3>Schemes</h3>
                        <div class="schemes-display">
                            <div class="scheme-item">
                                <span class="scheme-label">Offense</span>
                                <span class="scheme-value">${coach.header.offensiveScheme}</span>
                            </div>
                            <div class="scheme-item">
                                <span class="scheme-label">Defense</span>
                                <span class="scheme-value">${coach.header.defensiveScheme}</span>
                            </div>
                            <div class="scheme-item">
                                <span class="scheme-label">Style</span>
                                <span class="scheme-value">${coach.header.defensiveStyle}</span>
                            </div>
                        </div>
                    </div>

                    <div class="coach-detail__section">
                        <h3>Attributes</h3>
                        ${renderFullCoachAttributes(coach)}
                    </div>

                    <div class="coach-detail__section">
                        <h3>Career Achievements</h3>
                        ${renderCoachAchievements(coach)}
                    </div>

                    ${coach.careerHistory && coach.careerHistory.length > 0 ? `
                    <div class="coach-detail__section">
                        <h3>Career History</h3>
                        ${renderCoachHistory(coach)}
                    </div>
                    ` : ''}
                </div>
            </div>
        </div>
    `;

    modal.classList.add('active');
}

function closeCoachDetailModal() {
    const modal = document.getElementById('coach-detail-modal');
    if (modal) modal.classList.remove('active');
}

function renderFullCoachAttributes(coach) {
    const categories = [
        { name: 'Offense', data: coach.attributes.offense },
        { name: 'Defense', data: coach.attributes.defense },
        { name: 'Special Teams', data: coach.attributes.specialTeams },
        { name: 'Management', data: coach.attributes.management }
    ];

    return `
        <div class="attributes-grid attributes-grid--coach">
            ${categories.map(cat => `
                <div class="attribute-category">
                    <h4>${cat.name}</h4>
                    ${Object.entries(cat.data).map(([key, value]) => `
                        <div class="attribute-row">
                            <span class="attribute-name">${formatAttributeName(key)}</span>
                            <div class="attribute-bar-container">
                                <div class="attribute-bar" style="width: ${value}%; background: ${getAttributeColor(value)}"></div>
                            </div>
                            <span class="attribute-value">${value}</span>
                        </div>
                    `).join('')}
                </div>
            `).join('')}
        </div>
    `;
}

function renderCoachAchievements(coach) {
    const stats = coach.careerStats.headCoaching;
    const dev = coach.playersDeveloped;

    return `
        <div class="achievements-grid">
            <div class="achievement-item">
                <span class="achievement-value trophy-gold">${stats.stateChampionships}</span>
                <span class="achievement-label">State Championships</span>
            </div>
            <div class="achievement-item">
                <span class="achievement-value trophy-green">${stats.leagueChampionships}</span>
                <span class="achievement-label">League Titles</span>
            </div>
            <div class="achievement-item">
                <span class="achievement-value">${stats.playoffRecord.wins}-${stats.playoffRecord.losses}</span>
                <span class="achievement-label">Playoff Record</span>
            </div>
            <div class="achievement-item">
                <span class="achievement-value">${dev.allAmericans || 0}</span>
                <span class="achievement-label">All-Americans</span>
            </div>
            <div class="achievement-item">
                <span class="achievement-value">${dev.d1Signees || 0}</span>
                <span class="achievement-label">D1 Signees</span>
            </div>
            <div class="achievement-item">
                <span class="achievement-value">${coach.careerStats.legacyScore.toLocaleString()}</span>
                <span class="achievement-label">Legacy Score</span>
            </div>
        </div>
    `;
}

function renderCoachHistory(coach) {
    const history = coach.careerHistory.slice(0, 10); // Show last 10 years

    return `
        <div class="history-table-wrapper">
            <table class="history-table history-table--coach">
                <thead>
                    <tr>
                        <th>Year</th>
                        <th>Team</th>
                        <th>Record</th>
                        <th>Result</th>
                    </tr>
                </thead>
                <tbody>
                    ${history.map(season => `
                        <tr>
                            <td>${season.year}</td>
                            <td>${season.team.schoolName}</td>
                            <td>${season.record.overall.wins}-${season.record.overall.losses}</td>
                            <td>
                                ${season.achievements.stateChampion ? '<span class="badge badge--gold">NC</span>' : ''}
                                ${season.achievements.leagueChampion ? '<span class="badge badge--green">CC</span>' : ''}
                                ${season.achievements.playoffRound && !season.achievements.stateChampion ? `<span class="badge">${season.achievements.playoffRound}</span>` : ''}
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

// =============================================
// MINI CARD COMPONENTS
// =============================================

/**
 * Create a mini player card for lists/rosters
 */
function createMiniPlayerCard(player, options = {}) {
    const card = document.createElement('div');
    card.className = 'mini-card mini-card--player';
    card.dataset.playerId = player.id;

    const overallColor = getOverallColor(player.header.overall);

    card.innerHTML = `
        <div class="mini-card__overall" style="background: ${overallColor}">${player.header.overall}</div>
        <div class="mini-card__position">${player.header.position}</div>
        <div class="mini-card__info">
            <span class="mini-card__name">${player.header.firstName.charAt(0)}. ${player.header.lastName}</span>
            <span class="mini-card__meta">${player.header.class} • ${player.header.archetype}</span>
        </div>
        <div class="mini-card__stars">${renderStars(player.header.starRating)}</div>
    `;

    if (options.interactive !== false) {
        card.addEventListener('click', () => openPlayerDetailModal(player));
        card.classList.add('mini-card--interactive');
    }

    return card;
}

/**
 * Create a roster row component
 */
function createRosterRow(player, options = {}) {
    const row = document.createElement('tr');
    row.className = 'roster-row';
    row.dataset.playerId = player.id;

    const overallColor = getOverallColor(player.header.overall);

    row.innerHTML = `
        <td>
            <span class="roster-overall" style="background: ${overallColor}">${player.header.overall}</span>
        </td>
        <td><span class="roster-position">${player.header.position}</span></td>
        <td class="roster-name">${player.header.firstName} ${player.header.lastName}</td>
        <td>${player.header.class}</td>
        <td>${player.header.archetype}</td>
        <td>${player.header.height}</td>
        <td>${player.header.weight}</td>
        <td>
            <span class="grade grade--${getGradeClass(player.header.potential)}">${player.header.potential}</span>
        </td>
        <td>${renderStars(player.header.starRating)}</td>
        <td>
            <button class="btn-icon" onclick="event.stopPropagation(); openPlayerDetailModal(window.currentRoster?.find(p => p.id === '${player.id}'))">
                <i class="fas fa-eye"></i>
            </button>
        </td>
    `;

    row.addEventListener('click', () => openPlayerDetailModal(player));

    return row;
}

// =============================================
// EXPORTS
// =============================================

window.createPlayerCard = createPlayerCard;
window.createCoachCard = createCoachCard;
window.createMiniPlayerCard = createMiniPlayerCard;
window.createRosterRow = createRosterRow;
window.openPlayerDetailModal = openPlayerDetailModal;
window.closePlayerDetailModal = closePlayerDetailModal;
window.openCoachDetailModal = openCoachDetailModal;
window.closeCoachDetailModal = closeCoachDetailModal;
window.renderStars = renderStars;
window.getOverallColor = getOverallColor;
