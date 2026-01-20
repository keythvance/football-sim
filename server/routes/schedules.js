/**
 * Schedules API Routes
 * Handles schedule generation and management
 */

const express = require('express');
const router = express.Router();
const { query, queryOne, run, saveDatabase } = require('../database');

/**
 * POST /api/schedules/generate
 * Generate a full season schedule for all schools
 */
router.post('/generate', (req, res) => {
  try {
    const { season_year = 2024 } = req.body;

    // Check if schedule already exists
    const existingGames = queryOne('SELECT COUNT(*) as count FROM games WHERE season_year = ?', [season_year]);
    if (existingGames.count > 0) {
      return res.json({
        success: true,
        message: 'Schedule already exists',
        games_created: 0,
        total_games: existingGames.count
      });
    }

    // Get all schools grouped by state
    const schools = query('SELECT id, name, state, classification, conference FROM schools ORDER BY state, classification');

    if (schools.length === 0) {
      return res.status(400).json({ error: 'No schools found in database' });
    }

    // Group schools by state for regional scheduling
    const byState = {};
    schools.forEach(school => {
      const state = school.state || 'Unknown';
      if (!byState[state]) byState[state] = [];
      byState[state].push(school);
    });

    let gamesCreated = 0;
    const WEEKS_IN_SEASON = 10;

    // For each state, create a round-robin schedule
    Object.entries(byState).forEach(([state, stateSchools]) => {
      if (stateSchools.length < 2) return;

      // Shuffle schools for variety
      const shuffled = [...stateSchools].sort(() => Math.random() - 0.5);

      // Create matchups - each team plays ~8-10 games
      for (let week = 1; week <= WEEKS_IN_SEASON; week++) {
        // Pair up schools for this week
        for (let i = 0; i < shuffled.length - 1; i += 2) {
          const homeTeam = shuffled[i];
          const awayTeam = shuffled[i + 1];

          if (!homeTeam || !awayTeam) continue;

          // Determine if conference game
          const isConference = homeTeam.conference === awayTeam.conference && homeTeam.conference;

          try {
            run(`
              INSERT INTO games (
                home_school_id, away_school_id, season_year, week,
                game_type, status, is_league_game
              ) VALUES (?, ?, ?, ?, 'regular', 'scheduled', ?)
            `, [
              homeTeam.id,
              awayTeam.id,
              season_year,
              week,
              isConference ? 1 : 0
            ]);
            gamesCreated++;
          } catch (e) {
            // Skip duplicate games
          }
        }

        // Rotate the array for next week (keep first fixed, rotate rest)
        if (shuffled.length > 2) {
          const first = shuffled[0];
          const last = shuffled.pop();
          shuffled.splice(1, 0, last);
        }
      }
    });

    // Also create some cross-state matchups for variety (non-conference)
    const allSchools = [...schools].sort(() => Math.random() - 0.5);
    for (let i = 0; i < Math.min(50, allSchools.length / 2); i++) {
      const home = allSchools[i * 2];
      const away = allSchools[i * 2 + 1];

      if (home && away && home.state !== away.state) {
        const week = (i % WEEKS_IN_SEASON) + 1;
        try {
          run(`
            INSERT INTO games (
              home_school_id, away_school_id, season_year, week,
              game_type, status, is_league_game
            ) VALUES (?, ?, ?, ?, 'non_conference', 'scheduled', 0)
          `, [home.id, away.id, season_year, week]);
          gamesCreated++;
        } catch (e) {
          // Skip
        }
      }
    }

    saveDatabase();

    const totalGames = queryOne('SELECT COUNT(*) as count FROM games WHERE season_year = ?', [season_year]);

    res.json({
      success: true,
      message: `Schedule generated for ${season_year}`,
      games_created: gamesCreated,
      total_games: totalGames.count,
      states: Object.keys(byState).length,
      schools: schools.length
    });

  } catch (error) {
    console.error('Error generating schedule:', error);
    res.status(500).json({ error: 'Failed to generate schedule' });
  }
});

/**
 * GET /api/schedules/:year
 * Get schedule for a season
 */
router.get('/:year', (req, res) => {
  try {
    const year = parseInt(req.params.year);
    const { week, school_id } = req.query;

    let sql = `
      SELECT g.*,
             h.name as home_name, h.mascot as home_mascot,
             a.name as away_name, a.mascot as away_mascot
      FROM games g
      JOIN schools h ON g.home_school_id = h.id
      JOIN schools a ON g.away_school_id = a.id
      WHERE g.season_year = ?
    `;
    const params = [year];

    if (week) {
      sql += ' AND g.week = ?';
      params.push(parseInt(week));
    }

    if (school_id) {
      sql += ' AND (g.home_school_id = ? OR g.away_school_id = ?)';
      params.push(school_id, school_id);
    }

    sql += ' ORDER BY g.week, g.id';

    const games = query(sql, params);

    res.json({
      season_year: year,
      total_games: games.length,
      games
    });

  } catch (error) {
    console.error('Error fetching schedule:', error);
    res.status(500).json({ error: 'Failed to fetch schedule' });
  }
});

/**
 * GET /api/schedules/:year/week/:week
 * Get games for a specific week
 */
router.get('/:year/week/:week', (req, res) => {
  try {
    const year = parseInt(req.params.year);
    const week = parseInt(req.params.week);

    const games = query(`
      SELECT g.*,
             h.name as home_name, h.mascot as home_mascot,
             a.name as away_name, a.mascot as away_mascot
      FROM games g
      JOIN schools h ON g.home_school_id = h.id
      JOIN schools a ON g.away_school_id = a.id
      WHERE g.season_year = ? AND g.week = ?
      ORDER BY g.id
    `, [year, week]);

    res.json({
      season_year: year,
      week,
      total_games: games.length,
      games
    });

  } catch (error) {
    console.error('Error fetching week games:', error);
    res.status(500).json({ error: 'Failed to fetch week games' });
  }
});

module.exports = router;
