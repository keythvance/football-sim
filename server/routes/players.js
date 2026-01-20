/**
 * Players API Routes
 * Handles all player-related endpoints
 */

const express = require('express');
const router = express.Router();
const { query, queryOne, run, transaction, db } = require('../database');

/**
 * GET /api/players/:id
 * Get single player with full details
 */
router.get('/:id', (req, res) => {
  try {
    const player = queryOne(`
      SELECT p.*, s.name as school_name, s.mascot as school_mascot,
             s.primary_color, s.secondary_color, s.logo_path as school_logo
      FROM players p
      JOIN schools s ON p.school_id = s.id
      WHERE p.id = ?
    `, [req.params.id]);

    if (!player) {
      return res.status(404).json({ error: 'Player not found' });
    }

    // Get recruiting info
    const recruiting = queryOne(
      'SELECT * FROM player_recruiting WHERE player_id = ?',
      [req.params.id]
    );

    // Get college offers
    const offers = query(
      'SELECT * FROM college_offers WHERE player_id = ? AND status = ? ORDER BY prestige DESC',
      [req.params.id, 'active']
    );

    // Get season stats
    const seasonStats = query(
      'SELECT * FROM player_season_stats WHERE player_id = ? ORDER BY season_year DESC',
      [req.params.id]
    );

    res.json({
      ...player,
      recruiting: recruiting || {
        star_rating: 0,
        commitment_status: 'uncommitted',
        total_offers: 0
      },
      offers,
      season_stats: seasonStats
    });
  } catch (error) {
    console.error('Error fetching player:', error);
    res.status(500).json({ error: 'Failed to fetch player' });
  }
});

/**
 * GET /api/players/:id/offers
 * Get all college offers for a player
 */
router.get('/:id/offers', (req, res) => {
  try {
    const offers = query(`
      SELECT co.*, c.logo_path as college_logo, c.city, c.state, c.latitude, c.longitude
      FROM college_offers co
      JOIN colleges c ON co.college_id = c.id
      WHERE co.player_id = ? AND co.status = ?
      ORDER BY co.prestige DESC
    `, [req.params.id, 'active']);

    const recruiting = queryOne(
      'SELECT * FROM player_recruiting WHERE player_id = ?',
      [req.params.id]
    );

    res.json({
      player_id: req.params.id,
      total_offers: offers.length,
      recruiting_info: recruiting,
      offers
    });
  } catch (error) {
    console.error('Error fetching offers:', error);
    res.status(500).json({ error: 'Failed to fetch offers' });
  }
});

/**
 * POST /api/players/:id/offers
 * Add a new college offer to a player
 */
router.post('/:id/offers', (req, res) => {
  try {
    const { college_id } = req.body;

    // Get college info
    const college = queryOne('SELECT * FROM colleges WHERE id = ?', [college_id]);
    if (!college) {
      return res.status(404).json({ error: 'College not found' });
    }

    // Check if offer already exists
    const existingOffer = queryOne(
      'SELECT * FROM college_offers WHERE player_id = ? AND college_id = ?',
      [req.params.id, college_id]
    );

    if (existingOffer) {
      return res.status(400).json({ error: 'Player already has offer from this college' });
    }

    // Add offer
    const result = run(`
      INSERT INTO college_offers (player_id, college_id, college_name, college_abbreviation, conference, prestige, offer_date, status)
      VALUES (?, ?, ?, ?, ?, ?, date('now'), 'active')
    `, [req.params.id, college.id, college.name, college.abbreviation, college.conference, college.prestige]);

    // Update total offers count
    run(`
      UPDATE player_recruiting
      SET total_offers = (SELECT COUNT(*) FROM college_offers WHERE player_id = ? AND status = 'active')
      WHERE player_id = ?
    `, [req.params.id, req.params.id]);

    res.json({
      success: true,
      message: `Offer added from ${college.name}`,
      offer_id: result.lastInsertRowid
    });
  } catch (error) {
    console.error('Error adding offer:', error);
    res.status(500).json({ error: 'Failed to add offer' });
  }
});

/**
 * POST /api/players/:id/commit
 * Commit player to a college
 */
router.post('/:id/commit', (req, res) => {
  try {
    const { college_id } = req.body;

    // Verify player has offer from this college
    const offer = queryOne(
      'SELECT * FROM college_offers WHERE player_id = ? AND college_id = ? AND status = ?',
      [req.params.id, college_id, 'active']
    );

    if (!offer) {
      return res.status(400).json({ error: 'Player does not have offer from this college' });
    }

    // Update recruiting record
    run(`
      UPDATE player_recruiting
      SET commitment_status = 'committed',
          committed_college_id = ?,
          committed_college_name = ?,
          commit_date = date('now')
      WHERE player_id = ?
    `, [college_id, offer.college_name, req.params.id]);

    res.json({
      success: true,
      message: `Player committed to ${offer.college_name}`,
      commitment: {
        college_id,
        college_name: offer.college_name,
        commit_date: new Date().toISOString().split('T')[0]
      }
    });
  } catch (error) {
    console.error('Error committing player:', error);
    res.status(500).json({ error: 'Failed to commit player' });
  }
});

/**
 * GET /api/players/:id/stats/:season
 * Get player stats for a specific season
 */
router.get('/:id/stats/:season', (req, res) => {
  try {
    const stats = queryOne(
      'SELECT * FROM player_season_stats WHERE player_id = ? AND season_year = ?',
      [req.params.id, parseInt(req.params.season)]
    );

    if (!stats) {
      return res.status(404).json({ error: 'No stats found for this season' });
    }

    // Get game-by-game stats
    const gameStats = query(`
      SELECT pgs.*, g.week, g.game_type,
             CASE WHEN g.home_school_id = pgs.school_id THEN away.name ELSE home.name END as opponent
      FROM player_game_stats pgs
      JOIN games g ON pgs.game_id = g.id
      JOIN schools home ON g.home_school_id = home.id
      JOIN schools away ON g.away_school_id = away.id
      WHERE pgs.player_id = ? AND g.season_year = ?
      ORDER BY g.week ASC
    `, [req.params.id, parseInt(req.params.season)]);

    res.json({
      season_totals: stats,
      game_by_game: gameStats
    });
  } catch (error) {
    console.error('Error fetching player stats:', error);
    res.status(500).json({ error: 'Failed to fetch player stats' });
  }
});

/**
 * GET /api/players/search
 * Search players by name
 */
router.get('/search', (req, res) => {
  try {
    const { q, position, state, min_overall, limit = 50 } = req.query;

    if (!q || q.length < 2) {
      return res.status(400).json({ error: 'Search query must be at least 2 characters' });
    }

    let sql = `
      SELECT p.*, s.name as school_name, s.state as school_state,
             pr.star_rating, pr.total_offers
      FROM players p
      JOIN schools s ON p.school_id = s.id
      LEFT JOIN player_recruiting pr ON p.id = pr.player_id
      WHERE (p.first_name LIKE ? OR p.last_name LIKE ? OR (p.first_name || ' ' || p.last_name) LIKE ?)
    `;
    const searchTerm = `%${q}%`;
    const params = [searchTerm, searchTerm, searchTerm];

    if (position) {
      sql += ' AND p.position = ?';
      params.push(position);
    }
    if (state) {
      sql += ' AND s.state = ?';
      params.push(state);
    }
    if (min_overall) {
      sql += ' AND p.overall >= ?';
      params.push(parseInt(min_overall));
    }

    sql += ' ORDER BY p.overall DESC LIMIT ?';
    params.push(parseInt(limit));

    const players = query(sql, params);

    res.json({
      query: q,
      total_results: players.length,
      players
    });
  } catch (error) {
    console.error('Error searching players:', error);
    res.status(500).json({ error: 'Failed to search players' });
  }
});

/**
 * GET /api/players/top/:position
 * Get top players by position
 */
router.get('/top/:position', (req, res) => {
  try {
    const { state, class: playerClass, limit = 25 } = req.query;

    let sql = `
      SELECT p.*, s.name as school_name, s.state as school_state,
             pr.star_rating, pr.national_rank, pr.position_rank, pr.state_rank, pr.total_offers
      FROM players p
      JOIN schools s ON p.school_id = s.id
      LEFT JOIN player_recruiting pr ON p.id = pr.player_id
      WHERE p.position = ?
    `;
    const params = [req.params.position.toUpperCase()];

    if (state) {
      sql += ' AND s.state = ?';
      params.push(state);
    }
    if (playerClass) {
      sql += ' AND p.class = ?';
      params.push(playerClass);
    }

    sql += ' ORDER BY p.overall DESC LIMIT ?';
    params.push(parseInt(limit));

    const players = query(sql, params);

    res.json({
      position: req.params.position.toUpperCase(),
      filters: { state, class: playerClass },
      total: players.length,
      players
    });
  } catch (error) {
    console.error('Error fetching top players:', error);
    res.status(500).json({ error: 'Failed to fetch top players' });
  }
});

/**
 * PUT /api/players/jerseys
 * Bulk update jersey numbers
 */
router.put('/jerseys', (req, res) => {
  try {
    const { assignments } = req.body;

    if (!assignments || typeof assignments !== 'object') {
      return res.status(400).json({ error: 'Invalid assignments data' });
    }

    let updated = 0;
    Object.entries(assignments).forEach(([playerId, jerseyNumber]) => {
      if (jerseyNumber !== null && jerseyNumber !== undefined) {
        run(
          'UPDATE players SET jersey_number = ? WHERE id = ?',
          [parseInt(jerseyNumber), playerId]
        );
        updated++;
      }
    });

    res.json({
      success: true,
      message: `Updated ${updated} jersey numbers`
    });
  } catch (error) {
    console.error('Error updating jerseys:', error);
    res.status(500).json({ error: 'Failed to update jersey numbers' });
  }
});

/**
 * PUT /api/players/:id/jersey
 * Update single player's jersey number
 */
router.put('/:id/jersey', (req, res) => {
  try {
    const { jersey_number } = req.body;

    // Check if player exists
    const player = queryOne('SELECT id FROM players WHERE id = ?', [req.params.id]);
    if (!player) {
      return res.status(404).json({ error: 'Player not found' });
    }

    run(
      'UPDATE players SET jersey_number = ? WHERE id = ?',
      [jersey_number, req.params.id]
    );

    res.json({
      success: true,
      message: 'Jersey number updated',
      player_id: req.params.id,
      jersey_number
    });
  } catch (error) {
    console.error('Error updating jersey:', error);
    res.status(500).json({ error: 'Failed to update jersey number' });
  }
});

module.exports = router;
