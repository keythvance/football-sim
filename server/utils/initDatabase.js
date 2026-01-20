/**
 * Database Initialization Script
 * Run with: npm run init-db
 *
 * Creates all tables for the football simulation
 */

const { initDatabase, initializeSchema, query } = require('../database');

async function init() {
  console.log('Initializing Football Sim Database...\n');

  try {
    // Initialize database connection
    await initDatabase();

    // Create all tables
    initializeSchema();

    // Verify tables were created
    const tables = query(`
      SELECT name FROM sqlite_master
      WHERE type='table'
      ORDER BY name
    `);

    console.log('\nTables created:');
    tables.forEach(t => console.log(`  - ${t.name}`));

    console.log(`\nTotal tables: ${tables.length}`);
    console.log('\nDatabase initialization complete!');
    console.log('\nNext steps:');
    console.log('  1. Run "npm run seed" to populate with initial data');
    console.log('  2. Run "npm start" to start the server');

    process.exit(0);
  } catch (error) {
    console.error('Error initializing database:', error);
    process.exit(1);
  }
}

init();
