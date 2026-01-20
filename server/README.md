# Football Simulation Game Server

Node.js + Express + SQLite backend for the high school football simulation game.

## Features

- **72,000+ players** across 600 schools (200 TX, 200 CA, 200 FL)
- **200 colleges** for recruiting system
- **Play-by-play simulation** engine
- **100 seasons** of historical data support
- **REST API** for all game operations

## Quick Start

### 1. Install Dependencies

```bash
cd server
npm install
```

### 2. Initialize Database

```bash
npm run init-db
```

This creates the SQLite database with all required tables.

### 3. Seed Data

```bash
npm run seed
```

This populates the database with:
- All schools from JSON data files
- 120 players per school
- Recruiting data for Juniors/Seniors
- Fresno State default offers
- Initial season (2024)

### 4. Start Server

```bash
npm start
```

Server runs at `http://localhost:3000`

For development with auto-reload:
```bash
npm run dev
```

## API Endpoints

### Schools
- `GET /api/schools` - List all schools (supports filtering)
- `GET /api/schools/:id` - Get school details
- `GET /api/schools/:id/roster` - Get school roster
- `GET /api/schools/:id/schedule` - Get school schedule
- `GET /api/schools/:id/trophies` - Get trophy room

### Players
- `GET /api/players/:id` - Get player with full details
- `GET /api/players/:id/offers` - Get college offers
- `POST /api/players/:id/offers` - Add college offer
- `POST /api/players/:id/commit` - Commit to college
- `GET /api/players/search?q=name` - Search players
- `GET /api/players/top/:position` - Top players by position

### Recruiting
- `GET /api/recruiting/rankings` - Recruiting rankings
- `GET /api/recruiting/colleges` - List colleges
- `GET /api/recruiting/colleges/:id` - College details with commits
- `POST /api/recruiting/send-tape` - Send tape (generates offers)
- `GET /api/recruiting/signing-day` - Signing day summary
- `POST /api/recruiting/initialize-offers` - Add Fresno State offers to all

### Games
- `GET /api/games` - List games
- `GET /api/games/:id` - Game details
- `GET /api/games/:id/play-by-play` - Play-by-play log
- `GET /api/games/:id/box-score` - Box score
- `POST /api/games/:id/result` - Record game result

### Seasons
- `GET /api/seasons` - List all seasons
- `GET /api/seasons/current` - Current season
- `GET /api/seasons/:year/standings` - Season standings
- `GET /api/seasons/:year/leaders` - Statistical leaders
- `POST /api/seasons/new` - Start new season
- `POST /api/seasons/:year/advance-week` - Advance to next week
- `POST /api/seasons/:year/end` - End season

### Simulation
- `POST /api/simulation/play` - Simulate single play
- `POST /api/simulation/game` - Simulate full game
- `POST /api/simulation/week` - Simulate all games in a week

## Database Schema

### Core Tables
- `schools` - High school data
- `players` - Player attributes and stats
- `colleges` - College data for recruiting
- `seasons` - Season management
- `games` - Game schedule and results

### Stats Tables
- `game_stats` - Team stats per game
- `player_game_stats` - Individual player game stats
- `player_season_stats` - Aggregated season stats
- `school_season_records` - Win/loss records

### Recruiting Tables
- `player_recruiting` - Star ratings, rankings, commitment
- `college_offers` - Offers from colleges

### History Tables
- `play_by_play` - Play-by-play log
- `trophies` - Championships and awards

## Project Structure

```
server/
├── server.js           # Express app entry point
├── database.js         # SQLite connection and schema
├── package.json        # Dependencies
├── .env.example        # Environment variables template
├── routes/
│   ├── schools.js      # School endpoints
│   ├── players.js      # Player endpoints
│   ├── games.js        # Game endpoints
│   ├── recruiting.js   # Recruiting endpoints
│   ├── seasons.js      # Season endpoints
│   └── simulation.js   # Simulation engine
├── models/
│   └── Player.js       # Player model with helper methods
├── utils/
│   ├── initDatabase.js # Database initialization script
│   ├── seedDatabase.js # Data seeding script
│   └── testConnection.js # Connection test script
└── data/
    └── football_sim.db # SQLite database (created by init)
```

## Environment Variables

Copy `.env.example` to `.env` and configure:

```env
PORT=3000
NODE_ENV=development
DATABASE_PATH=./data/football_sim.db
STARTING_SEASON=2024
MAX_SEASONS=100
```

## Data Requirements

Before seeding, ensure these JSON files exist in `/data/`:
- `/data/schools/texas/texas_schools.json`
- `/data/schools/california/california_schools.json`
- `/data/schools/florida/florida_schools.json`
- `/data/colleges/colleges_200.json`

## Play Simulation

The simulation engine supports:

### Offensive Plays
- Inside Run, Outside Run
- Short Pass, Medium Pass, Deep Pass
- Screen Pass

### Defensive Plays
- 4-3 Base, Nickel, Dime
- Goal Line, Blitz
- Prevent, Cover 2

### Play Resolution
- Based on player ratings
- Considers matchups
- Generates realistic stats
- Creates play-by-play text

## License

MIT
