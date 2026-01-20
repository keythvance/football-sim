/**
 * =============================================================================
 * HIGH SCHOOL FOOTBALL SIM - Inbox System (v2.1)
 * =============================================================================
 *
 * Handles the AD inbox, email alerts, and decision-making system.
 * Part of the economic system - emails drive program decisions.
 */

// ============================================
// STATE
// ============================================
let currentEmails = [];
let selectedEmailId = null;
let currentFilter = 'all';
let emailCounts = {
    total_unread: 0,
    urgent: 0,
    important: 0,
    normal: 0,
    fyi: 0
};

// ============================================
// INITIALIZATION
// ============================================

/**
 * Initialize inbox system
 * Called when game loads
 */
function initInbox() {
    // Set up filter button listeners
    document.querySelectorAll('.inbox-filter').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.inbox-filter').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            loadEmails();
        });
    });

    // Initial load
    updateEmailAlerts();
}

// ============================================
// API CALLS
// ============================================

/**
 * Fetch unread email counts
 */
async function fetchEmailCounts() {
    const schoolId = window.gameState?.selectedSchool?.id;
    if (!schoolId) return null;

    try {
        const response = await fetch(`/api/emails/${schoolId}/unread`);
        if (response.ok) {
            return await response.json();
        }
    } catch (error) {
        console.error('Error fetching email counts:', error);
    }
    return null;
}

/**
 * Fetch emails list
 */
async function fetchEmails(status = null) {
    const schoolId = window.gameState?.selectedSchool?.id;
    if (!schoolId) return [];

    try {
        let url = `/api/emails/${schoolId}`;
        if (status) {
            url += `?status=${status}`;
        }
        const response = await fetch(url);
        if (response.ok) {
            const data = await response.json();
            return data.emails || [];
        }
    } catch (error) {
        console.error('Error fetching emails:', error);
    }
    return [];
}

/**
 * Fetch single email details
 */
async function fetchEmailDetail(emailId) {
    const schoolId = window.gameState?.selectedSchool?.id;
    if (!schoolId) return null;

    try {
        const response = await fetch(`/api/emails/${schoolId}/${emailId}`);
        if (response.ok) {
            return await response.json();
        }
    } catch (error) {
        console.error('Error fetching email detail:', error);
    }
    return null;
}

/**
 * Respond to an email
 */
async function respondToEmail(emailId, choiceId) {
    const schoolId = window.gameState?.selectedSchool?.id;
    if (!schoolId) return null;

    try {
        const currentWeek = `${window.gameState?.currentSeason || 2024}-W${window.gameState?.currentWeek || 1}`;
        const response = await fetch(`/api/emails/${schoolId}/${emailId}/respond`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                choice_id: choiceId,
                current_week: currentWeek
            })
        });
        if (response.ok) {
            return await response.json();
        }
    } catch (error) {
        console.error('Error responding to email:', error);
    }
    return null;
}

/**
 * Archive an email
 */
async function archiveEmail(emailId) {
    const schoolId = window.gameState?.selectedSchool?.id;
    if (!schoolId) return false;

    try {
        const response = await fetch(`/api/emails/${schoolId}/${emailId}/archive`, {
            method: 'POST'
        });
        return response.ok;
    } catch (error) {
        console.error('Error archiving email:', error);
    }
    return false;
}

// ============================================
// UI UPDATES
// ============================================

/**
 * Update email alert badges
 */
async function updateEmailAlerts() {
    const counts = await fetchEmailCounts();
    if (!counts) return;

    emailCounts = counts;

    // Update top nav badge
    const badge = document.getElementById('email-badge');
    const urgentIndicator = document.getElementById('urgent-indicator');
    const alertBtn = document.getElementById('email-alert-btn');

    if (counts.total_unread > 0) {
        badge.textContent = counts.total_unread > 99 ? '99+' : counts.total_unread;
        badge.style.display = 'flex';
        alertBtn.classList.add('has-unread');
    } else {
        badge.style.display = 'none';
        alertBtn.classList.remove('has-unread');
    }

    if (counts.urgent > 0) {
        urgentIndicator.style.display = 'block';
        alertBtn.classList.add('has-urgent');
    } else {
        urgentIndicator.style.display = 'none';
        alertBtn.classList.remove('has-urgent');
    }

    // Update sidebar nav badge
    const navBadge = document.getElementById('inbox-nav-badge');
    if (navBadge) {
        if (counts.total_unread > 0) {
            navBadge.textContent = counts.total_unread;
            navBadge.style.display = 'inline';
        } else {
            navBadge.style.display = 'none';
        }
    }

    // Update blocking warning
    const warning = document.getElementById('inbox-blocking-warning');
    if (warning) {
        warning.style.display = counts.urgent > 0 ? 'flex' : 'none';
    }

    // Store for advance week check
    window.hasBlockingEmails = counts.has_blocking_emails;
}

/**
 * Check if week can be advanced (no urgent unread emails)
 */
function canAdvanceWeek() {
    return !window.hasBlockingEmails;
}

/**
 * Load and display emails
 */
async function loadEmails() {
    const emailList = document.getElementById('email-list');
    if (!emailList) return;

    // Show loading
    emailList.innerHTML = '<div class="email-loading"><i class="fas fa-spinner fa-spin"></i> Loading emails...</div>';

    // Determine status filter
    let status = null;
    if (currentFilter === 'unread') status = 'unread';
    if (currentFilter === 'archived') status = 'archived';

    const emails = await fetchEmails(status);
    currentEmails = emails;

    // Filter by priority if needed
    let filteredEmails = emails;
    if (currentFilter === 'urgent') {
        filteredEmails = emails.filter(e => e.priority === 'urgent');
    } else if (currentFilter === 'important') {
        filteredEmails = emails.filter(e => e.priority === 'important');
    }

    // Update stats
    updateInboxStats();

    // Render email list
    if (filteredEmails.length === 0) {
        emailList.innerHTML = `
            <div class="email-empty">
                <i class="fas fa-inbox"></i>
                <p>No emails to display</p>
            </div>
        `;
        return;
    }

    emailList.innerHTML = filteredEmails.map(email => renderEmailItem(email)).join('');

    // Add click listeners
    emailList.querySelectorAll('.email-item').forEach(item => {
        item.addEventListener('click', () => {
            const emailId = item.dataset.emailId;
            openEmail(emailId);
        });
    });
}

/**
 * Render single email item
 */
function renderEmailItem(email) {
    const isUnread = !email.is_read;
    const isUrgent = email.priority === 'urgent';
    const isImportant = email.priority === 'important';

    const preview = email.body ? email.body.substring(0, 80) + '...' : '';
    const dateDisplay = email.week_received || 'Unknown';

    let deadlineBadge = '';
    if (email.deadline_week && !email.is_responded) {
        const isOverdue = isDeadlinePassed(email.deadline_week);
        deadlineBadge = `
            <div class="email-deadline-badge ${isOverdue ? 'overdue' : 'soon'}">
                <i class="fas fa-clock"></i> ${isOverdue ? 'Overdue' : 'Due: ' + email.deadline_week}
            </div>
        `;
    }

    return `
        <div class="email-item ${isUnread ? 'unread' : ''} ${isUrgent ? 'urgent' : ''} ${isImportant ? 'important' : ''}"
             data-email-id="${email.id}">
            <div class="email-priority-indicator ${email.priority}"></div>
            <div class="email-content">
                <div class="email-header">
                    <span class="email-from-name">${email.from_name}</span>
                    <span class="email-date">${dateDisplay}</span>
                </div>
                <div class="email-subject">${email.subject}</div>
                <div class="email-preview">${preview}</div>
                ${deadlineBadge}
            </div>
        </div>
    `;
}

/**
 * Update inbox stats display
 */
function updateInboxStats() {
    const urgentCount = document.getElementById('inbox-urgent-count');
    const importantCount = document.getElementById('inbox-important-count');
    const normalCount = document.getElementById('inbox-normal-count');
    const fyiCount = document.getElementById('inbox-fyi-count');

    if (urgentCount) urgentCount.textContent = emailCounts.urgent || 0;
    if (importantCount) importantCount.textContent = emailCounts.important || 0;
    if (normalCount) normalCount.textContent = emailCounts.normal || 0;
    if (fyiCount) fyiCount.textContent = emailCounts.fyi || 0;
}

/**
 * Open email detail view
 */
async function openEmail(emailId) {
    selectedEmailId = emailId;

    const email = await fetchEmailDetail(emailId);
    if (!email) return;

    const detailPanel = document.getElementById('email-detail');
    const emailList = document.getElementById('email-list');

    if (!detailPanel) return;

    // Update detail view
    document.getElementById('detail-subject').textContent = email.subject;
    document.getElementById('detail-from').textContent = email.from_name;
    document.getElementById('detail-role').textContent = email.from_role ? `(${email.from_role})` : '';
    document.getElementById('detail-date').textContent = email.week_received || 'Unknown';
    document.getElementById('detail-body').textContent = email.body;

    // Priority badge
    const priorityBadge = document.getElementById('detail-priority');
    priorityBadge.className = `email-priority-badge ${email.priority}`;
    priorityBadge.textContent = email.priority.toUpperCase();

    // Deadline
    const deadlineContainer = document.getElementById('detail-deadline-container');
    const deadlineSpan = document.getElementById('detail-deadline');
    if (email.deadline_week && !email.is_responded) {
        deadlineContainer.style.display = 'block';
        deadlineSpan.textContent = email.deadline_week;
    } else {
        deadlineContainer.style.display = 'none';
    }

    // Choices
    const choicesContainer = document.getElementById('email-choices');
    const actionsContainer = document.getElementById('email-actions');

    if (email.is_responded) {
        // Already responded - show outcome
        choicesContainer.innerHTML = `
            <div class="email-responded">
                <i class="fas fa-check-circle"></i>
                <span>You responded: ${email.chosen_option}</span>
            </div>
        `;
        actionsContainer.style.display = 'none';
    } else if (email.choices && email.choices.length > 0) {
        // Show choices
        choicesContainer.innerHTML = email.choices.map(choice => renderChoice(choice, emailId)).join('');
        actionsContainer.style.display = 'none';

        // Add click listeners
        choicesContainer.querySelectorAll('.email-choice').forEach(choiceEl => {
            choiceEl.addEventListener('click', async () => {
                const choiceId = choiceEl.dataset.choiceId;
                await handleChoiceSelection(emailId, choiceId);
            });
        });
    } else {
        // FYI email - show archive button only
        choicesContainer.innerHTML = '';
        actionsContainer.style.display = 'flex';
    }

    // Show detail panel
    detailPanel.style.display = 'block';

    // Mark as selected in list
    emailList.querySelectorAll('.email-item').forEach(item => {
        item.classList.toggle('selected', item.dataset.emailId === emailId);
    });

    // Refresh alerts (email marked as read)
    await updateEmailAlerts();
}

/**
 * Render choice button
 */
function renderChoice(choice, emailId) {
    let effectsHtml = '';
    if (choice.effects) {
        const effects = [];
        if (choice.effects.balance) {
            const sign = choice.effects.balance > 0 ? '+' : '';
            effects.push(`<span class="${choice.effects.balance > 0 ? 'effect-positive' : 'effect-negative'}">${sign}$${Math.abs(choice.effects.balance).toLocaleString()}</span>`);
        }
        if (choice.effects.relationship) {
            const sign = choice.effects.relationship > 0 ? '+' : '';
            effects.push(`<span class="${choice.effects.relationship > 0 ? 'effect-positive' : 'effect-negative'}">${sign}${choice.effects.relationship} Relationship</span>`);
        }
        if (choice.effects.morale) {
            const sign = choice.effects.morale > 0 ? '+' : '';
            effects.push(`<span class="${choice.effects.morale > 0 ? 'effect-positive' : 'effect-negative'}">${sign}${choice.effects.morale} Morale</span>`);
        }
        if (effects.length > 0) {
            effectsHtml = `<div class="choice-effects">${effects.join(' ')}</div>`;
        }
    }

    return `
        <div class="email-choice" data-choice-id="${choice.id}">
            <span class="choice-label">${choice.label}</span>
            <span class="choice-description">${choice.description}</span>
            ${effectsHtml}
        </div>
    `;
}

/**
 * Handle choice selection
 */
async function handleChoiceSelection(emailId, choiceId) {
    const result = await respondToEmail(emailId, choiceId);
    if (result && result.success) {
        // Show success feedback
        showNotification(`Response sent: ${result.choice.label}`, 'success');

        // Refresh the email detail
        await openEmail(emailId);

        // Refresh email list and alerts
        await loadEmails();
        await updateEmailAlerts();
    } else {
        showNotification('Failed to send response', 'error');
    }
}

/**
 * Close email detail view
 */
function closeEmailDetail() {
    const detailPanel = document.getElementById('email-detail');
    const emailList = document.getElementById('email-list');

    if (detailPanel) detailPanel.style.display = 'none';

    // Deselect in list
    emailList.querySelectorAll('.email-item').forEach(item => {
        item.classList.remove('selected');
    });

    selectedEmailId = null;
}

/**
 * Archive current email
 */
async function archiveCurrentEmail() {
    if (!selectedEmailId) return;

    const success = await archiveEmail(selectedEmailId);
    if (success) {
        showNotification('Email archived', 'success');
        closeEmailDetail();
        await loadEmails();
        await updateEmailAlerts();
    } else {
        showNotification('Failed to archive email', 'error');
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Check if deadline has passed
 */
function isDeadlinePassed(deadlineWeek) {
    if (!deadlineWeek) return false;

    const currentWeek = `${window.gameState?.currentSeason || 2024}-W${window.gameState?.currentWeek || 1}`;
    return deadlineWeek < currentWeek;
}

/**
 * Show notification (uses existing game notification if available)
 */
function showNotification(message, type = 'info') {
    if (typeof window.showGameNotification === 'function') {
        window.showGameNotification(message, type);
    } else {
        console.log(`[${type}] ${message}`);
    }
}

/**
 * Navigate to inbox page
 */
function showInbox() {
    // Trigger navigation to inbox page
    const inboxNavItem = document.querySelector('[data-page="inbox"]');
    if (inboxNavItem) {
        inboxNavItem.click();
    }

    // Load emails
    setTimeout(() => {
        loadEmails();
    }, 100);
}

// ============================================
// EXPORTS
// ============================================
window.initInbox = initInbox;
window.updateEmailAlerts = updateEmailAlerts;
window.loadEmails = loadEmails;
window.showInbox = showInbox;
window.closeEmailDetail = closeEmailDetail;
window.archiveCurrentEmail = archiveCurrentEmail;
window.canAdvanceWeek = canAdvanceWeek;

// Initialize when DOM ready
document.addEventListener('DOMContentLoaded', () => {
    // Will be called after game initialization
});

console.log('[Inbox] v2.1 module loaded');
