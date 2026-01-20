/**
 * Recruiting API Routes
 * Handles college recruiting, offers, and commitments
 */

const express = require('express');
const router = express.Router();
const { query, queryOne, run, transaction, db } = require('../database');

/**
 * GET /api/recruiting/rankings
 * Get recruiting rankings with filtering
 */
router.get('/rankings', (req, res) => {
  try {
    const { state, position, class: playerClass, min_stars = 0, limit = 100 } = req.query;

    let sql = `
      SELECT p.id, p.first_name, p.last_name, p.position, p.class, p.overall,
             p.hometown_city, p.hometown_state,
             s.name as school_name, s.state as school_state,
             pr.star_rating, pr.national_rank, pr.position_rank, pr.state_rank,
             pr.total_offers, pr.commitment_status, pr.committed_college_name
      FROM players p
      JOIN schools s ON p.school_id = s.id
      JOIN player_recruiting pr ON p.id = pr.player_id
      WHERE pr.star_rating >= ?
    `;
    const params = [parseInt(min_stars)];

    if (state) {
      sql += ' AND s.state = ?';
      params.push(state);
    }
    if (position) {
      sql += ' AND p.position = ?';
      params.push(position.toUpperCase());
    }
    if (playerClass) {
      sql += ' AND p.class = ?';
      params.push(playerClass);
    }

    sql += ' ORDER BY pr.star_rating DESC, p.overall DESC LIMIT ?';
    params.push(parseInt(limit));

    const players = query(sql, params);

    res.json({
      filters: { state, position, class: playerClass, min_stars },
      total: players.length,
      rankings: players
    });
  } catch (error) {
    console.error('Error fetching rankings:', error);
    res.status(500).json({ error: 'Failed to fetch rankings' });
  }
});

/**
 * GET /api/recruiting/colleges
 * Get all colleges for recruiting
 */
router.get('/colleges', (req, res) => {
  try {
    const { conference, state, min_prestige, limit = 200 } = req.query;

    let sql = 'SELECT * FROM colleges WHERE 1=1';
    const params = [];

    if (conference) {
      sql += ' AND conference = ?';
      params.push(conference);
    }
    if (state) {
      sql += ' AND state = ?';
      params.push(state);
    }
    if (min_prestige) {
      sql += ' AND prestige >= ?';
      params.push(parseInt(min_prestige));
    }

    sql += ' ORDER BY prestige DESC, name ASC LIMIT ?';
    params.push(parseInt(limit));

    const colleges = query(sql, params);

    res.json({
      total: colleges.length,
      colleges
    });
  } catch (error) {
    console.error('Error fetching colleges:', error);
    res.status(500).json({ error: 'Failed to fetch colleges' });
  }
});

/**
 * GET /api/recruiting/colleges/:id
 * Get single college with commits
 */
router.get('/colleges/:id', (req, res) => {
  try {
    const college = queryOne('SELECT * FROM colleges WHERE id = ?', [req.params.id]);

    if (!college) {
      return res.status(404).json({ error: 'College not found' });
    }

    // Get committed players
    const commits = query(`
      SELECT p.id, p.first_name, p.last_name, p.position, p.overall,
             s.name as school_name, s.state as school_state,
             pr.star_rating, pr.commit_date
      FROM players p
      JOIN schools s ON p.school_id = s.id
      JOIN player_recruiting pr ON p.id = pr.player_id
      WHERE pr.committed_college_id = ?
      ORDER BY pr.star_rating DESC
    `, [req.params.id]);

    // Get offered players (not committed)
    const offers = query(`
      SELECT p.id, p.first_name, p.last_name, p.position, p.overall,
             s.name as school_name, s.state as school_state,
             pr.star_rating, pr.total_offers, co.offer_date
      FROM college_offers co
      JOIN players p ON co.player_id = p.id
      JOIN schools s ON p.school_id = s.id
      JOIN player_recruiting pr ON p.id = pr.player_id
      WHERE co.college_id = ? AND co.status = 'active'
        AND pr.commitment_status = 'uncommitted'
      ORDER BY pr.star_rating DESC
    `, [req.params.id]);

    res.json({
      college,
      commits: {
        total: commits.length,
        average_stars: commits.length > 0
          ? (commits.reduce((sum, c) => sum + c.star_rating, 0) / commits.length).toFixed(2)
          : 0,
        players: commits
      },
      targets: {
        total: offers.length,
        players: offers
      }
    });
  } catch (error) {
    console.error('Error fetching college:', error);
    res.status(500).json({ error: 'Failed to fetch college' });
  }
});

/**
 * POST /api/recruiting/send-tape
 * Send player tape to colleges (generates offers based on player rating)
 */
router.post('/send-tape', (req, res) => {
  try {
    const { player_id, scope = 'local' } = req.body;

    // Get player info
    const player = queryOne(`
      SELECT p.*, s.state as school_state, pr.star_rating
      FROM players p
      JOIN schools s ON p.school_id = s.id
      LEFT JOIN player_recruiting pr ON p.id = pr.player_id
      WHERE p.id = ?
    `, [player_id]);

    if (!player) {
      return res.status(404).json({ error: 'Player not found' });
    }

    // Get existing offers to exclude
    const existingOffers = query(
      'SELECT college_id FROM college_offers WHERE player_id = ?',
      [player_id]
    );
    const excludeIds = existingOffers.map(o => o.college_id);

    // Determine colleges to contact based on scope
    let collegeSql = 'SELECT * FROM colleges WHERE 1=1';
    const collegeParams = [];

    if (scope === 'local') {
      // Within state
      collegeSql += ' AND state = ?';
      collegeParams.push(player.school_state);
    } else if (scope === 'regional') {
      // Regional states (simplified)
      const regionalStates = {
        'TX': ['TX', 'OK', 'AR', 'LA', 'NM'],
        'CA': ['CA', 'AZ', 'NV', 'OR', 'WA'],
        'FL': ['FL', 'GA', 'AL', 'SC', 'TN']
      };
      const states = regionalStates[player.school_state] || [player.school_state];
      collegeSql += ` AND state IN (${states.map(() => '?').join(',')})`;
      collegeParams.push(...states);
    }
    // 'national' = all colleges

    if (excludeIds.length > 0) {
      collegeSql += ` AND id NOT IN (${excludeIds.map(() => '?').join(',')})`;
      collegeParams.push(...excludeIds);
    }

    collegeSql += ' ORDER BY prestige DESC';
    const colleges = query(collegeSql, collegeParams);

    // Determine response based on player overall/stars
    const newOffers = [];
    const watchList = [];
    const noResponse = [];

    colleges.forEach(college => {
      // Calculate chance of offer based on player rating vs college prestige
      const ratingDiff = player.overall - (college.prestige * 8); // prestige 10 = looking for 80+ overall

      let response;
      if (ratingDiff >= 10) {
        // Player is much better than college needs - definite offer
        response = 'offer';
      } else if (ratingDiff >= 0) {
        // Player meets college standards - likely offer
        response = Math.random() < 0.7 ? 'offer' : 'watch_list';
      } else if (ratingDiff >= -10) {
        // Player slightly below standards - maybe watch list
        response = Math.random() < 0.4 ? 'watch_list' : 'no_response';
      } else {
        // Player well below standards - no response
        response = 'no_response';
      }

      if (response === 'offer') {
        newOffers.push(college);
      } else if (response === 'watch_list') {
        watchList.push(college);
      } else {
        noResponse.push(college);
      }
    });

    // Add new offers to database
    const addOfferStmt = db.prepare(`
      INSERT INTO college_offers (player_id, college_id, college_name, college_abbreviation, conference, prestige, offer_date, status)
      VALUES (?, ?, ?, ?, ?, ?, date('now'), 'active')
    `);

    const insertOffers = db.transaction((offers) => {
      for (const college of offers) {
        addOfferStmt.run(player_id, college.id, college.name, college.abbreviation, college.conference, college.prestige);
      }
    });

    insertOffers(newOffers);

    // Update total offers count
    run(`
      UPDATE player_recruiting
      SET total_offers = (SELECT COUNT(*) FROM college_offers WHERE player_id = ? AND status = 'active')
      WHERE player_id = ?
    `, [player_id, player_id]);

    res.json({
      success: true,
      player_id,
      scope,
      results: {
        new_offers: newOffers.map(c => ({ id: c.id, name: c.name, prestige: c.prestige })),
        watch_list: watchList.map(c => ({ id: c.id, name: c.name, prestige: c.prestige })),
        no_response_count: noResponse.length
      },
      total_new_offers: newOffers.length
    });
  } catch (error) {
    console.error('Error sending tape:', error);
    res.status(500).json({ error: 'Failed to send tape' });
  }
});

/**
 * GET /api/recruiting/signing-day
 * Get signing day summary
 */
router.get('/signing-day', (req, res) => {
  try {
    // Get all committed seniors
    const commits = query(`
      SELECT p.id, p.first_name, p.last_name, p.position, p.overall,
             s.name as school_name, s.state as school_state,
             pr.star_rating, pr.committed_college_id, pr.committed_college_name, pr.commit_date,
             c.conference, c.prestige
      FROM players p
      JOIN schools s ON p.school_id = s.id
      JOIN player_recruiting pr ON p.id = pr.player_id
      LEFT JOIN colleges c ON pr.committed_college_id = c.id
      WHERE p.class = 'Senior' AND pr.commitment_status = 'committed'
      ORDER BY pr.star_rating DESC
    `);

    // Group by college
    const byCollege = {};
    commits.forEach(commit => {
      const collegeId = commit.committed_college_id;
      if (!byCollege[collegeId]) {
        byCollege[collegeId] = {
          college_id: collegeId,
          college_name: commit.committed_college_name,
          conference: commit.conference,
          prestige: commit.prestige,
          commits: [],
          total_stars: 0
        };
      }
      byCollege[collegeId].commits.push(commit);
      byCollege[collegeId].total_stars += commit.star_rating;
    });

    // Convert to array and sort by total stars
    const collegeRankings = Object.values(byCollege)
      .sort((a, b) => b.total_stars - a.total_stars)
      .map((college, index) => ({
        ...college,
        class_rank: index + 1,
        average_stars: (college.total_stars / college.commits.length).toFixed(2)
      }));

    res.json({
      total_commits: commits.length,
      top_100: commits.slice(0, 100),
      college_rankings: collegeRankings.slice(0, 50),
      by_position: commits.reduce((acc, c) => {
        acc[c.position] = (acc[c.position] || 0) + 1;
        return acc;
      }, {})
    });
  } catch (error) {
    console.error('Error fetching signing day:', error);
    res.status(500).json({ error: 'Failed to fetch signing day data' });
  }
});

/**
 * POST /api/recruiting/initialize-offers
 * Initialize default Fresno State offers for all eligible players
 */
router.post('/initialize-offers', (req, res) => {
  try {
    const FRESNO_STATE = {
      id: 'FRES',
      name: 'Fresno State',
      abbreviation: 'FRES',
      conference: 'Pac-12',
      prestige: 6
    };

    // Get all eligible players without Fresno State offer
    const eligiblePlayers = query(`
      SELECT p.id, p.overall
      FROM players p
      WHERE (p.class = 'Junior' OR p.class = 'Senior')
        AND p.overall >= 60
        AND NOT EXISTS (
          SELECT 1 FROM college_offers co
          WHERE co.player_id = p.id AND co.college_id = 'FRES'
        )
    `);

    // Add Fresno State offer to each
    const addOfferStmt = db.prepare(`
      INSERT INTO college_offers (player_id, college_id, college_name, college_abbreviation, conference, prestige, offer_date, status)
      VALUES (?, ?, ?, ?, ?, ?, date('now'), 'active')
    `);

    const insertOffers = db.transaction((players) => {
      for (const player of players) {
        addOfferStmt.run(
          player.id,
          FRESNO_STATE.id,
          FRESNO_STATE.name,
          FRESNO_STATE.abbreviation,
          FRESNO_STATE.conference,
          FRESNO_STATE.prestige
        );
      }
    });

    insertOffers(eligiblePlayers);

    // Update total_offers count for all affected players
    run(`
      UPDATE player_recruiting
      SET total_offers = (
        SELECT COUNT(*) FROM college_offers
        WHERE college_offers.player_id = player_recruiting.player_id
        AND college_offers.status = 'active'
      )
      WHERE player_id IN (
        SELECT id FROM players WHERE (class = 'Junior' OR class = 'Senior') AND overall >= 60
      )
    `);

    res.json({
      success: true,
      message: `Added Fresno State offers to ${eligiblePlayers.length} players`,
      players_updated: eligiblePlayers.length
    });
  } catch (error) {
    console.error('Error initializing offers:', error);
    res.status(500).json({ error: 'Failed to initialize offers' });
  }
});

module.exports = router;
