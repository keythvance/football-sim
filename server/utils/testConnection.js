/**
 * Test Database Connection
 * Run with: npm test
 */

const { db, query, queryOne } = require('../database');

console.log('Testing Football Sim Database Connection...\n');

try {
  // Test basic connection
  const version = queryOne('SELECT sqlite_version() as version');
  console.log(`SQLite Version: ${version.version}`);

  // Check if tables exist
  const tables = query(`
    SELECT name FROM sqlite_master
    WHERE type='table'
    ORDER BY name
  `);

  console.log(`\nTables found: ${tables.length}`);
  tables.forEach(t => console.log(`  - ${t.name}`));

  // Check data counts
  console.log('\nData Counts:');

  const counts = [
    { name: 'Schools', table: 'schools' },
    { name: 'Players', table: 'players' },
    { name: 'Colleges', table: 'colleges' },
    { name: 'Player Recruiting', table: 'player_recruiting' },
    { name: 'College Offers', table: 'college_offers' },
    { name: 'Seasons', table: 'seasons' },
    { name: 'Games', table: 'games' }
  ];

  counts.forEach(({ name, table }) => {
    try {
      const result = queryOne(`SELECT COUNT(*) as count FROM ${table}`);
      console.log(`  ${name}: ${result.count}`);
    } catch (e) {
      console.log(`  ${name}: Table not found`);
    }
  });

  // Test a sample query
  console.log('\nSample Data Test:');

  const sampleSchool = queryOne('SELECT * FROM schools LIMIT 1');
  if (sampleSchool) {
    console.log(`  Sample School: ${sampleSchool.name} ${sampleSchool.mascot} (${sampleSchool.state})`);
  }

  const samplePlayer = queryOne(`
    SELECT p.*, s.name as school_name
    FROM players p
    JOIN schools s ON p.school_id = s.id
    LIMIT 1
  `);
  if (samplePlayer) {
    console.log(`  Sample Player: ${samplePlayer.first_name} ${samplePlayer.last_name} - ${samplePlayer.position} (${samplePlayer.school_name})`);
  }

  const sampleOffer = queryOne(`
    SELECT co.*, p.first_name, p.last_name
    FROM college_offers co
    JOIN players p ON co.player_id = p.id
    LIMIT 1
  `);
  if (sampleOffer) {
    console.log(`  Sample Offer: ${sampleOffer.first_name} ${sampleOffer.last_name} has offer from ${sampleOffer.college_name}`);
  }

  console.log('\n✓ Database connection test PASSED!');

} catch (error) {
  console.error('\n✗ Database connection test FAILED!');
  console.error('Error:', error.message);
  process.exit(1);
}
