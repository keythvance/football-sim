# Football Game Engine Technical Specification v1.2

## Overview
This document provides exact implementation details for the football simulation engine. The developer should follow these specifications precisely.

---

## 1. ROSTER GENERATION

### 1.1 Scope
**ALL schools in the database get full rosters at game start.**

| State | Schools | Players per School | Total Players |
|-------|---------|-------------------|---------------|
| Texas | 200 | 120 | 24,000 |
| California | 200 | 120 | 24,000 |
| Florida | 200 | 120 | 24,000 |
| **TOTAL** | **600** | **120 each** | **72,000 players** |

### 1.2 Roster Structure Per School
Each school gets **120 players** distributed across 3 levels:

```
VARSITY (55 players)
├── Seniors (Grade 12): 15-18 players
├── Juniors (Grade 11): 15-18 players
├── Sophomores (Grade 10): 10-12 players
└── Freshmen (Grade 9): 8-10 players (called up talent)

JV (40 players)
├── Juniors (Grade 11): 5-8 players
├── Sophomores (Grade 10): 18-20 players
└── Freshmen (Grade 9): 15-18 players

FRESHMAN (25 players)
└── Freshmen (Grade 9): 25 players
```

### 1.3 Position Distribution (Varsity 55-man roster)

**OFFENSE (25 players):**
| Position | Count | Starters |
|----------|-------|----------|
| QB | 3 | 1 |
| RB | 4 | 1-2 |
| FB | 1 | 1 |
| WR | 6 | 2-4 |
| TE | 2 | 1 |
| OT | 4 | 2 |
| OG | 3 | 2 |
| C | 2 | 1 |

**DEFENSE (25 players):**
| Position | Count | Starters |
|----------|-------|----------|
| DE | 4 | 2 |
| DT | 4 | 1-2 |
| OLB | 4 | 2 |
| ILB/MLB | 3 | 1-2 |
| CB | 4 | 2 |
| FS | 2 | 1 |
| SS | 2 | 1 |

**SPECIAL TEAMS (5 players):**
| Position | Count |
|----------|-------|
| K | 1 |
| P | 1 |
| LS | 1 |
| KR/PR | 2 (usually WR/RB) |

### 1.4 Player Attribute Generation

**Overall Rating Range by School Prestige:**

| School Prestige | Star Players (85+) | Good (75-84) | Average (65-74) | Below (55-64) | Project (45-54) |
|-----------------|-------------------|--------------|-----------------|---------------|-----------------|
| 10 (Elite) | 8-12% | 25-30% | 35-40% | 15-20% | 5-8% |
| 7-9 (Strong) | 4-8% | 20-25% | 40-45% | 20-25% | 8-12% |
| 4-6 (Average) | 1-4% | 10-15% | 40-50% | 25-30% | 10-15% |
| 1-3 (Weak) | 0-2% | 5-10% | 30-40% | 35-40% | 15-20% |

**Core Attributes (all positions):**
```javascript
player.attributes = {
  // Physical (40-99 scale)
  speed: number,        // Straight-line speed (40-yard dash translation)
  acceleration: number, // Burst, first-step quickness
  agility: number,      // Change of direction, lateral movement
  strength: number,     // Power, ability to shed/make blocks
  stamina: number,      // Endurance, 4th quarter performance

  // Mental (40-99 scale)
  awareness: number,    // Football IQ, reading plays
  discipline: number,   // Staying in assignment, avoiding penalties
  clutch: number,       // Performance in pressure situations (4th Q, playoffs)

  // Physical Measurables
  height: number,       // In inches (62-78)
  weight: number,       // In pounds (140-320)
}
```

**Position-Specific Attributes:**

```javascript
// QB
qb.attributes = {
  armStrength: number,     // Deep ball power
  accuracyShort: number,   // 0-10 yard passes
  accuracyMedium: number,  // 10-20 yard passes
  accuracyDeep: number,    // 20+ yard passes
  decisionMaking: number,  // Read progressions, avoid bad throws
  pocketPresence: number,  // Feel pressure, step up in pocket
  scrambling: number,      // Escape and run ability
}

// RB
rb.attributes = {
  vision: number,          // Find holes
  elusiveness: number,     // Make defenders miss
  breakTackle: number,     // Run through contact
  ballCarrier: number,     // Protect the ball, fumble resistance
  receiving: number,       // Catch passes out of backfield
  passBlock: number,       // Pick up blitzes
}

// WR
wr.attributes = {
  routeRunning: number,    // Crispness, separation creation
  catching: number,        // Secure the catch
  catchInTraffic: number,  // Catch with contact coming
  release: number,         // Get off press coverage
  yacAbility: number,      // Yards after catch
  blocking: number,        // Downfield/screen blocking
}

// OL
ol.attributes = {
  passBlock: number,       // Anchor against rush
  runBlock: number,        // Create movement, open holes
  footwork: number,        // Technique, positioning
  anchor: number,          // Hold ground vs bull rush
  pulling: number,         // Get to second level
}

// DL
dl.attributes = {
  passRush: number,        // Get to quarterback
  runStuff: number,        // Stop the run, hold point
  technique: number,       // Hand placement, leverage
  motor: number,           // Effort every play
  discipline: number,      // Stay in lane, don't overpursue
}

// LB
lb.attributes = {
  tackling: number,        // Wrap up, bring down
  pursuit: number,         // Sideline-to-sideline speed
  coverage: number,        // Man/zone ability
  blitzing: number,        // Get to QB when sent
  playRecognition: number, // Read and react
}

// CB
cb.attributes = {
  manCoverage: number,     // Shadow receiver
  zoneCoverage: number,    // Read QB, break on ball
  pressing: number,        // Jam at line
  ballSkills: number,      // Interceptions, PBUs
  tackling: number,        // Run support, open field
}

// S
s.attributes = {
  zoneCoverage: number,    // Read and react, range
  manCoverage: number,     // Cover TEs, RBs
  tackling: number,        // Sure tackler
  hitPower: number,        // Big hits, force fumbles
  playRecognition: number, // Diagnose plays quickly
  ballSkills: number,      // Turnovers
}

// K/P
kicker.attributes = {
  kickPower: number,       // Distance
  kickAccuracy: number,    // Through the uprights
  clutch: number,          // Pressure kicks
}
```

---

## 2. PLAY-BY-PLAY SIMULATION ENGINE

### 2.1 Game Structure

```
GAME
├── 1st Quarter (12:00)
├── 2nd Quarter (12:00)
├── HALFTIME
├── 3rd Quarter (12:00)
└── 4th Quarter (12:00)

OVERTIME (if tied)
├── Each team gets 1 possession from 25-yard line
├── Repeat until winner
└── After 2 OTs: must go for 2 after TDs
```

**Clock Settings (High School Rules):**
- Quarter Length: 12 minutes
- Play Clock: 25 seconds (HS rules, not 40 like NFL)
- Running Clock: When lead is 35+ points (mercy rule)
- Halftime: 15 minutes (skipped in sim)

### 2.2 Drive Structure

```
DRIVE START
├── Determine starting field position
│   ├── Kickoff return (average start: own 25-30)
│   ├── After safety (own 20, free kick)
│   ├── Turnover (spot of turnover)
│   └── Start of half (own 25 after kickoff)
│
├── PLAY LOOP (repeat until drive ends)
│   ├── Check down & distance
│   ├── Select play (offense)
│   ├── Select defense
│   ├── Resolve play
│   ├── Update game state
│   └── Check for drive-ending event
│
└── DRIVE END CONDITIONS
    ├── TOUCHDOWN (6 pts, then PAT/2PT)
    ├── FIELD GOAL (3 pts)
    ├── TURNOVER (INT, Fumble)
    ├── TURNOVER ON DOWNS (failed 4th down)
    ├── PUNT (change possession)
    ├── SAFETY (2 pts to defense)
    ├── END OF HALF
    └── END OF GAME
```

### 2.3 Play Selection Logic

**OFFENSIVE PLAY TYPES:**

```javascript
const PLAY_TYPES = {
  // Run Plays
  RUN_INSIDE: {
    id: 'run_inside',
    description: 'Run between the tackles (A/B gaps)',
    avgYards: 3.5,
    bigPlayChance: 0.08,    // 8% chance of 15+ yards
    turnoverRisk: 0.02,     // 2% fumble chance
    timeOff: 28,            // Seconds off clock (avg)
    keyMatchups: ['OL.runBlock vs DL.runStuff', 'RB.vision vs LB.playRecognition']
  },
  RUN_OUTSIDE: {
    id: 'run_outside',
    description: 'Sweep, toss, outside zone',
    avgYards: 4.0,
    bigPlayChance: 0.12,
    turnoverRisk: 0.025,
    negativePlayChance: 0.15, // More risk of loss
    timeOff: 26,
    keyMatchups: ['RB.speed vs LB.pursuit', 'WR.blocking vs CB.tackling']
  },
  RUN_QB_SCRAMBLE: {
    id: 'qb_scramble',
    description: 'Designed QB run or scramble',
    avgYards: 5.0,
    bigPlayChance: 0.15,
    turnoverRisk: 0.03,
    injuryRisk: 0.02,       // QB injury risk
    timeOff: 25,
    keyMatchups: ['QB.scrambling vs LB.pursuit', 'QB.speed vs S.tackling']
  },

  // Pass Plays
  PASS_SHORT: {
    id: 'pass_short',
    description: 'Quick slant, screen, flat (0-10 yards)',
    avgYards: 5.5,
    completionBase: 0.70,   // 70% base completion rate
    bigPlayChance: 0.05,
    turnoverRisk: 0.025,    // INT chance
    sackRisk: 0.03,
    timeOff: 22,
    keyMatchups: ['QB.accuracyShort vs CB.zoneCoverage', 'WR.routeRunning vs CB.manCoverage']
  },
  PASS_MEDIUM: {
    id: 'pass_medium',
    description: 'Comeback, out, dig (10-20 yards)',
    avgYards: 12.0,
    completionBase: 0.55,
    bigPlayChance: 0.12,
    turnoverRisk: 0.04,
    sackRisk: 0.06,
    timeOff: 26,
    keyMatchups: ['QB.accuracyMedium vs S.zoneCoverage', 'WR.routeRunning vs CB.manCoverage']
  },
  PASS_DEEP: {
    id: 'pass_deep',
    description: 'Go route, post, corner (20+ yards)',
    avgYards: 30.0,
    completionBase: 0.35,
    bigPlayChance: 0.30,    // If complete, usually big
    turnoverRisk: 0.06,
    sackRisk: 0.08,
    timeOff: 30,
    keyMatchups: ['QB.accuracyDeep + QB.armStrength vs S.zoneCoverage', 'WR.speed vs CB.speed']
  },
  PASS_PLAY_ACTION: {
    id: 'play_action',
    description: 'Fake run, then pass',
    avgYards: 14.0,
    completionBase: 0.58,
    bigPlayChance: 0.18,
    turnoverRisk: 0.035,
    sackRisk: 0.07,
    timeOff: 28,
    bonusCondition: 'More effective if rushing attack is working (3.5+ YPC)',
    keyMatchups: ['QB.decisionMaking vs LB.playRecognition']
  },

  // Special Situations
  SPIKE: {
    id: 'spike',
    description: 'Stop clock',
    timeOff: 3,
    condition: 'Only when clock management needed'
  },
  KNEEL: {
    id: 'kneel',
    description: 'Kill clock',
    timeOff: 40,
    condition: 'Only when winning and running out clock'
  },
  HAIL_MARY: {
    id: 'hail_mary',
    description: 'Desperation deep throw',
    completionBase: 0.08,
    turnoverRisk: 0.15,
    condition: 'End of half with no time'
  }
}
```

**DEFENSIVE PLAY TYPES:**

```javascript
const DEFENSE_TYPES = {
  COVER_2: {
    id: 'cover_2',
    description: '2 deep safeties, 5 under',
    strongVs: ['PASS_SHORT', 'PASS_MEDIUM'],
    weakVs: ['PASS_DEEP', 'RUN_INSIDE'],
    blitzChance: 0.10
  },
  COVER_3: {
    id: 'cover_3',
    description: '3 deep, 4 under',
    strongVs: ['PASS_DEEP', 'PASS_MEDIUM'],
    weakVs: ['PASS_SHORT', 'RUN_OUTSIDE'],
    blitzChance: 0.15
  },
  COVER_4: {
    id: 'cover_4',
    description: '4 deep quarters',
    strongVs: ['PASS_DEEP', 'HAIL_MARY'],
    weakVs: ['RUN_INSIDE', 'PASS_SHORT'],
    blitzChance: 0.05
  },
  MAN_COVERAGE: {
    id: 'man',
    description: 'Man-to-man with safety help',
    strongVs: ['PASS_MEDIUM', 'PASS_SHORT'],
    weakVs: ['RUN_OUTSIDE', 'QB_SCRAMBLE'],
    blitzChance: 0.20
  },
  BLITZ: {
    id: 'blitz',
    description: 'Send 5+ rushers',
    strongVs: ['PASS_MEDIUM', 'PASS_DEEP'],
    weakVs: ['PASS_SHORT', 'RUN_OUTSIDE', 'SCREEN'],
    sackChanceBonus: 0.15,
    bigPlayAllowedBonus: 0.10
  },
  GOAL_LINE: {
    id: 'goal_line',
    description: 'Heavy box, stop short yardage',
    strongVs: ['RUN_INSIDE', 'QB_SNEAK'],
    weakVs: ['PASS_SHORT', 'PLAY_ACTION'],
    condition: 'Inside 5-yard line'
  },
  PREVENT: {
    id: 'prevent',
    description: 'Soft coverage, prevent big play',
    strongVs: ['PASS_DEEP', 'HAIL_MARY'],
    weakVs: ['PASS_SHORT', 'PASS_MEDIUM', 'RUN'],
    condition: 'Protecting lead late'
  }
}
```

### 2.4 Play Resolution Algorithm

```javascript
function resolvePlay(offense, defense, playType, defenseType, gameState) {

  // Step 1: Calculate base success probability
  let successProb = playType.completionBase || 0.50;

  // Step 2: Apply matchup modifiers
  for (const matchup of playType.keyMatchups) {
    const [offStat, defStat] = parseMatchup(matchup);
    const offValue = getPlayerAttribute(offense, offStat);
    const defValue = getPlayerAttribute(defense, defStat);

    // Each 10-point differential = ~5% swing
    const differential = (offValue - defValue) / 10;
    successProb += differential * 0.05;
  }

  // Step 3: Apply scheme matchup bonus/penalty
  if (defenseType.strongVs.includes(playType.id)) {
    successProb -= 0.10; // Defense has advantage
  }
  if (defenseType.weakVs.includes(playType.id)) {
    successProb += 0.10; // Offense has advantage
  }

  // Step 4: Apply situational modifiers
  if (gameState.quarter === 4 && gameState.scoreDiff <= 7) {
    // Close game, 4th quarter - clutch matters
    successProb += (offense.qb.clutch - 75) / 100 * 0.05;
  }

  // Step 5: Apply home field advantage
  if (offense.isHome) {
    successProb += 0.02; // 2% home field bump
  }

  // Step 6: Clamp probability
  successProb = Math.max(0.05, Math.min(0.95, successProb));

  // Step 7: Roll the dice
  const roll = Math.random();

  // Step 8: Determine outcome
  if (roll < playType.turnoverRisk) {
    return resolveTurnover(playType, gameState);
  }

  if (roll < playType.turnoverRisk + playType.sackRisk) {
    return resolveSack(offense, defense);
  }

  if (roll < successProb) {
    // Successful play
    let yards = calculateYards(playType, offense, defense);

    // Check for big play
    if (Math.random() < playType.bigPlayChance) {
      yards = yards * 2.5 + Math.random() * 20;
    }

    return {
      success: true,
      yards: Math.round(yards),
      touchdown: checkTouchdown(gameState.yardLine, yards),
      firstDown: yards >= gameState.yardsToGo,
      carrier: selectBallCarrier(playType, offense),
      playDescription: generatePlayDescription(playType, yards)
    };
  } else {
    // Incomplete pass or stuffed run
    return {
      success: false,
      yards: playType.id.startsWith('run') ? Math.floor(Math.random() * 3) - 1 : 0,
      incomplete: playType.id.startsWith('pass'),
      playDescription: generatePlayDescription(playType, 0, false)
    };
  }
}
```

### 2.5 Yards Calculation

```javascript
function calculateYards(playType, offense, defense) {
  // Base yards from play type
  let yards = playType.avgYards;

  // Add variance (-50% to +100% of base)
  const variance = (Math.random() * 1.5 - 0.5);
  yards = yards * (1 + variance);

  // Apply skill differential
  // Better players = more yards on successful plays
  if (playType.id.startsWith('run')) {
    const rbSkill = (offense.rb.speed + offense.rb.elusiveness + offense.rb.vision) / 3;
    const defSkill = (defense.lb.tackling + defense.lb.pursuit) / 2;
    yards += (rbSkill - defSkill) / 10;
  }

  if (playType.id.startsWith('pass')) {
    const passSkill = (offense.qb.accuracy + offense.wr.catching) / 2;
    const covSkill = (defense.cb.coverage + defense.s.coverage) / 2;
    yards += (passSkill - covSkill) / 8;
  }

  // Minimum 0 yards (unless sack/TFL calculated separately)
  return Math.max(0, Math.round(yards));
}
```

### 2.6 AI Play Calling Logic

```javascript
function selectOffensivePlay(team, gameState) {
  const {down, yardsToGo, yardLine, quarter, timeLeft, scoreDiff} = gameState;

  // Situation-based tendencies

  // 4th quarter, winning, under 2 min - run clock
  if (quarter === 4 && scoreDiff > 0 && timeLeft < 120) {
    return weightedRandom({
      RUN_INSIDE: 60,
      RUN_OUTSIDE: 30,
      KNEEL: scoreDiff > 8 ? 10 : 0
    });
  }

  // 4th quarter, losing, under 2 min - aggressive passing
  if (quarter === 4 && scoreDiff < 0 && timeLeft < 120) {
    return weightedRandom({
      PASS_MEDIUM: 35,
      PASS_DEEP: 35,
      PASS_SHORT: 20,
      HAIL_MARY: timeLeft < 10 ? 10 : 0
    });
  }

  // Goal line (inside 5)
  if (yardLine <= 5) {
    return weightedRandom({
      RUN_INSIDE: 50,
      PASS_SHORT: 25,
      RUN_QB_SCRAMBLE: 15,
      PLAY_ACTION: 10
    });
  }

  // Short yardage (1-2 yards to go)
  if (yardsToGo <= 2) {
    return weightedRandom({
      RUN_INSIDE: 55,
      RUN_QB_SCRAMBLE: 20,
      PLAY_ACTION: 15,
      PASS_SHORT: 10
    });
  }

  // Long yardage (8+ to go)
  if (yardsToGo >= 8) {
    return weightedRandom({
      PASS_MEDIUM: 40,
      PASS_SHORT: 25,
      PASS_DEEP: 20,
      RUN_OUTSIDE: 10,
      RUN_INSIDE: 5
    });
  }

  // Normal downs - use team's scheme tendency
  const scheme = team.offensiveScheme; // 'run_heavy', 'balanced', 'pass_heavy', 'spread'

  switch(scheme) {
    case 'run_heavy':
      return weightedRandom({
        RUN_INSIDE: 35, RUN_OUTSIDE: 25, PLAY_ACTION: 15,
        PASS_SHORT: 10, PASS_MEDIUM: 10, PASS_DEEP: 5
      });
    case 'spread':
      return weightedRandom({
        PASS_SHORT: 30, PASS_MEDIUM: 25, RUN_OUTSIDE: 15,
        RUN_QB_SCRAMBLE: 15, PASS_DEEP: 10, RUN_INSIDE: 5
      });
    case 'pass_heavy':
      return weightedRandom({
        PASS_MEDIUM: 30, PASS_SHORT: 25, PASS_DEEP: 20,
        PLAY_ACTION: 10, RUN_INSIDE: 10, RUN_OUTSIDE: 5
      });
    default: // balanced
      return weightedRandom({
        RUN_INSIDE: 20, RUN_OUTSIDE: 15, PASS_SHORT: 20,
        PASS_MEDIUM: 20, PASS_DEEP: 10, PLAY_ACTION: 10,
        RUN_QB_SCRAMBLE: 5
      });
  }
}

function selectDefensivePlay(team, gameState, offensiveTendency) {
  const {down, yardsToGo, yardLine, quarter, timeLeft, scoreDiff} = gameState;

  // Prevent defense when protecting big lead late
  if (quarter === 4 && scoreDiff > 14 && timeLeft < 180) {
    return weightedRandom({
      PREVENT: 50, COVER_4: 30, COVER_3: 20
    });
  }

  // Goal line defense
  if (yardLine <= 5) {
    return weightedRandom({
      GOAL_LINE: 60, MAN_COVERAGE: 20, BLITZ: 20
    });
  }

  // 3rd/4th and long - expect pass
  if ((down >= 3) && yardsToGo >= 7) {
    return weightedRandom({
      BLITZ: 35, MAN_COVERAGE: 25, COVER_3: 20, COVER_2: 20
    });
  }

  // 3rd/4th and short - expect run
  if ((down >= 3) && yardsToGo <= 2) {
    return weightedRandom({
      GOAL_LINE: 40, MAN_COVERAGE: 30, BLITZ: 20, COVER_2: 10
    });
  }

  // Base defense by scheme
  const scheme = team.defensiveScheme; // 'aggressive', 'balanced', 'conservative'

  switch(scheme) {
    case 'aggressive':
      return weightedRandom({
        BLITZ: 35, MAN_COVERAGE: 30, COVER_2: 20, COVER_3: 15
      });
    case 'conservative':
      return weightedRandom({
        COVER_3: 35, COVER_2: 30, COVER_4: 20, MAN_COVERAGE: 15
      });
    default: // balanced
      return weightedRandom({
        COVER_3: 25, COVER_2: 25, MAN_COVERAGE: 25, BLITZ: 15, COVER_4: 10
      });
  }
}
```

---

## 3. GAME STATE MANAGEMENT

### 3.1 Game State Object

```javascript
const gameState = {
  // Teams
  homeTeam: Team,
  awayTeam: Team,

  // Score
  homeScore: 0,
  awayScore: 0,

  // Time
  quarter: 1,           // 1-4, 5+ for OT
  timeRemaining: 720,   // Seconds (12:00 = 720)
  playClock: 25,

  // Possession
  possession: 'home',   // 'home' or 'away'
  yardLine: 25,         // Distance from own goal (1-99)
  down: 1,
  yardsToGo: 10,

  // Drive tracking
  currentDrive: {
    startYard: 25,
    startTime: 720,
    plays: 0,
    yards: 0
  },

  // Game flow
  isKickoff: true,
  justScored: false,
  isOvertime: false,

  // Stats accumulators (see section 4)
  homeStats: GameStats,
  awayStats: GameStats,
  playerStats: Map<playerId, PlayerGameStats>
}
```

### 3.2 State Transitions

```
KICKOFF
  → Receiving team catches at X yard line
  → Return for Y yards
  → Set yardLine, down=1, yardsToGo=10
  → Transition to PLAY_SELECTION

PLAY_SELECTION
  → Offense picks play
  → Defense picks play
  → Transition to PLAY_EXECUTION

PLAY_EXECUTION
  → Resolve play (see 2.4)
  → Update yardLine, down, yardsToGo
  → Update timeRemaining
  → Update stats
  → Check for score/turnover/punt
  → Transition to appropriate state

TOUCHDOWN
  → Add 6 points
  → Transition to PAT_DECISION

PAT_DECISION
  → Choose PAT (1 pt, 97% success) or 2PT (2 pts, 45% success)
  → Update score
  → Transition to KICKOFF

FIELD_GOAL_ATTEMPT
  → Calculate success chance based on distance + kicker skill
  │   Base: 95% at 20yd, -3% per yard after
  │   Kicker bonus: (accuracy - 75) / 100 * 10%
  → If good: +3 points, opponent gets ball at 25
  → If miss: opponent gets ball at spot of kick
  → Transition to KICKOFF or OPPONENT_POSSESSION

PUNT
  → Calculate punt distance (35-50 yards typical)
  → Calculate return (0-20 yards typical)
  → Set opponent's field position
  → Transition to OPPONENT_POSSESSION

TURNOVER
  → Change possession
  → Set field position at spot of turnover
  → Transition to PLAY_SELECTION (other team)

END_OF_QUARTER
  → If Q1/Q3: Switch sides, continue
  → If Q2: HALFTIME
  → If Q4: Check if tied → OVERTIME or GAME_END

OVERTIME (High School Rules)
  → Each team gets possession from opponent's 25
  → No game clock, play clock only
  → First to lead after equal possessions wins
  → After 2 OTs, must go for 2 after TDs
```

---

## 4. STATISTICS TRACKING

### 4.1 Team Game Stats

```javascript
const teamGameStats = {
  // Offense
  totalYards: 0,
  passingYards: 0,
  rushingYards: 0,
  firstDowns: 0,
  thirdDownAtt: 0,
  thirdDownConv: 0,
  fourthDownAtt: 0,
  fourthDownConv: 0,

  // Possession
  timeOfPossession: 0,  // Seconds
  plays: 0,
  drives: 0,

  // Scoring
  touchdowns: 0,
  fieldGoals: 0,
  safeties: 0,

  // Turnovers
  interceptions: 0,
  fumblesLost: 0,
  turnovers: 0,         // INT + fumbles lost

  // Defense
  sacks: 0,
  tacklesForLoss: 0,
  interceptionsCaught: 0,
  fumblesRecovered: 0,

  // Special Teams
  puntYards: 0,
  puntCount: 0,
  kickoffReturnYards: 0,
  puntReturnYards: 0,

  // Penalties (future)
  penalties: 0,
  penaltyYards: 0
}
```

### 4.2 Player Game Stats

```javascript
const playerGameStats = {
  // Passing (QB)
  passAttempts: 0,
  passCompletions: 0,
  passingYards: 0,
  passingTDs: 0,
  interceptions: 0,
  sacksTaken: 0,

  // Rushing (RB, QB)
  rushAttempts: 0,
  rushingYards: 0,
  rushingTDs: 0,
  fumbles: 0,
  fumblesLost: 0,

  // Receiving (WR, TE, RB)
  targets: 0,
  receptions: 0,
  receivingYards: 0,
  receivingTDs: 0,
  drops: 0,

  // Defense
  tackles: 0,
  soloTackles: 0,
  assistedTackles: 0,
  sacks: 0,
  tacklesForLoss: 0,
  interceptions: 0,
  passesDefended: 0,
  forcedFumbles: 0,
  fumblesRecovered: 0,

  // Special Teams
  fgAttempts: 0,
  fgMade: 0,
  patAttempts: 0,
  patMade: 0,
  punts: 0,
  puntYards: 0,
  kickoffReturns: 0,
  kickoffReturnYards: 0,
  puntReturns: 0,
  puntReturnYards: 0
}
```

### 4.3 Box Score Generation

```javascript
function generateBoxScore(gameState) {
  return {
    final: {
      home: gameState.homeScore,
      away: gameState.awayScore
    },

    byQuarter: {
      home: [7, 3, 14, 7],  // Example
      away: [0, 10, 0, 7]
    },

    teamStats: {
      home: gameState.homeStats,
      away: gameState.awayStats
    },

    leaders: {
      passing: getTopPasser(gameState),
      rushing: getTopRusher(gameState),
      receiving: getTopReceiver(gameState),
      tackles: getTopTackler(gameState)
    },

    playerStats: gameState.playerStats,

    driveChart: gameState.drives.map(d => ({
      team: d.team,
      startYard: d.startYard,
      plays: d.plays,
      yards: d.yards,
      result: d.result,  // 'TD', 'FG', 'Punt', 'Turnover', 'Downs'
      time: d.time
    })),

    playByPlay: gameState.playByPlay  // Array of play descriptions
  };
}
```

---

## 5. PLAY-BY-PLAY TEXT GENERATION

### 5.1 Play Description Templates

```javascript
const playDescriptions = {
  // Rushing
  run_success: [
    "{rb} runs {direction} for {yards} yards",
    "{rb} takes the handoff {direction}, picks up {yards}",
    "{rb} finds a hole {direction} for {yards} yards",
    "Handoff to {rb}, he gains {yards} {direction}"
  ],
  run_big_gain: [
    "{rb} breaks through for {yards} yards!",
    "{rb} finds daylight and races for {yards}!",
    "Big run! {rb} bursts {direction} for {yards} yards!"
  ],
  run_no_gain: [
    "{rb} is stuffed at the line for no gain",
    "{rb} is met in the backfield, no gain",
    "Run is blown up, {rb} gains nothing"
  ],
  run_loss: [
    "{rb} is dropped for a loss of {yards}",
    "Tackle for loss! {rb} loses {yards} yards",
    "{defender} gets {rb} in the backfield for -{yards}"
  ],
  run_td: [
    "TOUCHDOWN! {rb} punches it in from {yards} yards out!",
    "{rb} scores! {yards}-yard TD run!",
    "He's in! {rb} finds the end zone on a {yards}-yard run!"
  ],

  // Passing
  pass_complete: [
    "{qb} completes to {receiver} for {yards} yards",
    "{qb} finds {receiver} for a gain of {yards}",
    "Pass complete to {receiver} for {yards} yards",
    "{receiver} makes the catch for {yards} yards"
  ],
  pass_complete_big: [
    "Big play! {qb} connects with {receiver} for {yards}!",
    "{qb} airs it out to {receiver} for {yards} yards!",
    "{receiver} gets behind the defense! {yards}-yard completion!"
  ],
  pass_incomplete: [
    "Pass incomplete, intended for {receiver}",
    "{qb} throws it away",
    "{receiver} can't hang on, incomplete",
    "Pass broken up by {defender}"
  ],
  pass_td: [
    "TOUCHDOWN! {qb} to {receiver} for {yards} yards!",
    "{receiver} scores! {yards}-yard TD pass from {qb}!",
    "TD {team}! {qb} hits {receiver} from {yards} yards out!"
  ],

  // Turnovers
  interception: [
    "INTERCEPTED! {defender} picks off {qb}!",
    "Turnover! {defender} comes down with the interception!",
    "{qb} is intercepted by {defender}!"
  ],
  fumble: [
    "FUMBLE! {carrier} coughs it up, recovered by {team}!",
    "{carrier} loses the ball! {defender} recovers!",
    "Turnover! {carrier} fumbles, {team} takes over!"
  ],

  // Sacks
  sack: [
    "{qb} is sacked by {defender} for a loss of {yards}!",
    "Sack! {defender} brings down {qb}!",
    "{defender} gets to {qb}! Loss of {yards} on the play!"
  ],

  // Special Teams
  field_goal_good: [
    "The kick is... GOOD! {yards}-yard field goal!",
    "{kicker} drills the {yards}-yard field goal!",
    "It's good! {kicker} connects from {yards} yards out!"
  ],
  field_goal_miss: [
    "The kick is... no good! Missed from {yards} yards",
    "{kicker} pushes it {direction}! Miss from {yards}",
    "Wide {direction}! Field goal no good!"
  ],
  punt: [
    "{punter} punts it {yards} yards",
    "Punt away. {yards} yards, fair catch at the {yardline}",
    "{punter} booms it {yards} yards downfield"
  ],
  kickoff_touchback: [
    "Touchback. {team} will start at the 25",
    "Kickoff into the end zone for a touchback"
  ],
  kickoff_return: [
    "Kickoff return by {returner} to the {yardline}",
    "{returner} returns it {yards} yards to the {yardline}"
  ],

  // Scores
  pat_good: [
    "Extra point is good",
    "PAT is good"
  ],
  two_point_good: [
    "Two-point conversion is good!",
    "{team} converts the two-point try!"
  ],
  two_point_fail: [
    "Two-point try fails",
    "No good on the two-point conversion"
  ],
  safety: [
    "SAFETY! {team} scores 2 points!",
    "He's tackled in the end zone! Safety!"
  ]
}
```

### 5.2 Situation Descriptions

```javascript
const situationDescriptions = {
  drive_start: [
    "{team} takes over at their own {yardline}",
    "{team} ball, 1st and 10 at the {yardline}",
    "New drive for {team} starting at the {yardline}"
  ],

  first_down: [
    "First down, {team}!",
    "That's a {team} first down",
    "First down at the {yardline}"
  ],

  fourth_down_decision: [
    "{team} faces 4th and {yards}",
    "4th and {yards} for {team}"
  ],

  red_zone: [
    "{team} threatening in the red zone",
    "{team} inside the 20"
  ],

  two_minute_warning: [
    "Two-minute warning, {half} half",
    "We've hit the two-minute warning"
  ],

  end_of_quarter: [
    "End of the {quarter} quarter. {awayTeam} {awayScore}, {homeTeam} {homeScore}",
    "That's the end of {quarter}. Score: {awayTeam} {awayScore}, {homeTeam} {homeScore}"
  ],

  halftime: [
    "Halftime. {awayTeam} {awayScore}, {homeTeam} {homeScore}",
    "That's the half! {homeTeam} leads/trails {homeScore}-{awayScore}"
  ],

  final: [
    "FINAL: {winningTeam} defeats {losingTeam} {winScore}-{loseScore}",
    "That's the game! {winningTeam} wins {winScore}-{loseScore}!"
  ]
}
```

---

## 6. EXPECTED OUTPUTS

### 6.1 Typical Game Flow

```
A typical simulated game produces:
- 120-150 total plays
- 10-14 possessions per team
- 20-28 first downs total
- 450-650 total yards per team
- 28-42 combined points (high school scoring)
- Full box score for both teams
- Individual stats for 30-40 players
- Play-by-play log of every play
```

### 6.2 Performance Targets

```
Single game simulation: < 100ms
Full season (10 games × 600 teams = 6000 games): < 10 minutes
Memory per game: < 50KB
Stats persistence per game: ~5KB compressed
```

---

## 7. IMPLEMENTATION CHECKLIST

- [ ] Create Player model with all attributes
- [ ] Create Team model with roster, scheme, stats
- [ ] Create GameState model
- [ ] Implement play type definitions
- [ ] Implement defense type definitions
- [ ] Implement play selection AI (offense)
- [ ] Implement play selection AI (defense)
- [ ] Implement play resolution algorithm
- [ ] Implement yards calculation
- [ ] Implement turnover logic
- [ ] Implement scoring logic
- [ ] Implement clock management
- [ ] Implement stats accumulation
- [ ] Implement play-by-play generation
- [ ] Implement box score generation
- [ ] Implement full game loop
- [ ] Test: Run 1000 games, verify stat distributions
- [ ] Test: Verify home field advantage (~55% win rate)
- [ ] Test: Verify better teams win more often
- [ ] Test: Verify realistic scoring (14-35 typical range)
