/**
 * Emails API Routes (v2.1)
 * Handles the AD inbox system with decision trees
 */

const express = require('express');
const router = express.Router();
const { query, queryOne, run, saveDatabase } = require('../database');

// ============================================
// EMAIL TEMPLATES BY TYPE
// ============================================
const EMAIL_TEMPLATES = {
  donation_offer: {
    priorities: ['normal', 'important'],
    deadlines: { normal: 4, important: 2 },  // weeks
    generateChoices: (context) => [
      {
        id: 'accept',
        label: 'Accept the donation',
        description: `Accept $${context.amount.toLocaleString()} for ${context.purpose}`,
        effects: { balance: context.amount, relationship: 10 }
      },
      {
        id: 'negotiate',
        label: 'Negotiate for more',
        description: 'Ask for additional support',
        effects: { relationship: -5 },
        followup: true
      },
      {
        id: 'decline',
        label: 'Politely decline',
        description: 'Thank them but decline the offer',
        effects: { relationship: -15 }
      }
    ]
  },
  budget_request: {
    priorities: ['urgent', 'important'],
    deadlines: { urgent: 1, important: 2 },
    generateChoices: (context) => [
      {
        id: 'approve_full',
        label: 'Approve full amount',
        description: `Approve $${context.amount.toLocaleString()} request`,
        effects: { balance: -context.amount, morale: 10 }
      },
      {
        id: 'approve_partial',
        label: 'Approve partial amount',
        description: `Approve $${Math.floor(context.amount / 2).toLocaleString()}`,
        effects: { balance: -Math.floor(context.amount / 2), morale: 3 }
      },
      {
        id: 'deny',
        label: 'Deny request',
        description: 'Cannot accommodate at this time',
        effects: { morale: -10 }
      }
    ]
  },
  booster_complaint: {
    priorities: ['important', 'normal'],
    deadlines: { important: 2, normal: 4 },
    generateChoices: (context) => [
      {
        id: 'address',
        label: 'Address their concerns',
        description: 'Schedule a meeting to discuss',
        effects: { relationship: 5, time: 2 }
      },
      {
        id: 'acknowledge',
        label: 'Acknowledge but explain',
        description: 'Send a thoughtful response',
        effects: { relationship: 0 }
      },
      {
        id: 'ignore',
        label: 'Mark as read',
        description: 'Move on without responding',
        effects: { relationship: -20 }
      }
    ]
  },
  facility_issue: {
    priorities: ['urgent', 'important'],
    deadlines: { urgent: 1, important: 2 },
    generateChoices: (context) => [
      {
        id: 'emergency_fix',
        label: 'Emergency repair',
        description: `Fix immediately ($${context.cost.toLocaleString()})`,
        effects: { balance: -context.cost, facility: 'restored' }
      },
      {
        id: 'budget_fix',
        label: 'Schedule repair',
        description: `Schedule for next week ($${Math.floor(context.cost * 0.8).toLocaleString()})`,
        effects: { balance: -Math.floor(context.cost * 0.8), facility: 'scheduled' }
      },
      {
        id: 'defer',
        label: 'Defer repair',
        description: 'Find a temporary workaround',
        effects: { facility: 'degraded', morale: -5 }
      }
    ]
  },
  political_ask: {
    priorities: ['important', 'normal'],
    deadlines: { important: 2, normal: 4 },
    generateChoices: (context) => [
      {
        id: 'support',
        label: 'Offer support',
        description: 'Publicly endorse their initiative',
        effects: { relationship: 15, reputation: context.popular ? 5 : -5 }
      },
      {
        id: 'neutral',
        label: 'Stay neutral',
        description: 'Appreciate being asked, but stay out of it',
        effects: { relationship: -5 }
      },
      {
        id: 'oppose',
        label: 'Express concerns',
        description: 'Politely voice opposition',
        effects: { relationship: -20, reputation: context.popular ? -5 : 5 }
      }
    ]
  },
  media_request: {
    priorities: ['normal'],
    deadlines: { normal: 2 },
    generateChoices: (context) => [
      {
        id: 'accept',
        label: 'Grant interview',
        description: 'Agree to the interview request',
        effects: { reputation: 5, time: 1 }
      },
      {
        id: 'written',
        label: 'Written response only',
        description: 'Provide a prepared statement',
        effects: { reputation: 2 }
      },
      {
        id: 'decline',
        label: 'Decline request',
        description: 'Too busy at this time',
        effects: { reputation: -2 }
      }
    ]
  },
  sponsor_proposal: {
    priorities: ['normal', 'important'],
    deadlines: { normal: 4, important: 2 },
    generateChoices: (context) => [
      {
        id: 'accept',
        label: 'Accept sponsorship',
        description: `$${context.amount.toLocaleString()}/year for ${context.years} years`,
        effects: { balance: context.amount, sponsor: context.sponsor }
      },
      {
        id: 'counter',
        label: 'Counter-offer',
        description: 'Negotiate better terms',
        effects: {},
        followup: true
      },
      {
        id: 'decline',
        label: 'Decline offer',
        description: 'Not the right fit for our program',
        effects: {}
      }
    ]
  },
  personnel_issue: {
    priorities: ['urgent', 'important'],
    deadlines: { urgent: 1, important: 2 },
    generateChoices: (context) => [
      {
        id: 'support_staff',
        label: 'Support the staff member',
        description: 'Back your employee',
        effects: { morale: 10, relationship: context.external ? -10 : 0 }
      },
      {
        id: 'investigate',
        label: 'Launch investigation',
        description: 'Get all the facts first',
        effects: { time: 2 }
      },
      {
        id: 'discipline',
        label: 'Take disciplinary action',
        description: 'Address the issue directly',
        effects: { morale: -10, reputation: 5 }
      }
    ]
  },
  economic_news: {
    priorities: ['fyi'],
    deadlines: {},
    generateChoices: () => []  // FYI emails have no choices
  }
};

// Priority display info
const PRIORITY_INFO = {
  urgent: { color: '#ef4444', label: 'URGENT', deadlineWeeks: 1, blockAdvance: true },
  important: { color: '#f59e0b', label: 'Important', deadlineWeeks: 2, blockAdvance: false },
  normal: { color: '#ffffff', label: '', deadlineWeeks: 4, blockAdvance: false },
  fyi: { color: '#9ca3af', label: 'FYI', deadlineWeeks: null, blockAdvance: false }
};

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Calculate deadline week from current week
 */
function calculateDeadline(currentWeek, priority, emailType) {
  const template = EMAIL_TEMPLATES[emailType];
  if (!template || priority === 'fyi') return null;

  const deadlineWeeks = template.deadlines[priority] || PRIORITY_INFO[priority].deadlineWeeks;
  if (!deadlineWeeks) return null;

  const [year, week] = currentWeek.split('-W').map(Number);
  let newWeek = week + deadlineWeeks;
  let newYear = year;

  if (newWeek > 16) {
    newWeek = newWeek - 16;
    newYear++;
  }

  return `${newYear}-W${newWeek}`;
}

/**
 * Process timeout for expired emails
 */
function processEmailTimeout(email) {
  // Default to worst outcome when email times out
  const choices = JSON.parse(email.choices || '[]');
  const worstChoice = choices[choices.length - 1];  // Usually the last option is worst

  return {
    chosen_option: 'timeout',
    outcome: {
      type: 'timeout',
      message: 'Email expired without response - worst outcome applied',
      applied_effects: worstChoice ? worstChoice.effects : {},
      relationship_damage: -10
    }
  };
}

// ============================================
// API ENDPOINTS
// ============================================

/**
 * GET /api/emails/:schoolId
 * Get all emails for a school
 */
router.get('/:schoolId', (req, res) => {
  try {
    const schoolId = req.params.schoolId;
    const { status, priority, limit = 50, offset = 0 } = req.query;

    let sql = `
      SELECT e.*, n.name as npc_name, n.role as npc_role
      FROM emails e
      LEFT JOIN npcs n ON e.from_npc_id = n.id
      WHERE e.school_id = ?
    `;
    const params = [schoolId];

    if (status === 'unread') {
      sql += ' AND e.is_read = 0';
    } else if (status === 'unresponded') {
      sql += ' AND e.is_responded = 0 AND e.choices IS NOT NULL';
    } else if (status === 'archived') {
      sql += ' AND e.is_archived = 1';
    } else {
      sql += ' AND e.is_archived = 0';
    }

    if (priority) {
      sql += ' AND e.priority = ?';
      params.push(priority);
    }

    sql += ` ORDER BY
      CASE e.priority
        WHEN 'urgent' THEN 1
        WHEN 'important' THEN 2
        WHEN 'normal' THEN 3
        WHEN 'fyi' THEN 4
      END,
      e.created_at DESC
      LIMIT ? OFFSET ?`;
    params.push(parseInt(limit), parseInt(offset));

    const emails = query(sql, params);

    // Parse choices JSON for each email
    const parsedEmails = emails.map(email => ({
      ...email,
      choices: email.choices ? JSON.parse(email.choices) : [],
      outcome: email.outcome ? JSON.parse(email.outcome) : null
    }));

    // Get counts
    const counts = queryOne(`
      SELECT
        COUNT(*) as total,
        SUM(CASE WHEN is_read = 0 THEN 1 ELSE 0 END) as unread,
        SUM(CASE WHEN priority = 'urgent' AND is_responded = 0 THEN 1 ELSE 0 END) as urgent_pending,
        SUM(CASE WHEN priority = 'important' AND is_responded = 0 THEN 1 ELSE 0 END) as important_pending
      FROM emails
      WHERE school_id = ? AND is_archived = 0
    `, [schoolId]);

    res.json({
      emails: parsedEmails,
      counts,
      priority_info: PRIORITY_INFO
    });
  } catch (error) {
    console.error('Error fetching emails:', error);
    res.status(500).json({ error: 'Failed to fetch emails' });
  }
});

/**
 * GET /api/emails/:schoolId/unread
 * Get unread email counts (for alert badge)
 */
router.get('/:schoolId/unread', (req, res) => {
  try {
    const schoolId = req.params.schoolId;

    const counts = queryOne(`
      SELECT
        COUNT(*) as total_unread,
        SUM(CASE WHEN priority = 'urgent' THEN 1 ELSE 0 END) as urgent,
        SUM(CASE WHEN priority = 'important' THEN 1 ELSE 0 END) as important,
        SUM(CASE WHEN priority = 'normal' THEN 1 ELSE 0 END) as normal,
        SUM(CASE WHEN priority = 'fyi' THEN 1 ELSE 0 END) as fyi
      FROM emails
      WHERE school_id = ? AND is_read = 0 AND is_archived = 0
    `, [schoolId]);

    // Check if there are urgent unread emails (blocks week advance)
    const hasBlockingEmails = counts.urgent > 0;

    res.json({
      ...counts,
      has_blocking_emails: hasBlockingEmails,
      can_advance_week: !hasBlockingEmails,
      priority_info: PRIORITY_INFO
    });
  } catch (error) {
    console.error('Error fetching unread counts:', error);
    res.status(500).json({ error: 'Failed to fetch unread counts' });
  }
});

/**
 * GET /api/emails/:schoolId/:emailId
 * Get a specific email
 */
router.get('/:schoolId/:emailId', (req, res) => {
  try {
    const { schoolId, emailId } = req.params;

    const email = queryOne(`
      SELECT e.*, n.name as npc_name, n.role as npc_role,
             n.wealth_tier as npc_wealth, n.influence_tier as npc_influence
      FROM emails e
      LEFT JOIN npcs n ON e.from_npc_id = n.id
      WHERE e.id = ? AND e.school_id = ?
    `, [emailId, schoolId]);

    if (!email) {
      return res.status(404).json({ error: 'Email not found' });
    }

    // Mark as read if not already
    if (!email.is_read) {
      run('UPDATE emails SET is_read = 1 WHERE id = ?', [emailId]);
      saveDatabase();
    }

    res.json({
      ...email,
      choices: email.choices ? JSON.parse(email.choices) : [],
      outcome: email.outcome ? JSON.parse(email.outcome) : null,
      priority_info: PRIORITY_INFO[email.priority]
    });
  } catch (error) {
    console.error('Error fetching email:', error);
    res.status(500).json({ error: 'Failed to fetch email' });
  }
});

/**
 * POST /api/emails/:schoolId/:emailId/respond
 * Respond to an email with a choice
 */
router.post('/:schoolId/:emailId/respond', (req, res) => {
  try {
    const { schoolId, emailId } = req.params;
    const { choice_id, current_week } = req.body;

    if (!choice_id) {
      return res.status(400).json({ error: 'choice_id required' });
    }

    // Get the email
    const email = queryOne(
      'SELECT * FROM emails WHERE id = ? AND school_id = ?',
      [emailId, schoolId]
    );

    if (!email) {
      return res.status(404).json({ error: 'Email not found' });
    }

    if (email.is_responded) {
      return res.status(400).json({ error: 'Email already responded to' });
    }

    const choices = JSON.parse(email.choices || '[]');
    const selectedChoice = choices.find(c => c.id === choice_id);

    if (!selectedChoice) {
      return res.status(400).json({
        error: 'Invalid choice',
        valid_choices: choices.map(c => c.id)
      });
    }

    // Apply effects
    const effects = selectedChoice.effects || {};
    const outcome = {
      choice: selectedChoice,
      applied_effects: {},
      followup: selectedChoice.followup || false
    };

    // Apply balance changes
    if (effects.balance) {
      run(`
        UPDATE school_economies
        SET balance = balance + ?
        WHERE school_id = ?
        ORDER BY season_year DESC
        LIMIT 1
      `, [effects.balance, schoolId]);
      outcome.applied_effects.balance = effects.balance;
    }

    // Apply relationship changes
    if (effects.relationship && email.from_npc_id) {
      run(`
        UPDATE relationships
        SET loyalty = MIN(100, MAX(0, loyalty + ?)),
            last_contact = ?,
            updated_at = CURRENT_TIMESTAMP
        WHERE school_id = ? AND npc_id = ?
      `, [effects.relationship, current_week, schoolId, email.from_npc_id]);
      outcome.applied_effects.relationship = effects.relationship;
    }

    // Update email
    run(`
      UPDATE emails
      SET is_responded = 1,
          chosen_option = ?,
          outcome = ?,
          week_responded = ?
      WHERE id = ?
    `, [choice_id, JSON.stringify(outcome), current_week, emailId]);

    saveDatabase();

    res.json({
      success: true,
      email_id: emailId,
      choice: selectedChoice,
      outcome,
      has_followup: selectedChoice.followup || false
    });
  } catch (error) {
    console.error('Error responding to email:', error);
    res.status(500).json({ error: 'Failed to respond to email' });
  }
});

/**
 * POST /api/emails/:schoolId/:emailId/archive
 * Archive an email
 */
router.post('/:schoolId/:emailId/archive', (req, res) => {
  try {
    const { schoolId, emailId } = req.params;

    run(`
      UPDATE emails
      SET is_archived = 1
      WHERE id = ? AND school_id = ?
    `, [emailId, schoolId]);

    saveDatabase();

    res.json({ success: true, email_id: emailId, archived: true });
  } catch (error) {
    console.error('Error archiving email:', error);
    res.status(500).json({ error: 'Failed to archive email' });
  }
});

/**
 * POST /api/emails/process-deadlines
 * Process expired email deadlines (called weekly)
 */
router.post('/process-deadlines', (req, res) => {
  try {
    const { current_week } = req.body;

    if (!current_week) {
      return res.status(400).json({ error: 'current_week required' });
    }

    // Find expired emails
    const expiredEmails = query(`
      SELECT * FROM emails
      WHERE is_responded = 0
        AND deadline_week IS NOT NULL
        AND deadline_week < ?
        AND is_archived = 0
    `, [current_week]);

    const processed = [];

    expiredEmails.forEach(email => {
      const timeout = processEmailTimeout(email);

      run(`
        UPDATE emails
        SET is_responded = 1,
            chosen_option = ?,
            outcome = ?,
            week_responded = ?
        WHERE id = ?
      `, [timeout.chosen_option, JSON.stringify(timeout.outcome), current_week, email.id]);

      // Apply relationship damage for timeout
      if (email.from_npc_id) {
        run(`
          UPDATE relationships
          SET loyalty = MAX(0, loyalty - 10),
              updated_at = CURRENT_TIMESTAMP
          WHERE school_id = ? AND npc_id = ?
        `, [email.school_id, email.from_npc_id]);
      }

      processed.push({
        email_id: email.id,
        subject: email.subject,
        outcome: timeout.outcome
      });
    });

    if (processed.length > 0) {
      saveDatabase();
    }

    res.json({
      success: true,
      current_week,
      emails_processed: processed.length,
      processed
    });
  } catch (error) {
    console.error('Error processing deadlines:', error);
    res.status(500).json({ error: 'Failed to process deadlines' });
  }
});

/**
 * POST /api/emails/:schoolId/generate
 * Generate emails based on events/triggers
 */
router.post('/:schoolId/generate', (req, res) => {
  try {
    const schoolId = req.params.schoolId;
    const { current_week, triggers = [] } = req.body;

    if (!current_week) {
      return res.status(400).json({ error: 'current_week required' });
    }

    const generatedEmails = [];

    // Process each trigger
    triggers.forEach(trigger => {
      const template = EMAIL_TEMPLATES[trigger.type];
      if (!template) return;

      const priority = trigger.priority ||
        template.priorities[Math.floor(Math.random() * template.priorities.length)];

      const deadline = calculateDeadline(current_week, priority, trigger.type);
      const choices = template.generateChoices(trigger.context || {});

      const result = run(`
        INSERT INTO emails
        (school_id, from_name, from_role, from_npc_id, subject, body,
         email_type, priority, choices, week_received, deadline_week)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `, [
        schoolId,
        trigger.from_name || 'Unknown',
        trigger.from_role || null,
        trigger.from_npc_id || null,
        trigger.subject,
        trigger.body,
        trigger.type,
        priority,
        JSON.stringify(choices),
        current_week,
        deadline
      ]);

      generatedEmails.push({
        id: result.lastInsertRowid,
        type: trigger.type,
        subject: trigger.subject,
        priority,
        deadline
      });
    });

    if (generatedEmails.length > 0) {
      saveDatabase();
    }

    res.json({
      success: true,
      emails_generated: generatedEmails.length,
      emails: generatedEmails
    });
  } catch (error) {
    console.error('Error generating emails:', error);
    res.status(500).json({ error: 'Failed to generate emails' });
  }
});

/**
 * GET /api/emails/templates
 * Get available email templates (for debugging/testing)
 */
router.get('/templates', (req, res) => {
  const templateSummary = {};
  Object.entries(EMAIL_TEMPLATES).forEach(([type, template]) => {
    templateSummary[type] = {
      priorities: template.priorities,
      deadlines: template.deadlines,
      has_choices: typeof template.generateChoices === 'function'
    };
  });

  res.json({
    templates: templateSummary,
    priority_info: PRIORITY_INFO
  });
});

module.exports = router;
