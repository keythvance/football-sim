# Economic System Design - v2.1

**Date:** January 20, 2026
**Version:** 2.1
**Status:** Approved for Implementation

---

## Overview

The economic system adds a dynamic financial layer to the football simulation. The AD (Athletic Director) manages not just football operations, but also facilities, budgets, and community relationships.

**Core Philosophy:** Everyone starts equal (Tier 1 facilities). Success on the field drives economic success. Winning titles = more funds = better facilities = better recruits = more winning.

---

## The Three Pillars

### 1. Town Economy (External, Cyclical)
- Follows 4-5 year boom/bust cycles
- Affects all schools in a state
- Modifier ranges from 0.7x (deep recession) to 1.3x (boom)
- Players can see it coming and plan around it

### 2. Program Reputation (Earned, Lagging)
- Rolling 3-year weighted average of success
- Year weights: Year 1 = 50%, Year 2 = 30%, Year 3 = 20%
- One bad season doesn't kill you; sustained losing erodes support
- One great season doesn't fix everything; sustained winning builds momentum

### 3. Relationships (Cultivated, Fragile)
- Individual connections: mayor, boosters, donors, business owners
- Each has loyalty (0-100) and wealth/influence tier (1-5 stars)
- Relationships decay without maintenance, grow with attention
- Can be lost suddenly (donor dies, mayor loses election)

**Combined Effect:**
```
Annual Budget = Base Budget × Economy × Reputation × Relationship Bonuses
```

---

## State Economic Profiles

| State | Schools | Economic Drivers | Boom Events | Bust Events |
|-------|---------|-----------------|-------------|-------------|
| CA | 51 | Tech, entertainment, real estate | Tech IPO, film boom | Tech layoffs, wildfire |
| GA | 10 | Logistics, agriculture, film | Film production, port expansion | Drought, company relocates |
| TX | 8 | Oil/gas, tech, ranching | Oil boom, tech migration | Oil crash, hurricane |
| FL | 8 | Tourism, retirees, real estate | Housing boom, tourist record | Hurricane, housing crash |
| MD | 4 | Government, defense, healthcare | Federal budget increase | Base closure, budget cuts |
| AL | 4 | Auto manufacturing, aerospace | Plant expansion, NASA contract | Plant layoffs, steel tariffs |
| LA | 3 | Oil/gas, shipping, tourism | Port expansion, Mardi Gras | Hurricane, oil spill |
| TN | 2 | Auto manufacturing, music | Plant expansion, tourism | Plant closure |
| OK | 2 | Oil/gas, agriculture | Oil boom, wind energy | Oil bust, tornado |
| OH | 2 | Manufacturing, healthcare | Plant opening, medical hub | Plant closure, population decline |
| NV | 2 | Gaming, tourism, mining | Casino expansion, convention | Water shortage |
| NC | 2 | Banking, tech | Tech growth, bank HQ | Hurricane, company leaves |
| IN | 2 | Auto, agriculture, logistics | Plant expansion | Plant closure |
| AZ | 2 | Real estate, tech, mining | Housing boom, semiconductor | Housing crash, water crisis |

---

## Economic Cycles

| Phase | Duration | Modifier | News Tone |
|-------|----------|----------|-----------|
| Recession | 1-2 years | 0.70-0.85x | "Local businesses struggle" |
| Recovery | 1-2 years | 0.85-1.00x | "Signs of hope downtown" |
| Expansion | 2-3 years | 1.00-1.20x | "Unemployment hits 10-year low" |
| Peak | 1 year | 1.20-1.30x | "Record tax revenues" |
| Decline | 1-2 years | 1.00-0.85x | "Factory announces layoffs" |

---

## Dynamic Events

**Event Generation (Each Quarter):**
```
Roll d100 per state:
  01-15: Negative event
  16-30: Positive event
  31-100: No major event
```

Events are **balanced** - equal chance of positive and negative. Savings protect against bad events.

### Savings Protection

| Reserve Level | Protection |
|---------------|------------|
| 0-10% of budget | No buffer - full impact |
| 10-25% | Absorb minor events |
| 25-50% | Absorb most events, major reduced by half |
| 50-75% | Weather almost anything |
| 75%+ | Fully protected + can capitalize on others' misfortune |

---

## Earning Structure

| Achievement | Funds Earned |
|-------------|--------------|
| Regular season win | $2,000 |
| Rivalry game win | $5,000 |
| Playoff appearance | $10,000 |
| Playoff win (per round) | $15,000 |
| Division championship | $30,000 |
| State semifinal | $35,000 |
| State championship | $75,000 |
| National championship | $150,000 |

### Example Seasons

| Result | Total Earned |
|--------|--------------|
| 6-4 regular season | $12,000 |
| 10-0, division champ, lose state semi | $90,000 |
| 10-0, state champion | $195,000 |
| Perfect national champion | $360,000 |

---

## Facility Upgrade Costs

**Minimum $100,000 for ANY upgrade.**

| Level Upgrade | Cost |
|---------------|------|
| 1 → 2 | $100,000 |
| 2 → 3 | $150,000 |
| 3 → 4 | $250,000 |
| 4 → 5 | $400,000 |
| 5 → 6 | $600,000 |
| 6 → 7 | $850,000 |
| 7 → 8 | $1,200,000 |
| 8 → 9 | $1,600,000 |
| 9 → 10 | $2,000,000 |

**Total to max one facility:** $7.15 million
**Total to max all 8 facilities:** ~$57.2 million
**This requires 15-20+ seasons of sustained success.**

---

## Starting Conditions

**All schools start at Level 1 (Tier 1) for ALL facilities.**

- No advantage based on historical prestige
- Prestige affects reputation/recruiting appeal, not facilities
- AI teams also upgrade based on their success
- Creates living, dynamic world over time

---

## Email System

The email inbox is the **decision hub**. Economic events, relationship changes, and opportunities come as emails requiring response.

### Email Priorities

| Priority | Deadline | If Ignored |
|----------|----------|------------|
| Urgent (red) | This week | Worst outcome auto-selected |
| Important (yellow) | 2 weeks | Relationship damage + bad default |
| Normal (white) | 4 weeks | Missed opportunity |
| FYI (gray) | None | No response needed |

### Email Types

- Donation offers
- Budget requests
- Booster complaints
- Facility issues
- Political asks
- Media requests
- Sponsor proposals
- Personnel issues

### Decision Tree Structure

Each email choice:
- Has immediate effects (budget, relationships)
- Sets flags for future events
- May block future options
- Can trigger follow-up emails
- Generates news articles

### Alert System

- Persistent alert badge on right side of screen
- Shows unread count by priority
- Cannot advance week with unread urgent emails
- Clicking opens inbox

---

## News System

**Football-focused with economy as context.**

```
┌─────────────────────────────────────────────┐
│  FRIDAY NIGHT LIGHTS - Week 8               │
├─────────────────────────────────────────────┤
│  REBELS CLINCH PLAYOFF SPOT                 │
│  "Best team in 10 years" - HC Smith         │
│                                             │
│  RECRUITING: 4-star RB lists us top 5       │
│  RIVAL WATCH: Odessa loses third straight   │
│                                             │
│  ┌─────────────────┐                        │
│  │ BUSINESS CORNER │ ← Small section        │
│  │ Oil prices up   │                        │
│  └─────────────────┘                        │
└─────────────────────────────────────────────┘
```

---

## Database Schema

### New Tables

1. **state_economies** - Economic phase per state
2. **school_economies** - Budget, funds, reputation per school
3. **economic_events** - Event history
4. **npcs** - Donors, politicians, business owners
5. **relationships** - AD connections to NPCs
6. **emails** - Inbox with choices/outcomes
7. **news_articles** - Generated news
8. **ad_actions** - Time tracking

---

## API Endpoints

### economy.js
- `GET /api/economy/state/:stateCode`
- `GET /api/economy/states`
- `GET /api/economy/school/:schoolId`
- `POST /api/economy/tick`

### emails.js
- `GET /api/emails/:schoolId`
- `GET /api/emails/:schoolId/unread`
- `GET /api/emails/:schoolId/:emailId`
- `POST /api/emails/:schoolId/:emailId/respond`
- `POST /api/emails/process-deadlines`

### relationships.js
- `GET /api/relationships/:schoolId`
- `GET /api/relationships/:schoolId/:npcId`
- `POST /api/relationships/:schoolId/:npcId/interact`

### news.js
- `GET /api/news/:schoolId/week/:week`
- `GET /api/news/:schoolId/archive`
- `POST /api/news/generate`

---

## Weekly Game Loop Integration

1. **Check urgent emails** - Block advance if unread
2. **Process expired emails** - Force timeout outcomes
3. **Run economic tick** - Update phases, roll events, decay relationships
4. **Generate new emails** - From events, relationships, game results
5. **Generate news** - Game recaps, recruiting, business corner
6. **Simulate games** - Existing logic
7. **Update UI** - Refresh alerts, newspaper, budget displays

---

## Implementation Priority

1. Database tables
2. Economy API (state cycles, school budgets)
3. Email system (inbox, alerts, decision trees)
4. News generation
5. Relationship management
6. UI integration (alerts, inbox screen, newspaper)

---

*Document created: January 20, 2026*
*Approved by: User*
