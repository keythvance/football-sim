/**
 * Football Simulation Game Server
 * Node.js + Express + SQLite Backend
 *
 * Handles 72,000+ players across 600 schools
 * Supports 100 seasons of data
 */

const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const { initDatabase } = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../')));

// Routes will be loaded after DB init
let routesLoaded = false;

async function loadRoutes() {
  if (routesLoaded) return;

  // Import Routes (after DB is initialized)
  const schoolRoutes = require('./routes/schools');
  const playerRoutes = require('./routes/players');
  const gameRoutes = require('./routes/games');
  const recruitingRoutes = require('./routes/recruiting');
  const seasonRoutes = require('./routes/seasons');
  const simulationRoutes = require('./routes/simulation');
  const scheduleRoutes = require('./routes/schedules');
  const economyRoutes = require('./routes/economy');
  const emailRoutes = require('./routes/emails');
  const facilitiesRoutes = require('./routes/facilities');

  // API Routes
  app.use('/api/schools', schoolRoutes);
  app.use('/api/players', playerRoutes);
  app.use('/api/games', gameRoutes);
  app.use('/api/recruiting', recruitingRoutes);
  app.use('/api/seasons', seasonRoutes);
  app.use('/api/simulation', simulationRoutes);
  app.use('/api/schedules', scheduleRoutes);
  app.use('/api/economy', economyRoutes);
  app.use('/api/emails', emailRoutes);
  app.use('/api/facilities', facilitiesRoutes);

  routesLoaded = true;
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Serve frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server Error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start server with database initialization
async function startServer() {
  try {
    // Initialize database first
    console.log('Initializing database...');
    await initDatabase();
    console.log('Database initialized!');

    // Load routes after DB is ready
    await loadRoutes();

    // Start listening
    app.listen(PORT, () => {
      console.log(`
  ========================================
    Football Sim Server Running
    Port: ${PORT}
    Environment: ${process.env.NODE_ENV || 'development'}

    API Endpoints:
    - GET  /api/health
    - GET  /api/schools
    - GET  /api/players
    - GET  /api/games
    - POST /api/simulation/week

    Frontend: http://localhost:${PORT}
  ========================================
      `);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();

module.exports = app;
