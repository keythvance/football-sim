/**
 * Player Model
 * Handles player-related data operations
 */

const { db, query, queryOne, run } = require('../database');

class Player {
  /**
   * Get player by ID with full details
   */
  static getById(playerId) {
    return queryOne(`
      SELECT p.*, s.name as school_name, s.mascot as school_mascot,
             s.primary_color, s.secondary_color, s.logo_path as school_logo
      FROM players p
      JOIN schools s ON p.school_id = s.id
      WHERE p.id = ?
    `, [playerId]);
  }

  /**
   * Get all players for a school
   */
  static getBySchool(schoolId, options = {}) {
    const { position, playerClass, limit = 150 } = options;

    let sql = 'SELECT * FROM players WHERE school_id = ?';
    const params = [schoolId];

    if (position) {
      sql += ' AND position = ?';
      params.push(position);
    }
    if (playerClass) {
      sql += ' AND class = ?';
      params.push(playerClass);
    }

    sql += ' ORDER BY overall DESC LIMIT ?';
    params.push(limit);

    return query(sql, params);
  }

  /**
   * Get recruiting data for a player
   */
  static getRecruiting(playerId) {
    return queryOne(
      'SELECT * FROM player_recruiting WHERE player_id = ?',
      [playerId]
    );
  }

  /**
   * Get college offers for a player
   */
  static getOffers(playerId) {
    return query(`
      SELECT co.*, c.logo_path as college_logo, c.city, c.state
      FROM college_offers co
      JOIN colleges c ON co.college_id = c.id
      WHERE co.player_id = ? AND co.status = 'active'
      ORDER BY co.prestige DESC
    `, [playerId]);
  }

  /**
   * Add a college offer to a player
   */
  static addOffer(playerId, college) {
    const result = run(`
      INSERT INTO college_offers (player_id, college_id, college_name, college_abbreviation, conference, prestige, offer_date, status)
      VALUES (?, ?, ?, ?, ?, ?, date('now'), 'active')
    `, [playerId, college.id, college.name, college.abbreviation, college.conference, college.prestige]);

    // Update total offers count
    run(`
      UPDATE player_recruiting
      SET total_offers = (SELECT COUNT(*) FROM college_offers WHERE player_id = ? AND status = 'active')
      WHERE player_id = ?
    `, [playerId, playerId]);

    return result;
  }

  /**
   * Commit player to a college
   */
  static commitToCollege(playerId, collegeId) {
    const offer = queryOne(
      'SELECT * FROM college_offers WHERE player_id = ? AND college_id = ?',
      [playerId, collegeId]
    );

    if (!offer) {
      throw new Error('Player does not have offer from this college');
    }

    run(`
      UPDATE player_recruiting
      SET commitment_status = 'committed',
          committed_college_id = ?,
          committed_college_name = ?,
          commit_date = date('now')
      WHERE player_id = ?
    `, [collegeId, offer.college_name, playerId]);

    return { college_name: offer.college_name };
  }

  /**
   * Calculate star rating from overall
   */
  static calculateStarRating(overall) {
    if (overall >= 90) return 5;
    if (overall >= 80) return 4;
    if (overall >= 70) return 3;
    if (overall >= 60) return 2;
    if (overall >= 50) return 1;
    return 0;
  }

  /**
   * Update player overall and recalculate star rating
   */
  static updateOverall(playerId, newOverall) {
    const starRating = this.calculateStarRating(newOverall);

    run('UPDATE players SET overall = ? WHERE id = ?', [newOverall, playerId]);
    run('UPDATE player_recruiting SET star_rating = ? WHERE player_id = ?', [starRating, playerId]);

    return { overall: newOverall, star_rating: starRating };
  }

  /**
   * Get top recruits
   */
  static getTopRecruits(options = {}) {
    const { state, position, playerClass, minStars = 3, limit = 100 } = options;

    let sql = `
      SELECT p.*, s.name as school_name, s.state as school_state,
             pr.star_rating, pr.national_rank, pr.total_offers, pr.commitment_status, pr.committed_college_name
      FROM players p
      JOIN schools s ON p.school_id = s.id
      JOIN player_recruiting pr ON p.id = pr.player_id
      WHERE pr.star_rating >= ?
    `;
    const params = [minStars];

    if (state) {
      sql += ' AND s.state = ?';
      params.push(state);
    }
    if (position) {
      sql += ' AND p.position = ?';
      params.push(position);
    }
    if (playerClass) {
      sql += ' AND p.class = ?';
      params.push(playerClass);
    }

    sql += ' ORDER BY pr.star_rating DESC, p.overall DESC LIMIT ?';
    params.push(limit);

    return query(sql, params);
  }

  /**
   * Advance all players to next class (end of season)
   */
  static advanceClasses() {
    // Graduate seniors
    const seniors = query('SELECT id FROM players WHERE class = ?', ['Senior']);
    run('DELETE FROM players WHERE class = ?', ['Senior']);

    // Advance others
    run('UPDATE players SET class = ?, grade = 12 WHERE class = ?', ['Senior', 'Junior']);
    run('UPDATE players SET class = ?, grade = 11 WHERE class = ?', ['Junior', 'Sophomore']);
    run('UPDATE players SET class = ?, grade = 10 WHERE class = ?', ['Sophomore', 'Freshman']);

    // Clean up recruiting/offers for graduated seniors
    seniors.forEach(s => {
      run('DELETE FROM player_recruiting WHERE player_id = ?', [s.id]);
      run('DELETE FROM college_offers WHERE player_id = ?', [s.id]);
    });

    return { graduated: seniors.length };
  }
}

module.exports = Player;
