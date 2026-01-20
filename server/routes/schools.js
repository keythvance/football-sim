/**
 * Schools API Routes
 * Handles all school-related endpoints
 */

const express = require('express');
const router = express.Router();
const { query, queryOne, run } = require('../database');

/**
 * GET /api/schools
 * Get all schools with optional filtering
 */
router.get('/', (req, res) => {
  try {
    const { state, classification, conference, search, limit = 100, offset = 0 } = req.query;

    let sql = 'SELECT * FROM schools WHERE 1=1';
    const params = [];

    if (state) {
      sql += ' AND state = ?';
      params.push(state.toUpperCase());
    }
    if (classification) {
      sql += ' AND classification = ?';
      params.push(classification);
    }
    if (conference) {
      sql += ' AND conference = ?';
      params.push(conference);
    }
    if (search) {
      sql += ' AND (name LIKE ? OR mascot LIKE ? OR city LIKE ?)';
      const searchPattern = `%${search}%`;
      params.push(searchPattern, searchPattern, searchPattern);
    }

    sql += ' ORDER BY prestige DESC, name ASC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const schools = query(sql, params);

    // Get total count
    let countSql = 'SELECT COUNT(*) as total FROM schools WHERE 1=1';
    const countParams = [];
    if (state) {
      countSql += ' AND state = ?';
      countParams.push(state.toUpperCase());
    }
    if (classification) {
      countSql += ' AND classification = ?';
      countParams.push(classification);
    }
    if (conference) {
      countSql += ' AND conference = ?';
      countParams.push(conference);
    }
    if (search) {
      countSql += ' AND (name LIKE ? OR mascot LIKE ? OR city LIKE ?)';
      const searchPattern = `%${search}%`;
      countParams.push(searchPattern, searchPattern, searchPattern);
    }

    const { total } = queryOne(countSql, countParams);

    res.json({
      schools,
      pagination: {
        total,
        limit: parseInt(limit),
        offset: parseInt(offset),
        hasMore: parseInt(offset) + schools.length < total
      }
    });
  } catch (error) {
    console.error('Error fetching schools:', error);
    res.status(500).json({ error: 'Failed to fetch schools' });
  }
});

/**
 * GET /api/schools/:id
 * Get single school by ID
 */
router.get('/:id', (req, res) => {
  try {
    const school = queryOne('SELECT * FROM schools WHERE id = ?', [req.params.id]);

    if (!school) {
      return res.status(404).json({ error: 'School not found' });
    }

    // Get roster count
    const { player_count } = queryOne(
      'SELECT COUNT(*) as player_count FROM players WHERE school_id = ?',
      [req.params.id]
    );

    // Get current season record
    const record = queryOne(
      'SELECT * FROM school_season_records WHERE school_id = ? ORDER BY season_year DESC LIMIT 1',
      [req.params.id]
    );

    res.json({
      ...school,
      player_count,
      current_record: record || { wins: 0, losses: 0, ties: 0 }
    });
  } catch (error) {
    console.error('Error fetching school:', error);
    res.status(500).json({ error: 'Failed to fetch school' });
  }
});

/**
 * GET /api/schools/:id/roster
 * Get full roster for a school
 * Query params:
 *   - level: 'varsity' (default), 'jv', 'freshman', or 'all'
 *   - position: filter by position
 *   - class: filter by class (Freshman, Sophomore, Junior, Senior)
 *   - sort: column to sort by (default: overall)
 *   - order: 'asc' or 'desc' (default: desc)
 */
router.get('/:id/roster', (req, res) => {
  try {
    const { level = 'varsity', position, class: playerClass, sort = 'overall', order = 'desc' } = req.query;

    let sql = `
      SELECT p.*, pr.star_rating, pr.commitment_status, pr.total_offers
      FROM players p
      LEFT JOIN player_recruiting pr ON p.id = pr.player_id
      WHERE p.school_id = ?
    `;
    const params = [req.params.id];

    // Filter by level unless 'all' is specified
    if (level && level !== 'all') {
      sql += ' AND p.level = ?';
      params.push(level);
    }

    if (position) {
      sql += ' AND p.position = ?';
      params.push(position);
    }
    if (playerClass) {
      sql += ' AND p.class = ?';
      params.push(playerClass);
    }

    // Validate sort column
    const validSorts = ['overall', 'speed', 'first_name', 'last_name', 'position', 'class', 'jersey_number'];
    const sortCol = validSorts.includes(sort) ? sort : 'overall';
    const sortOrder = order.toLowerCase() === 'asc' ? 'ASC' : 'DESC';

    sql += ` ORDER BY p.${sortCol} ${sortOrder}`;

    const roster = query(sql, params);

    // Group by position
    const byPosition = {};
    roster.forEach(player => {
      if (!byPosition[player.position]) {
        byPosition[player.position] = [];
      }
      byPosition[player.position].push(player);
    });

    // Get counts for all levels
    const levelCounts = query(`
      SELECT level, COUNT(*) as count
      FROM players
      WHERE school_id = ?
      GROUP BY level
    `, [req.params.id]);

    const counts = {
      varsity: 0,
      jv: 0,
      freshman: 0
    };
    levelCounts.forEach(lc => {
      counts[lc.level] = lc.count;
    });

    res.json({
      school_id: req.params.id,
      level: level,
      total_players: roster.length,
      level_counts: counts,
      roster,
      by_position: byPosition
    });
  } catch (error) {
    console.error('Error fetching roster:', error);
    res.status(500).json({ error: 'Failed to fetch roster' });
  }
});

/**
 * GET /api/schools/:id/coaches
 * Get coaching staff for a school
 */
router.get('/:id/coaches', (req, res) => {
  try {
    const coaches = query(`
      SELECT *
      FROM coaches
      WHERE school_id = ?
      ORDER BY
        CASE role
          WHEN 'Head Coach' THEN 1
          WHEN 'Offensive Coordinator' THEN 2
          WHEN 'Defensive Coordinator' THEN 3
          ELSE 4
        END
    `, [req.params.id]);

    res.json({
      school_id: req.params.id,
      total_coaches: coaches.length,
      coaches
    });
  } catch (error) {
    console.error('Error fetching coaches:', error);
    res.status(500).json({ error: 'Failed to fetch coaches' });
  }
});

/**
 * GET /api/schools/:id/schedule
 * Get schedule for a school
 */
router.get('/:id/schedule', (req, res) => {
  try {
    const { season_year } = req.query;

    let sql = `
      SELECT g.*,
        home.name as home_name, home.mascot as home_mascot,
        away.name as away_name, away.mascot as away_mascot
      FROM games g
      JOIN schools home ON g.home_school_id = home.id
      JOIN schools away ON g.away_school_id = away.id
      WHERE (g.home_school_id = ? OR g.away_school_id = ?)
    `;
    const params = [req.params.id, req.params.id];

    if (season_year) {
      sql += ' AND g.season_year = ?';
      params.push(parseInt(season_year));
    }

    sql += ' ORDER BY g.week ASC';

    const games = query(sql, params);

    res.json({
      school_id: req.params.id,
      season_year: season_year || 'all',
      total_games: games.length,
      schedule: games
    });
  } catch (error) {
    console.error('Error fetching schedule:', error);
    res.status(500).json({ error: 'Failed to fetch schedule' });
  }
});

/**
 * GET /api/schools/:id/trophies
 * Get trophy room for a school
 */
router.get('/:id/trophies', (req, res) => {
  try {
    const trophies = query(
      'SELECT * FROM trophies WHERE school_id = ? ORDER BY season_year DESC',
      [req.params.id]
    );

    // Group by type
    const championships = trophies.filter(t => t.trophy_type === 'state_championship');
    const rivalryTrophies = trophies.filter(t => t.trophy_type === 'rivalry');
    const other = trophies.filter(t => !['state_championship', 'rivalry'].includes(t.trophy_type));

    res.json({
      school_id: req.params.id,
      total_trophies: trophies.length,
      state_championships: championships.length,
      trophies,
      by_type: {
        championships,
        rivalry: rivalryTrophies,
        other
      }
    });
  } catch (error) {
    console.error('Error fetching trophies:', error);
    res.status(500).json({ error: 'Failed to fetch trophies' });
  }
});

/**
 * GET /api/schools/states/list
 * Get all available states
 */
router.get('/states/list', (req, res) => {
  try {
    const states = query('SELECT DISTINCT state, COUNT(*) as school_count FROM schools GROUP BY state ORDER BY state');
    res.json(states);
  } catch (error) {
    console.error('Error fetching states:', error);
    res.status(500).json({ error: 'Failed to fetch states' });
  }
});

/**
 * GET /api/schools/classifications/list
 * Get all classifications
 */
router.get('/classifications/list', (req, res) => {
  try {
    const { state } = req.query;
    let sql = 'SELECT DISTINCT classification, COUNT(*) as school_count FROM schools';
    const params = [];

    if (state) {
      sql += ' WHERE state = ?';
      params.push(state);
    }

    sql += ' GROUP BY classification ORDER BY classification DESC';

    const classifications = query(sql, params);
    res.json(classifications);
  } catch (error) {
    console.error('Error fetching classifications:', error);
    res.status(500).json({ error: 'Failed to fetch classifications' });
  }
});

module.exports = router;
