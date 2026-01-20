/**
 * Seasons API Routes
 * Handles season management, standings, and progression
 */

const express = require('express');
const router = express.Router();
const { query, queryOne, run, db } = require('../database');

/**
 * GET /api/seasons
 * Get all seasons
 */
router.get('/', (req, res) => {
  try {
    const seasons = query('SELECT * FROM seasons ORDER BY year DESC');
    res.json(seasons);
  } catch (error) {
    console.error('Error fetching seasons:', error);
    res.status(500).json({ error: 'Failed to fetch seasons' });
  }
});

/**
 * GET /api/seasons/current
 * Get current active season
 */
router.get('/current', (req, res) => {
  try {
    const season = queryOne('SELECT * FROM seasons WHERE is_current = 1');

    if (!season) {
      return res.status(404).json({ error: 'No active season found' });
    }

    // Get week summary
    const gamesThisWeek = queryOne(`
      SELECT
        COUNT(*) as total_games,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed,
        SUM(CASE WHEN status = 'scheduled' THEN 1 ELSE 0 END) as scheduled
      FROM games
      WHERE season_year = ? AND week = ?
    `, [season.year, season.current_week]);

    res.json({
      ...season,
      week_summary: gamesThisWeek
    });
  } catch (error) {
    console.error('Error fetching current season:', error);
    res.status(500).json({ error: 'Failed to fetch current season' });
  }
});

/**
 * GET /api/seasons/:year
 * Get specific season details
 */
router.get('/:year', (req, res) => {
  try {
    const season = queryOne('SELECT * FROM seasons WHERE year = ?', [parseInt(req.params.year)]);

    if (!season) {
      return res.status(404).json({ error: 'Season not found' });
    }

    res.json(season);
  } catch (error) {
    console.error('Error fetching season:', error);
    res.status(500).json({ error: 'Failed to fetch season' });
  }
});

/**
 * GET /api/seasons/:year/standings
 * Get standings for a season
 */
router.get('/:year/standings', (req, res) => {
  try {
    const { state, classification } = req.query;

    let sql = `
      SELECT ssr.*, s.name, s.mascot, s.classification, s.conference, s.state, s.logo_path,
             (ssr.wins * 1.0 / CASE WHEN (ssr.wins + ssr.losses + ssr.ties) = 0 THEN 1
                                    ELSE (ssr.wins + ssr.losses + ssr.ties) END) as win_pct
      FROM school_season_records ssr
      JOIN schools s ON ssr.school_id = s.id
      WHERE ssr.season_year = ?
    `;
    const params = [parseInt(req.params.year)];

    if (state) {
      sql += ' AND s.state = ?';
      params.push(state);
    }
    if (classification) {
      sql += ' AND s.classification = ?';
      params.push(classification);
    }

    sql += ' ORDER BY ssr.wins DESC, win_pct DESC, ssr.points_for DESC';

    const standings = query(sql, params);

    // Group by classification
    const byClassification = {};
    standings.forEach(team => {
      if (!byClassification[team.classification]) {
        byClassification[team.classification] = [];
      }
      byClassification[team.classification].push(team);
    });

    res.json({
      season_year: parseInt(req.params.year),
      total_teams: standings.length,
      standings,
      by_classification: byClassification
    });
  } catch (error) {
    console.error('Error fetching standings:', error);
    res.status(500).json({ error: 'Failed to fetch standings' });
  }
});

/**
 * GET /api/seasons/:year/leaders
 * Get statistical leaders for a season
 */
router.get('/:year/leaders', (req, res) => {
  try {
    const year = parseInt(req.params.year);

    // Passing leaders
    const passingLeaders = query(`
      SELECT pss.*, p.first_name, p.last_name, p.position, s.name as school_name
      FROM player_season_stats pss
      JOIN players p ON pss.player_id = p.id
      JOIN schools s ON p.school_id = s.id
      WHERE pss.season_year = ? AND pss.passing_yards > 0
      ORDER BY pss.passing_yards DESC
      LIMIT 10
    `, [year]);

    // Rushing leaders
    const rushingLeaders = query(`
      SELECT pss.*, p.first_name, p.last_name, p.position, s.name as school_name
      FROM player_season_stats pss
      JOIN players p ON pss.player_id = p.id
      JOIN schools s ON p.school_id = s.id
      WHERE pss.season_year = ? AND pss.rushing_yards > 0
      ORDER BY pss.rushing_yards DESC
      LIMIT 10
    `, [year]);

    // Receiving leaders
    const receivingLeaders = query(`
      SELECT pss.*, p.first_name, p.last_name, p.position, s.name as school_name
      FROM player_season_stats pss
      JOIN players p ON pss.player_id = p.id
      JOIN schools s ON p.school_id = s.id
      WHERE pss.season_year = ? AND pss.receiving_yards > 0
      ORDER BY pss.receiving_yards DESC
      LIMIT 10
    `, [year]);

    // Tackle leaders
    const tackleLeaders = query(`
      SELECT pss.*, p.first_name, p.last_name, p.position, s.name as school_name
      FROM player_season_stats pss
      JOIN players p ON pss.player_id = p.id
      JOIN schools s ON p.school_id = s.id
      WHERE pss.season_year = ? AND pss.tackles > 0
      ORDER BY pss.tackles DESC
      LIMIT 10
    `, [year]);

    // Sack leaders
    const sackLeaders = query(`
      SELECT pss.*, p.first_name, p.last_name, p.position, s.name as school_name
      FROM player_season_stats pss
      JOIN players p ON pss.player_id = p.id
      JOIN schools s ON p.school_id = s.id
      WHERE pss.season_year = ? AND pss.sacks > 0
      ORDER BY pss.sacks DESC
      LIMIT 10
    `, [year]);

    res.json({
      season_year: year,
      leaders: {
        passing: passingLeaders,
        rushing: rushingLeaders,
        receiving: receivingLeaders,
        tackles: tackleLeaders,
        sacks: sackLeaders
      }
    });
  } catch (error) {
    console.error('Error fetching leaders:', error);
    res.status(500).json({ error: 'Failed to fetch leaders' });
  }
});

/**
 * POST /api/seasons/new
 * Start a new season
 */
router.post('/new', (req, res) => {
  try {
    const { year } = req.body;

    // Check if season already exists
    const existing = queryOne('SELECT * FROM seasons WHERE year = ?', [year]);
    if (existing) {
      return res.status(400).json({ error: 'Season already exists' });
    }

    // Clear current flag from other seasons
    run('UPDATE seasons SET is_current = 0');

    // Create new season
    run(`
      INSERT INTO seasons (year, current_week, phase, is_current, started_at)
      VALUES (?, 0, 'preseason', 1, datetime('now'))
    `, [year]);

    // Initialize season records for all schools
    const schools = query('SELECT id FROM schools');
    const insertRecord = db.prepare(`
      INSERT INTO school_season_records (school_id, season_year, wins, losses, ties, conference_wins, conference_losses, points_for, points_against)
      VALUES (?, ?, 0, 0, 0, 0, 0, 0, 0)
    `);

    const initRecords = db.transaction((schools) => {
      for (const school of schools) {
        insertRecord.run(school.id, year);
      }
    });

    initRecords(schools);

    res.json({
      success: true,
      message: `Season ${year} created`,
      season: {
        year,
        current_week: 0,
        phase: 'preseason',
        is_current: true
      }
    });
  } catch (error) {
    console.error('Error creating season:', error);
    res.status(500).json({ error: 'Failed to create season' });
  }
});

/**
 * POST /api/seasons/:year/advance-week
 * Advance to next week
 */
router.post('/:year/advance-week', (req, res) => {
  try {
    const year = parseInt(req.params.year);

    const season = queryOne('SELECT * FROM seasons WHERE year = ?', [year]);
    if (!season) {
      return res.status(404).json({ error: 'Season not found' });
    }

    // Check if all games this week are complete
    const incompleteGames = queryOne(`
      SELECT COUNT(*) as count FROM games
      WHERE season_year = ? AND week = ? AND status != 'completed'
    `, [year, season.current_week]);

    if (incompleteGames.count > 0 && season.current_week > 0) {
      return res.status(400).json({
        error: 'Cannot advance week',
        message: `${incompleteGames.count} games still pending`,
        incomplete_count: incompleteGames.count
      });
    }

    const newWeek = season.current_week + 1;

    // Determine phase
    let newPhase = season.phase;
    if (newWeek === 1) newPhase = 'regular_season';
    if (newWeek > 10) newPhase = 'playoffs';
    if (newWeek > 14) newPhase = 'offseason';

    run(`
      UPDATE seasons
      SET current_week = ?, phase = ?
      WHERE year = ?
    `, [newWeek, newPhase, year]);

    res.json({
      success: true,
      previous_week: season.current_week,
      current_week: newWeek,
      phase: newPhase
    });
  } catch (error) {
    console.error('Error advancing week:', error);
    res.status(500).json({ error: 'Failed to advance week' });
  }
});

/**
 * POST /api/seasons/:year/end
 * End a season and process offseason
 */
router.post('/:year/end', (req, res) => {
  try {
    const year = parseInt(req.params.year);

    // Update season status
    run(`
      UPDATE seasons
      SET phase = 'completed', is_current = 0, completed_at = datetime('now')
      WHERE year = ?
    `, [year]);

    // Graduate seniors
    run(`
      DELETE FROM players WHERE class = 'Senior'
    `);

    // Advance all other players
    run(`UPDATE players SET class = 'Senior', grade = 12 WHERE class = 'Junior'`);
    run(`UPDATE players SET class = 'Junior', grade = 11 WHERE class = 'Sophomore'`);
    run(`UPDATE players SET class = 'Sophomore', grade = 10 WHERE class = 'Freshman'`);

    // Clear recruiting data for graduated players
    run(`
      DELETE FROM player_recruiting
      WHERE player_id NOT IN (SELECT id FROM players)
    `);
    run(`
      DELETE FROM college_offers
      WHERE player_id NOT IN (SELECT id FROM players)
    `);

    res.json({
      success: true,
      message: `Season ${year} completed`,
      actions: [
        'Seniors graduated',
        'Classes advanced',
        'Recruiting data cleaned'
      ]
    });
  } catch (error) {
    console.error('Error ending season:', error);
    res.status(500).json({ error: 'Failed to end season' });
  }
});

module.exports = router;
