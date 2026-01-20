/**
 * SQLite Database Connection and Schema
 * Using sql.js for pure JavaScript SQLite (no native compilation)
 *
 * Database supports:
 * - 600 schools (200 TX, 200 CA, 200 FL)
 * - 72,000+ players (120 per school)
 * - 200 colleges for recruiting
 * - 100 seasons of historical data
 */

const initSqlJs = require('sql.js');
const path = require('path');
const fs = require('fs');

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const DB_PATH = process.env.DATABASE_PATH || path.join(dataDir, 'football_sim.db');

let db = null;
let SQL = null;

/**
 * Initialize the database connection
 */
async function initDatabase() {
  if (db) return db;

  SQL = await initSqlJs();

  // Load existing database or create new one
  if (fs.existsSync(DB_PATH)) {
    const fileBuffer = fs.readFileSync(DB_PATH);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }

  return db;
}

/**
 * Save database to file
 */
function saveDatabase() {
  if (db) {
    const data = db.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(DB_PATH, buffer);
  }
}

/**
 * Run a query that doesn't return results (INSERT, UPDATE, DELETE)
 * Note: Does NOT auto-save. Call saveDatabase() manually when done with batch operations.
 */
function run(sql, params = []) {
  try {
    db.run(sql, params);
    // Don't save after every insert - call saveDatabase() manually for batches
    return { lastInsertRowid: db.exec("SELECT last_insert_rowid()")[0]?.values[0][0] || 0 };
  } catch (error) {
    console.error('Database run error:', error);
    throw error;
  }
}

/**
 * Query and return all matching rows
 */
function query(sql, params = []) {
  try {
    const stmt = db.prepare(sql);
    if (params.length > 0) {
      stmt.bind(params);
    }

    const results = [];
    while (stmt.step()) {
      const row = stmt.getAsObject();
      results.push(row);
    }
    stmt.free();
    return results;
  } catch (error) {
    console.error('Database query error:', error);
    return [];
  }
}

/**
 * Query and return a single row
 */
function queryOne(sql, params = []) {
  const results = query(sql, params);
  return results[0] || null;
}

/**
 * Initialize all database tables
 */
function initializeSchema() {
  // ============================================
  // SCHOOLS TABLE
  // ============================================
  db.run(`
    CREATE TABLE IF NOT EXISTS schools (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      full_name TEXT,
      mascot TEXT,
      city TEXT,
      state TEXT NOT NULL,
      classification TEXT,
      conference TEXT,
      region INTEGER,
      prestige INTEGER DEFAULT 5,
      facilities INTEGER DEFAULT 5,
      fan_support INTEGER DEFAULT 5,
      academics INTEGER DEFAULT 5,
      stadium_name TEXT,
      stadium_capacity INTEGER,
      primary_color TEXT,
      secondary_color TEXT,
      logo_path TEXT,
      rival_1 TEXT,
      rival_2 TEXT,
      offensive_scheme TEXT DEFAULT 'Balanced',
      defensive_scheme TEXT DEFAULT '4-3',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // ============================================
  // PLAYERS TABLE
  // ============================================
  db.run(`
    CREATE TABLE IF NOT EXISTS players (
      id TEXT PRIMARY KEY,
      school_id TEXT NOT NULL,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      position TEXT NOT NULL,
      position_group TEXT,
      jersey_number INTEGER,
      class TEXT NOT NULL,
      grade INTEGER,
      level TEXT DEFAULT 'varsity',
      height_inches INTEGER,
      weight INTEGER,
      hometown_city TEXT,
      hometown_state TEXT,
      face_image TEXT,
      ethnicity TEXT,
      overall INTEGER DEFAULT 60,
      potential TEXT DEFAULT 'B',
      development_trait TEXT DEFAULT 'Normal',
      speed INTEGER DEFAULT 60,
      strength INTEGER DEFAULT 60,
      agility INTEGER DEFAULT 60,
      awareness INTEGER DEFAULT 60,
      stamina INTEGER DEFAULT 70,
      injury_prone INTEGER DEFAULT 50,
      throwing_power INTEGER,
      throwing_accuracy INTEGER,
      catching INTEGER,
      route_running INTEGER,
      blocking INTEGER,
      tackling INTEGER,
      coverage INTEGER,
      kick_power INTEGER,
      kick_accuracy INTEGER,
      is_starter INTEGER DEFAULT 0,
      is_captain INTEGER DEFAULT 0,
      is_injured INTEGER DEFAULT 0,
      injury_weeks INTEGER DEFAULT 0,
      games_played INTEGER DEFAULT 0,
      season_year INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (school_id) REFERENCES schools(id)
    )
  `);

  // ============================================
  // COACHES TABLE
  // ============================================
  db.run(`
    CREATE TABLE IF NOT EXISTS coaches (
      id TEXT PRIMARY KEY,
      school_id TEXT NOT NULL,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      role TEXT NOT NULL,
      age INTEGER,
      experience_years INTEGER DEFAULT 1,
      face_image TEXT,
      ethnicity TEXT,
      offense_rating INTEGER DEFAULT 5,
      defense_rating INTEGER DEFAULT 5,
      recruiting_rating INTEGER DEFAULT 5,
      training_rating INTEGER DEFAULT 5,
      offensive_scheme TEXT,
      defensive_scheme TEXT,
      level INTEGER DEFAULT 1,
      xp INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (school_id) REFERENCES schools(id)
    )
  `);

  // ============================================
  // PLAYER RECRUITING TABLE
  // ============================================
  db.run(`
    CREATE TABLE IF NOT EXISTS player_recruiting (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      player_id TEXT NOT NULL UNIQUE,
      star_rating INTEGER DEFAULT 0,
      national_rank INTEGER,
      position_rank INTEGER,
      state_rank INTEGER,
      commitment_status TEXT DEFAULT 'uncommitted',
      committed_college_id TEXT,
      committed_college_name TEXT,
      commit_date TEXT,
      signing_date TEXT,
      total_offers INTEGER DEFAULT 0,
      FOREIGN KEY (player_id) REFERENCES players(id)
    )
  `);

  // ============================================
  // COLLEGE OFFERS TABLE
  // ============================================
  db.run(`
    CREATE TABLE IF NOT EXISTS college_offers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      player_id TEXT NOT NULL,
      college_id TEXT NOT NULL,
      college_name TEXT NOT NULL,
      college_abbreviation TEXT,
      conference TEXT,
      prestige INTEGER,
      offer_date TEXT,
      scholarship_type TEXT DEFAULT 'full',
      status TEXT DEFAULT 'active',
      interest_level INTEGER DEFAULT 50,
      FOREIGN KEY (player_id) REFERENCES players(id)
    )
  `);

  // ============================================
  // COLLEGES TABLE
  // ============================================
  db.run(`
    CREATE TABLE IF NOT EXISTS colleges (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      full_name TEXT,
      abbreviation TEXT,
      mascot TEXT,
      city TEXT,
      state TEXT,
      conference TEXT,
      division TEXT,
      prestige INTEGER DEFAULT 5,
      primary_color TEXT,
      secondary_color TEXT,
      logo_path TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // ============================================
  // GAMES TABLE
  // ============================================
  db.run(`
    CREATE TABLE IF NOT EXISTS games (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      season_year INTEGER NOT NULL,
      week INTEGER NOT NULL,
      home_school_id TEXT NOT NULL,
      away_school_id TEXT NOT NULL,
      home_score INTEGER,
      away_score INTEGER,
      game_type TEXT DEFAULT 'regular',
      is_league_game INTEGER DEFAULT 0,
      is_rivalry INTEGER DEFAULT 0,
      is_playoff INTEGER DEFAULT 0,
      status TEXT DEFAULT 'scheduled',
      venue TEXT,
      played_at DATETIME,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (home_school_id) REFERENCES schools(id),
      FOREIGN KEY (away_school_id) REFERENCES schools(id)
    )
  `);

  // ============================================
  // GAME STATS TABLE
  // ============================================
  db.run(`
    CREATE TABLE IF NOT EXISTS game_stats (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      game_id INTEGER NOT NULL,
      school_id TEXT NOT NULL,
      total_yards INTEGER DEFAULT 0,
      passing_yards INTEGER DEFAULT 0,
      rushing_yards INTEGER DEFAULT 0,
      first_downs INTEGER DEFAULT 0,
      turnovers INTEGER DEFAULT 0,
      time_of_possession TEXT,
      third_down_conversions INTEGER DEFAULT 0,
      third_down_attempts INTEGER DEFAULT 0,
      penalties INTEGER DEFAULT 0,
      penalty_yards INTEGER DEFAULT 0,
      FOREIGN KEY (game_id) REFERENCES games(id),
      FOREIGN KEY (school_id) REFERENCES schools(id)
    )
  `);

  // ============================================
  // PLAYER GAME STATS TABLE
  // ============================================
  db.run(`
    CREATE TABLE IF NOT EXISTS player_game_stats (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      game_id INTEGER NOT NULL,
      player_id TEXT NOT NULL,
      passing_yards INTEGER DEFAULT 0,
      passing_tds INTEGER DEFAULT 0,
      interceptions INTEGER DEFAULT 0,
      completions INTEGER DEFAULT 0,
      attempts INTEGER DEFAULT 0,
      rushing_yards INTEGER DEFAULT 0,
      rushing_tds INTEGER DEFAULT 0,
      carries INTEGER DEFAULT 0,
      receiving_yards INTEGER DEFAULT 0,
      receiving_tds INTEGER DEFAULT 0,
      receptions INTEGER DEFAULT 0,
      targets INTEGER DEFAULT 0,
      tackles INTEGER DEFAULT 0,
      sacks REAL DEFAULT 0,
      interceptions_def INTEGER DEFAULT 0,
      fumbles_forced INTEGER DEFAULT 0,
      fumbles_recovered INTEGER DEFAULT 0,
      FOREIGN KEY (game_id) REFERENCES games(id),
      FOREIGN KEY (player_id) REFERENCES players(id)
    )
  `);

  // ============================================
  // SCHOOL SEASON RECORDS TABLE
  // ============================================
  db.run(`
    CREATE TABLE IF NOT EXISTS school_season_records (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      school_id TEXT NOT NULL,
      season_year INTEGER NOT NULL,
      wins INTEGER DEFAULT 0,
      losses INTEGER DEFAULT 0,
      ties INTEGER DEFAULT 0,
      league_wins INTEGER DEFAULT 0,
      league_losses INTEGER DEFAULT 0,
      points_for INTEGER DEFAULT 0,
      points_against INTEGER DEFAULT 0,
      playoff_result TEXT,
      final_ranking INTEGER,
      FOREIGN KEY (school_id) REFERENCES schools(id),
      UNIQUE(school_id, season_year)
    )
  `);

  // ============================================
  // SCHEDULES TABLE
  // ============================================
  db.run(`
    CREATE TABLE IF NOT EXISTS schedules (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      school_id TEXT NOT NULL,
      season_year INTEGER NOT NULL,
      week INTEGER NOT NULL,
      opponent_id TEXT,
      location TEXT DEFAULT 'home',
      game_type TEXT DEFAULT 'regular',
      is_league INTEGER DEFAULT 0,
      is_rivalry INTEGER DEFAULT 0,
      result TEXT,
      score_for INTEGER,
      score_against INTEGER,
      FOREIGN KEY (school_id) REFERENCES schools(id),
      FOREIGN KEY (opponent_id) REFERENCES schools(id)
    )
  `);

  // ============================================
  // PLAY BY PLAY TABLE
  // ============================================
  db.run(`
    CREATE TABLE IF NOT EXISTS play_by_play (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      game_id INTEGER NOT NULL,
      quarter INTEGER NOT NULL,
      time_remaining TEXT,
      down INTEGER,
      distance INTEGER,
      yard_line INTEGER,
      possession_school_id TEXT,
      play_type TEXT,
      play_call TEXT,
      result TEXT,
      yards_gained INTEGER DEFAULT 0,
      is_touchdown INTEGER DEFAULT 0,
      is_turnover INTEGER DEFAULT 0,
      is_first_down INTEGER DEFAULT 0,
      primary_player_id TEXT,
      secondary_player_id TEXT,
      description TEXT,
      FOREIGN KEY (game_id) REFERENCES games(id),
      FOREIGN KEY (possession_school_id) REFERENCES schools(id)
    )
  `);

  // ============================================
  // STATE ECONOMIES TABLE (v2.1)
  // ============================================
  db.run(`
    CREATE TABLE IF NOT EXISTS state_economies (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      state TEXT NOT NULL UNIQUE,
      cycle_phase TEXT DEFAULT 'stable',
      cycle_year INTEGER DEFAULT 1,
      modifier REAL DEFAULT 1.0,
      next_phase_in INTEGER DEFAULT 2,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // ============================================
  // SCHOOL ECONOMIES TABLE (v2.1)
  // ============================================
  db.run(`
    CREATE TABLE IF NOT EXISTS school_economies (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      school_id TEXT NOT NULL,
      season_year INTEGER NOT NULL,
      balance REAL DEFAULT 50000,
      savings REAL DEFAULT 0,
      debt REAL DEFAULT 0,
      annual_revenue REAL DEFAULT 0,
      annual_expenses REAL DEFAULT 0,
      reputation_score REAL DEFAULT 50,
      reputation_trend TEXT DEFAULT 'stable',
      FOREIGN KEY (school_id) REFERENCES schools(id),
      UNIQUE(school_id, season_year)
    )
  `);

  // ============================================
  // ECONOMIC EVENTS TABLE (v2.1)
  // ============================================
  db.run(`
    CREATE TABLE IF NOT EXISTS economic_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      event_type TEXT NOT NULL,
      event_subtype TEXT,
      state TEXT,
      school_id TEXT,
      city TEXT,
      severity INTEGER DEFAULT 3,
      modifier REAL DEFAULT 1.0,
      is_positive INTEGER DEFAULT 0,
      headline TEXT NOT NULL,
      body TEXT,
      triggered_at TEXT NOT NULL,
      expires_at TEXT,
      is_active INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (school_id) REFERENCES schools(id)
    )
  `);

  // ============================================
  // NPCs TABLE (donors, politicians, etc.) (v2.1)
  // ============================================
  db.run(`
    CREATE TABLE IF NOT EXISTS npcs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      title TEXT,
      state TEXT NOT NULL,
      city TEXT,
      school_affiliation TEXT,
      wealth_tier INTEGER DEFAULT 3,
      influence_tier INTEGER DEFAULT 3,
      age INTEGER,
      personality TEXT,
      interests TEXT,
      is_active INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (school_affiliation) REFERENCES schools(id)
    )
  `);

  // ============================================
  // RELATIONSHIPS TABLE (v2.1)
  // ============================================
  db.run(`
    CREATE TABLE IF NOT EXISTS relationships (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      school_id TEXT NOT NULL,
      npc_id INTEGER NOT NULL,
      loyalty INTEGER DEFAULT 50,
      mood TEXT DEFAULT 'neutral',
      last_contact TEXT,
      total_donations REAL DEFAULT 0,
      promises_made TEXT,
      promises_kept INTEGER DEFAULT 0,
      promises_broken INTEGER DEFAULT 0,
      notes TEXT,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (school_id) REFERENCES schools(id),
      FOREIGN KEY (npc_id) REFERENCES npcs(id),
      UNIQUE(school_id, npc_id)
    )
  `);

  // ============================================
  // EMAILS TABLE (inbox system) (v2.1)
  // ============================================
  db.run(`
    CREATE TABLE IF NOT EXISTS emails (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      school_id TEXT NOT NULL,
      from_name TEXT NOT NULL,
      from_role TEXT,
      from_npc_id INTEGER,
      subject TEXT NOT NULL,
      body TEXT NOT NULL,
      email_type TEXT NOT NULL,
      priority TEXT DEFAULT 'normal',
      choices TEXT,
      chosen_option TEXT,
      outcome TEXT,
      week_received TEXT NOT NULL,
      week_responded TEXT,
      deadline_week TEXT,
      is_read INTEGER DEFAULT 0,
      is_responded INTEGER DEFAULT 0,
      is_archived INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (school_id) REFERENCES schools(id),
      FOREIGN KEY (from_npc_id) REFERENCES npcs(id)
    )
  `);

  // ============================================
  // NEWS ARTICLES TABLE (v2.1)
  // ============================================
  db.run(`
    CREATE TABLE IF NOT EXISTS news_articles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      source TEXT NOT NULL,
      headline TEXT NOT NULL,
      body TEXT,
      article_type TEXT,
      state TEXT,
      school_id TEXT,
      event_id INTEGER,
      game_id INTEGER,
      week_published TEXT NOT NULL,
      is_featured INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (school_id) REFERENCES schools(id),
      FOREIGN KEY (event_id) REFERENCES economic_events(id),
      FOREIGN KEY (game_id) REFERENCES games(id)
    )
  `);

  // ============================================
  // AD ACTIONS TABLE (time tracking) (v2.1)
  // ============================================
  db.run(`
    CREATE TABLE IF NOT EXISTS ad_actions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      school_id TEXT NOT NULL,
      week TEXT NOT NULL,
      action_type TEXT NOT NULL,
      action_detail TEXT,
      hours_spent INTEGER DEFAULT 1,
      target_npc_id INTEGER,
      target_facility TEXT,
      outcome TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (school_id) REFERENCES schools(id),
      FOREIGN KEY (target_npc_id) REFERENCES npcs(id)
    )
  `);

  // ============================================
  // SCHOOL FACILITIES TABLE (v2.2)
  // Tracks current level of each facility type per school
  // All schools start at level 1 for all facilities
  // ============================================
  db.run(`
    CREATE TABLE IF NOT EXISTS school_facilities (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      school_id TEXT NOT NULL,
      facility_type TEXT NOT NULL,
      current_level INTEGER DEFAULT 1,
      tier INTEGER DEFAULT 1,
      condition INTEGER DEFAULT 100,
      last_upgrade TEXT,
      upgrade_in_progress INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (school_id) REFERENCES schools(id),
      UNIQUE(school_id, facility_type)
    )
  `);

  // ============================================
  // FACILITY UPGRADES TABLE (v2.2)
  // ============================================
  db.run(`
    CREATE TABLE IF NOT EXISTS facility_upgrades (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      school_id TEXT NOT NULL,
      facility_type TEXT NOT NULL,
      from_level INTEGER NOT NULL,
      to_level INTEGER NOT NULL,
      cost REAL NOT NULL,
      funded_by TEXT,
      started_at TEXT,
      completed_at TEXT,
      status TEXT DEFAULT 'planned',
      FOREIGN KEY (school_id) REFERENCES schools(id)
    )
  `);

  saveDatabase();
  console.log('Database schema initialized successfully (v2.2 with economic system and facilities)');
}

// Export functions
module.exports = {
  initDatabase,
  saveDatabase,
  run,
  query,
  queryOne,
  initializeSchema,
  getDb: () => db
};
