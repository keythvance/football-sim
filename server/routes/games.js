/**
 * Games API Routes
 * Handles game scheduling, results, and stats
 */

const express = require('express');
const router = express.Router();
const { query, queryOne, run } = require('../database');

/**
 * GET /api/games
 * Get games with optional filtering
 */
router.get('/', (req, res) => {
  try {
    const { season_year, week, school_id, status, game_type, limit = 50, offset = 0 } = req.query;

    let sql = `
      SELECT g.*,
        home.name as home_name, home.mascot as home_mascot, home.logo_path as home_logo,
        away.name as away_name, away.mascot as away_mascot, away.logo_path as away_logo
      FROM games g
      JOIN schools home ON g.home_school_id = home.id
      JOIN schools away ON g.away_school_id = away.id
      WHERE 1=1
    `;
    const params = [];

    if (season_year) {
      sql += ' AND g.season_year = ?';
      params.push(parseInt(season_year));
    }
    if (week) {
      sql += ' AND g.week = ?';
      params.push(parseInt(week));
    }
    if (school_id) {
      sql += ' AND (g.home_school_id = ? OR g.away_school_id = ?)';
      params.push(school_id, school_id);
    }
    if (status) {
      sql += ' AND g.status = ?';
      params.push(status);
    }
    if (game_type) {
      sql += ' AND g.game_type = ?';
      params.push(game_type);
    }

    sql += ' ORDER BY g.season_year DESC, g.week ASC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const games = query(sql, params);

    res.json({
      total: games.length,
      games
    });
  } catch (error) {
    console.error('Error fetching games:', error);
    res.status(500).json({ error: 'Failed to fetch games' });
  }
});

/**
 * GET /api/games/:id
 * Get single game with full details
 */
router.get('/:id', (req, res) => {
  try {
    const game = queryOne(`
      SELECT g.*,
        home.name as home_name, home.mascot as home_mascot, home.logo_path as home_logo,
        home.primary_color as home_color, home.stadium_name,
        away.name as away_name, away.mascot as away_mascot, away.logo_path as away_logo,
        away.primary_color as away_color
      FROM games g
      JOIN schools home ON g.home_school_id = home.id
      JOIN schools away ON g.away_school_id = away.id
      WHERE g.id = ?
    `, [req.params.id]);

    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }

    // Get team stats
    const homeStats = queryOne(
      'SELECT * FROM game_stats WHERE game_id = ? AND school_id = ?',
      [req.params.id, game.home_school_id]
    );
    const awayStats = queryOne(
      'SELECT * FROM game_stats WHERE game_id = ? AND school_id = ?',
      [req.params.id, game.away_school_id]
    );

    res.json({
      game,
      team_stats: {
        home: homeStats || {},
        away: awayStats || {}
      }
    });
  } catch (error) {
    console.error('Error fetching game:', error);
    res.status(500).json({ error: 'Failed to fetch game' });
  }
});

/**
 * GET /api/games/:id/play-by-play
 * Get play-by-play for a game
 */
router.get('/:id/play-by-play', (req, res) => {
  try {
    const plays = query(`
      SELECT pbp.*,
        p1.first_name as primary_player_first, p1.last_name as primary_player_last, p1.position as primary_player_pos,
        p2.first_name as secondary_player_first, p2.last_name as secondary_player_last
      FROM play_by_play pbp
      LEFT JOIN players p1 ON pbp.primary_player_id = p1.id
      LEFT JOIN players p2 ON pbp.secondary_player_id = p2.id
      WHERE pbp.game_id = ?
      ORDER BY pbp.id ASC
    `, [req.params.id]);

    // Group by quarter
    const byQuarter = { 1: [], 2: [], 3: [], 4: [] };
    plays.forEach(play => {
      if (byQuarter[play.quarter]) {
        byQuarter[play.quarter].push(play);
      }
    });

    res.json({
      game_id: req.params.id,
      total_plays: plays.length,
      plays,
      by_quarter: byQuarter
    });
  } catch (error) {
    console.error('Error fetching play-by-play:', error);
    res.status(500).json({ error: 'Failed to fetch play-by-play' });
  }
});

/**
 * GET /api/games/:id/box-score
 * Get box score (player stats) for a game
 */
router.get('/:id/box-score', (req, res) => {
  try {
    const game = queryOne('SELECT * FROM games WHERE id = ?', [req.params.id]);

    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }

    // Get player stats for both teams
    const homePlayerStats = query(`
      SELECT pgs.*, p.first_name, p.last_name, p.position, p.jersey_number
      FROM player_game_stats pgs
      JOIN players p ON pgs.player_id = p.id
      WHERE pgs.game_id = ? AND pgs.school_id = ?
      ORDER BY p.position, p.last_name
    `, [req.params.id, game.home_school_id]);

    const awayPlayerStats = query(`
      SELECT pgs.*, p.first_name, p.last_name, p.position, p.jersey_number
      FROM player_game_stats pgs
      JOIN players p ON pgs.player_id = p.id
      WHERE pgs.game_id = ? AND pgs.school_id = ?
      ORDER BY p.position, p.last_name
    `, [req.params.id, game.away_school_id]);

    // Organize stats by category
    const organizeStats = (stats) => ({
      passing: stats.filter(s => s.passing_attempts > 0),
      rushing: stats.filter(s => s.rushing_attempts > 0),
      receiving: stats.filter(s => s.receptions > 0),
      defense: stats.filter(s => s.tackles > 0 || s.sacks > 0 || s.interceptions_caught > 0),
      kicking: stats.filter(s => s.fg_attempts > 0 || s.xp_attempts > 0 || s.punts > 0),
      returns: stats.filter(s => s.kick_returns > 0 || s.punt_returns > 0)
    });

    res.json({
      game_id: req.params.id,
      home: {
        school_id: game.home_school_id,
        score: game.home_score,
        stats: organizeStats(homePlayerStats)
      },
      away: {
        school_id: game.away_school_id,
        score: game.away_score,
        stats: organizeStats(awayPlayerStats)
      }
    });
  } catch (error) {
    console.error('Error fetching box score:', error);
    res.status(500).json({ error: 'Failed to fetch box score' });
  }
});

/**
 * GET /api/games/week/:season/:week
 * Get all games for a specific week
 */
router.get('/week/:season/:week', (req, res) => {
  try {
    const games = query(`
      SELECT g.*,
        home.name as home_name, home.mascot as home_mascot, home.logo_path as home_logo,
        home.classification as home_class,
        away.name as away_name, away.mascot as away_mascot, away.logo_path as away_logo,
        away.classification as away_class
      FROM games g
      JOIN schools home ON g.home_school_id = home.id
      JOIN schools away ON g.away_school_id = away.id
      WHERE g.season_year = ? AND g.week = ?
      ORDER BY home.classification DESC, home.name ASC
    `, [parseInt(req.params.season), parseInt(req.params.week)]);

    // Group by classification
    const byClassification = {};
    games.forEach(game => {
      const cls = game.home_class;
      if (!byClassification[cls]) {
        byClassification[cls] = [];
      }
      byClassification[cls].push(game);
    });

    res.json({
      season_year: parseInt(req.params.season),
      week: parseInt(req.params.week),
      total_games: games.length,
      games,
      by_classification: byClassification
    });
  } catch (error) {
    console.error('Error fetching week games:', error);
    res.status(500).json({ error: 'Failed to fetch week games' });
  }
});

/**
 * POST /api/games/:id/result
 * Record game result (for manual entry or sim override)
 */
router.post('/:id/result', (req, res) => {
  try {
    const { home_score, away_score } = req.body;

    if (home_score === undefined || away_score === undefined) {
      return res.status(400).json({ error: 'home_score and away_score required' });
    }

    run(`
      UPDATE games
      SET home_score = ?, away_score = ?, status = 'completed', played_at = datetime('now')
      WHERE id = ?
    `, [home_score, away_score, req.params.id]);

    // Update season records
    const game = queryOne('SELECT * FROM games WHERE id = ?', [req.params.id]);

    // Home team record update
    if (home_score > away_score) {
      run(`
        UPDATE school_season_records
        SET wins = wins + 1, points_for = points_for + ?, points_against = points_against + ?
        WHERE school_id = ? AND season_year = ?
      `, [home_score, away_score, game.home_school_id, game.season_year]);

      run(`
        UPDATE school_season_records
        SET losses = losses + 1, points_for = points_for + ?, points_against = points_against + ?
        WHERE school_id = ? AND season_year = ?
      `, [away_score, home_score, game.away_school_id, game.season_year]);
    } else if (away_score > home_score) {
      run(`
        UPDATE school_season_records
        SET losses = losses + 1, points_for = points_for + ?, points_against = points_against + ?
        WHERE school_id = ? AND season_year = ?
      `, [home_score, away_score, game.home_school_id, game.season_year]);

      run(`
        UPDATE school_season_records
        SET wins = wins + 1, points_for = points_for + ?, points_against = points_against + ?
        WHERE school_id = ? AND season_year = ?
      `, [away_score, home_score, game.away_school_id, game.season_year]);
    } else {
      // Tie
      run(`
        UPDATE school_season_records
        SET ties = ties + 1, points_for = points_for + ?, points_against = points_against + ?
        WHERE school_id = ? AND season_year = ?
      `, [home_score, away_score, game.home_school_id, game.season_year]);

      run(`
        UPDATE school_season_records
        SET ties = ties + 1, points_for = points_for + ?, points_against = points_against + ?
        WHERE school_id = ? AND season_year = ?
      `, [away_score, home_score, game.away_school_id, game.season_year]);
    }

    res.json({
      success: true,
      game_id: req.params.id,
      final_score: {
        home: home_score,
        away: away_score
      }
    });
  } catch (error) {
    console.error('Error recording result:', error);
    res.status(500).json({ error: 'Failed to record result' });
  }
});

module.exports = router;
