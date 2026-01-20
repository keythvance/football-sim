# High School Football Sim - Game Systems Documentation

> **Current Version**: 2.0
> **Last Updated**: January 2025
> **Total Schools**: 600
> **Total Players**: 82,441+

---

## Table of Contents

1. [System Overview](#system-overview)
2. [File Structure](#file-structure)
3. [Core Modules](#core-modules)
4. [Configuration Constants](#configuration-constants)
5. [Future Features (Roadmap)](#future-features)
6. [Changelog](#changelog)

---

## System Overview

This is a high school football simulation game featuring:
- 600 real high schools across multiple states
- Full roster management (Varsity, JV, Freshmen)
- Player attributes, archetypes, and development
- Game simulation with dice-roll mechanics
- Season scheduling and standings
- Playoffs (state-specific) and National Championship

### Architecture
```
┌─────────────────────────────────────────────────────────┐
│                      UI Layer                           │
│  (index.html, screens.css, main.css)                   │
├─────────────────────────────────────────────────────────┤
│                   Game Flow Layer                       │
│  (main.js, game-flow.js)                               │
├─────────────────────────────────────────────────────────┤
│                  Core Systems Layer                     │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐    │
│  │ Game         │ │ Schedule     │ │ Roster       │    │
│  │ Simulation   │ │ Generator    │ │ Manager      │    │
│  └──────────────┘ └──────────────┘ └──────────────┘    │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐    │
│  │ Depth Chart  │ │ Player       │ │ News         │    │
│  │              │ │ Generator    │ │ Generator    │    │
│  └──────────────┘ └──────────────┘ └──────────────┘    │
├─────────────────────────────────────────────────────────┤
│                    Data Layer                           │
│  (schools.js, SchoolDatabase, player faces, logos)     │
└─────────────────────────────────────────────────────────┘
```

---

## File Structure

```
football-sim/
├── index.html                 # Main HTML file
├── GAME_SYSTEMS.md           # This documentation
│
├── src/
│   ├── js/
│   │   ├── schools.js         # School database (600 schools)
│   │   ├── generators.js      # Player/coach generation
│   │   ├── player-cards.js    # Player card UI components
│   │   ├── roster-manager.js  # Roster management
│   │   ├── depth-chart.js     # Depth chart system (Ball State style)
│   │   ├── game-simulation.js # Game sim engine (dice rolls)
│   │   ├── schedule-generator.js # Season scheduling
│   │   ├── news.js            # News generation
│   │   ├── game-flow.js       # Game state & flow control
│   │   ├── main.js            # Main initialization
│   │   └── campus.js          # Campus/facilities
│   │
│   └── css/
│       ├── main.css           # Core styles
│       ├── screens.css        # Screen-specific styles
│       └── depth-chart.css    # Depth chart styles
│
└── assets/
    ├── faces/                 # Player face images
    │   └── Caras FoF9/
    │       ├── random-faces/  # 7,760 player faces
    │       └── coaches/       # 2,000 coach faces
    └── logos/                 # School logos
```

---

## Core Modules

### 1. Game Simulation Engine
**File**: `src/js/game-simulation.js`
**Version**: 1.0
**Purpose**: Simulates football games play-by-play

#### Key Functions
| Function | Description |
|----------|-------------|
| `simulateGame(homeTeam, awayTeam, homeRoster, awayRoster)` | Full game simulation with stats |
| `quickSimGame(homeRating, awayRating)` | Fast simulation for CPU games |
| `calculateTeamRatings(roster, depthChart)` | Calculate team overall ratings |
| `simulatePlay(gameState, offense, defense)` | Simulate single play |

#### Configuration Constants
```javascript
QUARTERS = 4
QUARTER_LENGTH_MINUTES = 12
FIELD_LENGTH = 100
FIRST_DOWN_YARDS = 10

// Play Distribution (base)
run: 45%
shortPass: 25%
mediumPass: 15%
longPass: 10%
screen: 5%
```

#### Dice Roll System
- `d20()` - 1-20 roll for play outcomes
- `d100()` - 1-100 for percentage checks
- `d6()` - 1-6 for variance
- `dX(max)` - 1-max for custom ranges

#### Play Outcomes
| Play Type | Success Factors | Turnover Risk |
|-----------|-----------------|---------------|
| Run | rushingGame vs runDefense | 2% fumble |
| Short Pass | 65% base + passingGame | 2% INT |
| Medium Pass | 50% base + passingGame | 3% INT |
| Long Pass | 35% base + passingGame | 5% INT |
| Screen | 75% base + OL rating | Low |

#### TODO (Game Simulation)
- [ ] Individual player stats tracking
- [ ] Injury system
- [ ] Weather effects
- [ ] Home field advantage slider
- [ ] Fatigue system
- [ ] Two-point conversion option
- [ ] Overtime rules

---

### 2. Schedule Generator
**File**: `src/js/schedule-generator.js`
**Version**: 1.0
**Purpose**: Generate season schedules and manage standings

#### Key Functions
| Function | Description |
|----------|-------------|
| `initializeScheduleSystem(schools)` | Initialize full league |
| `generateTeamSchedule(teamId, allSchools)` | Generate 10-game schedule |
| `advanceWeekAndSimulate(rosters)` | Sim week and update standings |
| `getStandingsForState(standings, state)` | Get sorted standings |

#### Season Structure
```
Week 1-2:   Non-Conference Games
Week 3-9:   Conference Games
Week 10:    Rivalry Week
Week 11-14: STATE PLAYOFFS (varies by state)
Week 15:    State Championship
Week 16:    National Championship (Top 2 teams)
```

#### League Organization
```javascript
// Schools organized by:
// 1. State (TX, CA, FL, etc.)
// 2. Classification (6A, 5A, 4A, 3A, 2A, 1A)
// 3. District/Section within classification
```

#### TODO (Schedule Generator)
- [ ] State-specific playoff formats (see below)
- [ ] Rivalry game preferences
- [ ] Bye weeks
- [ ] District/Section organization
- [ ] Playoff seeding rules
- [ ] National Championship poll system

---

### 3. Playoff Systems (PLANNED)

#### Texas Playoffs
```
Classification: 6A, 5A, 4A, 3A, 2A, 1A (Division I & II each)
Format:
- Top 4 teams per district advance
- Bi-District → Area → Regional → Quarterfinal → Semifinal → State Final
- 6 rounds total
```

#### California Playoffs
```
Sections: CIF has 10 sections
Format:
- Section playoffs first
- Section champions advance to State Bowl Games
- Open Division for elite teams
```

#### Florida Playoffs
```
Classification: 4A-1A Metro, 4A-1A Rural
Format:
- Regional playoffs
- State semifinals
- State finals by classification
```

#### National Championship (Custom)
```
After all state championships:
1. Poll rankings determine Top 25
2. #1 vs #2 play in National Championship
3. Location: Neutral site (rotating)
```

---

### 4. Roster Manager
**File**: `src/js/roster-manager.js`
**Version**: 1.7
**Purpose**: Manage team rosters (Varsity, JV, Freshmen)

#### Key Functions
| Function | Description |
|----------|-------------|
| `loadRoster(schoolId)` | Load roster from storage |
| `saveRoster(schoolId, roster)` | Save roster to storage |
| `promotePlayer(playerId, level)` | Move player between levels |
| `cutPlayer(playerId)` | Remove player from roster |

---

### 5. Depth Chart
**File**: `src/js/depth-chart.js`
**Version**: 1.7
**Purpose**: Ball State-style depth chart management

#### Features
- Position-by-position view
- Drag-and-drop reordering
- Auto-sort by overall
- Formation overrides
- Redshirt management

---

### 6. Player Generator
**File**: `src/js/generators.js`
**Version**: 1.8
**Purpose**: Generate players, coaches, and rosters

#### Player Attributes
```javascript
// Physical
speed, acceleration, agility, strength, jumping, stamina

// Ball Skills
catching, carrying, ballCarrierVision, ballSecurity, stiffArm, jukingMoves

// Passing
throwPower, shortAccuracy, mediumAccuracy, deepAccuracy, throwOnRun, playAction

// Defense
tackling, hitPower, pursuit, playRecognition, manCoverage, zoneCoverage

// Blocking
runBlocking, passBlocking, impactBlocking, leadBlocking

// Kicking
kickPower, kickAccuracy, puntPower, puntAccuracy
```

#### Position Archetypes
| Position | Archetypes |
|----------|------------|
| QB | Field General, Improviser, Scrambler, Strong Arm |
| RB | Elusive Back, Power Back, Receiving Back, All-Purpose |
| WR | Deep Threat, Route Runner, Possession, Slot, Red Zone |
| TE | Blocking TE, Receiving TE, Versatile TE |
| OL | Pass Protector, Road Grader, Agile |
| DL | Speed Rusher, Power Rusher, Run Stopper, Balanced |
| LB | Field General, Pass Coverage, Run Stopper, Pass Rusher |
| CB | Man to Man, Zone, Slot |
| S | Free Safety, Strong Safety, Hybrid |
| K | Accurate, Power |
| P | Coffin Corner, Boomer |
| RS | Speedster, Elusive, Decisive, Power Runner |

---

## Configuration Constants

### Global Settings
```javascript
// In various files - centralize these eventually

// Season
REGULAR_SEASON_WEEKS = 10
PLAYOFF_WEEKS = 4-6 (varies by state)
CURRENT_SEASON = 2024

// Roster Sizes
VARSITY_SIZE = 45-55
JV_SIZE = 35-45
FRESHMEN_SIZE = 30-40

// Ratings
MIN_RATING = 40
MAX_RATING = 99
ELITE_THRESHOLD = 90
STAR_THRESHOLD = 80
```

---

## Future Features

### Phase 1 (Current)
- [x] Game simulation engine
- [x] Schedule generator
- [x] Basic standings
- [ ] Stats display UI
- [ ] Schedule view UI

### Phase 2 (Playoffs)
- [ ] Texas playoff format
- [ ] California playoff format
- [ ] Other state formats
- [ ] Playoff bracket UI
- [ ] State championship game

### Phase 3 (National)
- [ ] Poll/ranking system
- [ ] Top 25 display
- [ ] National Championship game
- [ ] All-American teams

### Phase 4 (Season Flow)
- [ ] End of season processing
- [ ] Graduation system
- [ ] Recruiting (incoming freshmen)
- [ ] Player development (offseason)
- [ ] Coach hiring/firing

### Phase 5 (Advanced)
- [ ] Multi-season careers
- [ ] Historical records
- [ ] Hall of Fame
- [ ] Rivalries with history
- [ ] Dynasty mode

---

## Changelog

### Version 1.9 (January 2025)
- Added game-simulation.js with dice roll mechanics
- Added schedule-generator.js for 10-game seasons
- Integrated client-side simulation with advanceWeek()
- Added week summary notifications
- Fixed PositionArchetypes duplicate declaration
- Fixed PositionKeyAttributes duplicate declaration

### Version 1.7-1.8
- Ball State style depth chart
- Coach photos and attributes
- Staff setup screen
- Fixed renderDepthChart conflicts

### Version 1.0-1.6
- Initial school database (600 schools)
- Player generation system
- Face/logo integration
- Basic UI structure
- Roster management

---

## Development Notes

### Adding New Features
1. Create feature in appropriate module
2. Export to window object for cross-module access
3. Update version number in file header
4. Add to index.html script tags with version
5. Document in this file
6. Test thoroughly before moving on

### Debugging Tips
- Check browser console for `[ModuleName]` prefixed logs
- Each module logs its version on load
- Use `window.GameState` to inspect current state
- Use `window.ScheduleState` to inspect schedule

### Code Style
- Use descriptive function names
- Add JSDoc comments for complex functions
- Prefix console logs with module name
- Keep related constants together at top of file
