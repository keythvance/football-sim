/**
 * Simulation API Routes
 * Handles play-by-play game simulation
 */

const express = require('express');
const router = express.Router();
const { query, queryOne, run, db } = require('../database');

// Play type definitions
const PLAY_TYPES = {
  OFFENSE: {
    RUN_INSIDE: { name: 'Inside Run', baseYards: 3.5, variance: 4 },
    RUN_OUTSIDE: { name: 'Outside Run', baseYards: 4, variance: 6 },
    PASS_SHORT: { name: 'Short Pass', baseYards: 5, variance: 5, completionBase: 0.65 },
    PASS_MEDIUM: { name: 'Medium Pass', baseYards: 12, variance: 8, completionBase: 0.55 },
    PASS_DEEP: { name: 'Deep Pass', baseYards: 25, variance: 15, completionBase: 0.35 },
    SCREEN: { name: 'Screen Pass', baseYards: 6, variance: 8, completionBase: 0.70 }
  },
  DEFENSE: {
    BASE_43: { name: '4-3 Base', runMod: 0, passMod: 0 },
    NICKEL: { name: 'Nickel', runMod: -5, passMod: 5 },
    DIME: { name: 'Dime', runMod: -10, passMod: 10 },
    GOAL_LINE: { name: 'Goal Line', runMod: 15, passMod: -10 },
    BLITZ: { name: 'Blitz', runMod: 5, passMod: -5, sackChance: 0.15 },
    PREVENT: { name: 'Prevent', runMod: -15, passMod: 15, bigPlayMod: -20 },
    COVER_2: { name: 'Cover 2', runMod: 0, passMod: 5 }
  }
};

/**
 * POST /api/simulation/play
 * Simulate a single play
 */
router.post('/play', (req, res) => {
  try {
    const { game_id, offense_play, defense_play, quarter, time_remaining, down, distance, yard_line, possession_school_id } = req.body;

    // Get team rosters for the play
    const offenseStarters = query(`
      SELECT * FROM players WHERE school_id = ? AND is_starter = 1
    `, [possession_school_id]);

    const game = queryOne('SELECT * FROM games WHERE id = ?', [game_id]);
    const defenseSchoolId = game.home_school_id === possession_school_id
      ? game.away_school_id
      : game.home_school_id;

    const defenseStarters = query(`
      SELECT * FROM players WHERE school_id = ? AND is_starter = 1
    `, [defenseSchoolId]);

    // Get play definitions
    const offPlayDef = PLAY_TYPES.OFFENSE[offense_play] || PLAY_TYPES.OFFENSE.RUN_INSIDE;
    const defPlayDef = PLAY_TYPES.DEFENSE[defense_play] || PLAY_TYPES.DEFENSE.BASE_43;

    // Calculate play result
    const result = calculatePlayResult(offPlayDef, defPlayDef, offenseStarters, defenseStarters, {
      down, distance, yard_line
    });

    // Determine new game state
    const newYardLine = Math.min(100, Math.max(0, yard_line + result.yards));
    const isFirstDown = result.yards >= distance;
    const isTouchdown = newYardLine >= 100;
    const isTurnoverOnDowns = !isFirstDown && down === 4 && !result.isTurnover;
    const isSafety = newYardLine <= 0;

    // Build play description
    const description = generatePlayDescription(result, offPlayDef, offense_play.includes('PASS'));

    // Save play to database
    const playResult = run(`
      INSERT INTO play_by_play (game_id, quarter, time_remaining, down, distance, yard_line, possession_school_id, play_type, play_call, result, yards_gained, is_touchdown, is_turnover, is_first_down, primary_player_id, secondary_player_id, description)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      game_id, quarter, time_remaining, down, distance, yard_line, possession_school_id,
      offense_play.includes('PASS') ? 'pass' : 'run',
      offense_play,
      result.outcome,
      result.yards,
      isTouchdown ? 1 : 0,
      result.isTurnover ? 1 : 0,
      isFirstDown ? 1 : 0,
      result.primaryPlayer?.id || null,
      result.secondaryPlayer?.id || null,
      description
    ]);

    // Calculate next game state
    let nextDown = isFirstDown ? 1 : down + 1;
    let nextDistance = isFirstDown ? 10 : distance - result.yards;
    let nextYardLine = newYardLine;
    let nextPossession = possession_school_id;

    if (isTouchdown) {
      // Score and kick extra point
      nextDown = 0;
      nextDistance = 0;
      nextYardLine = 0;
    } else if (result.isTurnover || isTurnoverOnDowns) {
      nextPossession = defenseSchoolId;
      nextDown = 1;
      nextDistance = 10;
      nextYardLine = 100 - newYardLine;
    } else if (isSafety) {
      nextPossession = defenseSchoolId;
      nextDown = 1;
      nextDistance = 10;
      nextYardLine = 20;
    }

    res.json({
      play_id: playResult.lastInsertRowid,
      result: {
        type: result.outcome,
        yards: result.yards,
        description,
        is_touchdown: isTouchdown,
        is_turnover: result.isTurnover,
        is_first_down: isFirstDown,
        is_safety: isSafety,
        turnover_on_downs: isTurnoverOnDowns
      },
      next_state: {
        down: nextDown,
        distance: nextDistance,
        yard_line: nextYardLine,
        possession: nextPossession
      },
      players_involved: {
        primary: result.primaryPlayer,
        secondary: result.secondaryPlayer
      }
    });
  } catch (error) {
    console.error('Error simulating play:', error);
    res.status(500).json({ error: 'Failed to simulate play' });
  }
});

/**
 * POST /api/simulation/game
 * Simulate an entire game
 */
router.post('/game', (req, res) => {
  try {
    const { game_id } = req.body;

    const game = queryOne('SELECT * FROM games WHERE id = ?', [game_id]);
    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }

    // Get team ratings
    const homeRating = calculateTeamRating(game.home_school_id);
    const awayRating = calculateTeamRating(game.away_school_id);

    // Simulate game with simplified model
    const result = simulateFullGame(homeRating, awayRating, game);

    // Update game record
    run(`
      UPDATE games
      SET home_score = ?, away_score = ?, status = 'completed', played_at = datetime('now')
      WHERE id = ?
    `, [result.homeScore, result.awayScore, game_id]);

    // Update team stats
    run(`
      INSERT INTO game_stats (game_id, school_id, total_yards, passing_yards, rushing_yards, first_downs, turnovers)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [game_id, game.home_school_id, result.homeStats.totalYards, result.homeStats.passingYards,
        result.homeStats.rushingYards, result.homeStats.firstDowns, result.homeStats.turnovers]);

    run(`
      INSERT INTO game_stats (game_id, school_id, total_yards, passing_yards, rushing_yards, first_downs, turnovers)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [game_id, game.away_school_id, result.awayStats.totalYards, result.awayStats.passingYards,
        result.awayStats.rushingYards, result.awayStats.firstDowns, result.awayStats.turnovers]);

    // Update season records
    updateSeasonRecord(game.home_school_id, game.season_year, result.homeScore, result.awayScore);
    updateSeasonRecord(game.away_school_id, game.season_year, result.awayScore, result.homeScore);

    res.json({
      game_id,
      final_score: {
        home: result.homeScore,
        away: result.awayScore
      },
      stats: {
        home: result.homeStats,
        away: result.awayStats
      },
      summary: result.summary
    });
  } catch (error) {
    console.error('Error simulating game:', error);
    res.status(500).json({ error: 'Failed to simulate game' });
  }
});

/**
 * POST /api/simulation/week
 * Simulate all games in a week
 */
router.post('/week', (req, res) => {
  try {
    const { season_year, week } = req.body;

    const games = query(`
      SELECT * FROM games
      WHERE season_year = ? AND week = ? AND status = 'scheduled'
    `, [season_year, week]);

    const results = [];

    games.forEach(game => {
      const homeRating = calculateTeamRating(game.home_school_id);
      const awayRating = calculateTeamRating(game.away_school_id);
      const result = simulateFullGame(homeRating, awayRating, game);

      // Update game
      run(`
        UPDATE games SET home_score = ?, away_score = ?, status = 'completed', played_at = datetime('now')
        WHERE id = ?
      `, [result.homeScore, result.awayScore, game.id]);

      // Update records
      updateSeasonRecord(game.home_school_id, season_year, result.homeScore, result.awayScore);
      updateSeasonRecord(game.away_school_id, season_year, result.awayScore, result.homeScore);

      results.push({
        game_id: game.id,
        home_school_id: game.home_school_id,
        away_school_id: game.away_school_id,
        home_score: result.homeScore,
        away_score: result.awayScore
      });
    });

    res.json({
      season_year,
      week,
      games_simulated: results.length,
      results
    });
  } catch (error) {
    console.error('Error simulating week:', error);
    res.status(500).json({ error: 'Failed to simulate week' });
  }
});

// ============================================
// HELPER FUNCTIONS
// ============================================

function calculatePlayResult(offPlay, defPlay, offenseRoster, defenseRoster, situation) {
  const isPass = offPlay.completionBase !== undefined;

  // Get relevant player ratings
  const qb = offenseRoster.find(p => p.position === 'QB') || { overall: 65, throwing_accuracy: 65 };
  const rb = offenseRoster.find(p => p.position === 'RB') || { overall: 65, speed: 70 };
  const wr = offenseRoster.find(p => p.position === 'WR') || { overall: 65, catching: 70 };

  let yards = 0;
  let outcome = 'complete';
  let isTurnover = false;
  let primaryPlayer = null;
  let secondaryPlayer = null;

  if (isPass) {
    // Pass play
    const completionChance = offPlay.completionBase + ((qb.throwing_accuracy || 65) - 65) / 100 + (defPlay.passMod || 0) / 100;

    // Check for sack
    if (defPlay.sackChance && Math.random() < defPlay.sackChance) {
      yards = -Math.floor(Math.random() * 8 + 2);
      outcome = 'sack';
      primaryPlayer = qb;
    }
    // Check for interception
    else if (Math.random() < 0.03 + (65 - (qb.throwing_accuracy || 65)) / 500) {
      yards = 0;
      outcome = 'interception';
      isTurnover = true;
      primaryPlayer = qb;
    }
    // Check for completion
    else if (Math.random() < completionChance) {
      const baseYards = offPlay.baseYards + ((wr.speed || 70) - 70) / 5;
      yards = Math.round(baseYards + (Math.random() * offPlay.variance * 2 - offPlay.variance));
      yards = Math.max(0, yards);
      outcome = 'complete';
      primaryPlayer = wr;
      secondaryPlayer = qb;
    }
    // Incomplete
    else {
      yards = 0;
      outcome = 'incomplete';
      primaryPlayer = qb;
    }
  } else {
    // Run play
    const baseYards = offPlay.baseYards + ((rb.speed || 70) - 70) / 10 + (defPlay.runMod || 0) / 10;
    yards = Math.round(baseYards + (Math.random() * offPlay.variance * 2 - offPlay.variance));

    // Check for fumble
    if (Math.random() < 0.02) {
      isTurnover = true;
      outcome = 'fumble';
    } else {
      outcome = yards > 0 ? 'gain' : 'loss';
    }

    primaryPlayer = rb;
  }

  return { yards, outcome, isTurnover, primaryPlayer, secondaryPlayer };
}

function generatePlayDescription(result, playDef, isPass) {
  const { yards, outcome, primaryPlayer, secondaryPlayer } = result;

  const playerName = primaryPlayer
    ? `${primaryPlayer.first_name || 'Player'} ${primaryPlayer.last_name || ''}`
    : 'Ball carrier';

  if (outcome === 'sack') {
    return `${playerName} sacked for a loss of ${Math.abs(yards)} yards.`;
  }
  if (outcome === 'interception') {
    return `${playerName}'s pass is INTERCEPTED!`;
  }
  if (outcome === 'fumble') {
    return `${playerName} FUMBLES! Ball recovered by the defense.`;
  }
  if (outcome === 'incomplete') {
    return `${playerName}'s pass falls incomplete.`;
  }
  if (isPass && outcome === 'complete') {
    return `${playerName} catches the pass for a gain of ${yards} yards.`;
  }
  if (yards > 0) {
    return `${playerName} runs for ${yards} yards.`;
  }
  if (yards < 0) {
    return `${playerName} tackled for a loss of ${Math.abs(yards)} yards.`;
  }
  return `${playerName} stopped for no gain.`;
}

function calculateTeamRating(schoolId) {
  const players = query(`
    SELECT overall FROM players WHERE school_id = ? AND is_starter = 1
  `, [schoolId]);

  if (players.length === 0) {
    // Fallback to school prestige
    const school = queryOne('SELECT prestige FROM schools WHERE id = ?', [schoolId]);
    return (school?.prestige || 5) * 8 + 20;
  }

  const avgOverall = players.reduce((sum, p) => sum + p.overall, 0) / players.length;
  return avgOverall;
}

function simulateFullGame(homeRating, awayRating, game) {
  // Simplified full game simulation
  const homeAdvantage = 3; // Home field advantage in "points"

  // Calculate expected score differential
  const ratingDiff = (homeRating + homeAdvantage) - awayRating;

  // Generate scores with variance
  const baseHomeScore = 21 + ratingDiff / 3;
  const baseAwayScore = 21 - ratingDiff / 3;

  const homeScore = Math.max(0, Math.round(baseHomeScore + (Math.random() * 20 - 10)));
  const awayScore = Math.max(0, Math.round(baseAwayScore + (Math.random() * 20 - 10)));

  // Generate stats
  const homeStats = generateTeamStats(homeScore, homeRating);
  const awayStats = generateTeamStats(awayScore, awayRating);

  // Generate summary
  let summary = '';
  if (Math.abs(homeScore - awayScore) <= 7) {
    summary = 'A close game that came down to the wire!';
  } else if (homeScore > awayScore + 21) {
    summary = 'A dominant performance by the home team.';
  } else if (awayScore > homeScore + 21) {
    summary = 'The visitors came in and took control early.';
  } else {
    summary = 'A solid win for ' + (homeScore > awayScore ? 'the home team' : 'the visitors') + '.';
  }

  return { homeScore, awayScore, homeStats, awayStats, summary };
}

function generateTeamStats(score, rating) {
  const drives = Math.round(score / 3.5) + Math.floor(Math.random() * 4);
  const passingPct = 0.5 + (rating - 70) / 200;

  const totalYards = score * 8 + Math.floor(Math.random() * 100);
  const passingYards = Math.round(totalYards * passingPct);
  const rushingYards = totalYards - passingYards;

  return {
    totalYards,
    passingYards,
    rushingYards,
    firstDowns: Math.round(totalYards / 25),
    turnovers: Math.floor(Math.random() * 3)
  };
}

function updateSeasonRecord(schoolId, seasonYear, pointsFor, pointsAgainst) {
  const isWin = pointsFor > pointsAgainst;
  const isTie = pointsFor === pointsAgainst;

  if (isWin) {
    run(`
      UPDATE school_season_records
      SET wins = wins + 1, points_for = points_for + ?, points_against = points_against + ?
      WHERE school_id = ? AND season_year = ?
    `, [pointsFor, pointsAgainst, schoolId, seasonYear]);
  } else if (isTie) {
    run(`
      UPDATE school_season_records
      SET ties = ties + 1, points_for = points_for + ?, points_against = points_against + ?
      WHERE school_id = ? AND season_year = ?
    `, [pointsFor, pointsAgainst, schoolId, seasonYear]);
  } else {
    run(`
      UPDATE school_season_records
      SET losses = losses + 1, points_for = points_for + ?, points_against = points_against + ?
      WHERE school_id = ? AND season_year = ?
    `, [pointsFor, pointsAgainst, schoolId, seasonYear]);
  }
}

module.exports = router;
