# High School Football Sim - Changelog

All notable changes to this project are documented in this file.

---

## [v2.4] - January 20, 2026

### Added - AD Photo Selection & Team Logo Display

**Staff Setup Improvements**
- Added Athletic Director photo selection matching coach setup style
- Implemented compact photo selector with modal (12 photo options)
- Single clickable photo preview replaces 8-photo grid
- Added random name button for AD

**Team Logo Display Fixes**
- Fixed team logo display on dashboard and sidebar
- Added debug logging to track logo loading issues
- Made logo display code more robust for missing logoUrl

**Campus Background**
- Added team logo as subtle watermark on campus stage
- Logo displays at 8% opacity with grayscale filter
- Added `updateCampusTeamLogo()` function in campus.js

---

## [v2.3] - January 20, 2026

### Added - Track/Recovery & Practice Fields Integration

**New Facility Configs**
- `track-recovery-config.js` - Track and training room facility
  - Affects: Injury recovery, fatigue recovery, speed development, player availability
  - 5 tiers with visual assets and gameplay bonuses
- `practice-fields-config.js` - Practice fields facility
  - Affects: Player development, practice efficiency, scheme installation, injury prevention
  - 5 tiers with visual assets and gameplay bonuses

**Campus Inspector Updates**
- Added visual preview sections for Track/Recovery facility
- Added visual preview sections for Practice Fields facility
- Both show tier images and bonus breakdowns

**Assets Added**
- `assets/track-recovery/track-recovery-tier{1-5}.png`
- `assets/practice-fields/practice-fields-tier{1-5}.png`

**API Updates**
- Renamed `training_room` → `track_recovery` in facilities API
- Renamed `practice_field` → `practice_fields` in facilities API
- Added `speed_development` combined bonus calculation

---

## [v2.2] - January 20, 2026

### Added - Economic System & Facilities Integration

**Economic System (Core)**
- State economic cycles with 4-5 year boom/bust patterns
- 14 state profiles with unique economic drivers (CA, TX, FL, GA, etc.)
- Economic events system with positive/negative event rolls (d100)
- Savings protection mechanics (0-75%+ tiers)
- Program reputation tracking (3-year rolling weighted average)

**Facility Management**
- `school_facilities` table - tracks current level (1-10) for each facility per school
- All schools start at Level 1 for ALL facilities
- 8 facility types with full config files and visual previews:
  - **Stadium** - Revenue, home field advantage, prestige
  - **Campus** - Recruiting appeal, booster engagement
  - **Locker Room** - Team morale, chemistry, halftime recovery
  - **Weight Room** - Strength/conditioning development, durability
  - **Film Room** - Coaching effectiveness, gameplan quality
  - **Track/Recovery** - Injury recovery, fatigue recovery, speed development
  - **Practice Fields** - Player development, scheme installation, practice quality
  - **Equipment** - Safety, performance, recruit impression
- Facility upgrades tied to economic funds
- AI teams also upgrade based on their success
- Visual tier previews (Tier 1-5) with bonus displays in Campus inspector

**Financial Earnings Structure**
- Regular season win: $2,000
- Rivalry game win: $5,000
- Playoff appearance: $10,000
- Playoff win (per round): $15,000
- Division championship: $30,000
- State semifinal: $35,000
- State championship: $75,000
- National championship: $150,000

**Facility Upgrade Costs**
- Minimum $100,000 for ANY upgrade
- Level 1→2: $100,000
- Level 2→3: $150,000
- Level 3→4: $250,000
- Level 4→5: $400,000
- Level 5→6: $600,000
- Level 6→7: $850,000
- Level 7→8: $1,200,000
- Level 8→9: $1,600,000
- Level 9→10: $2,000,000
- Total to max one facility: $7.15 million
- Total to max all 8 facilities: ~$57.2 million (15-20+ seasons)

**Email/Inbox System**
- AD Inbox as the decision hub
- Email priorities: Urgent (red), Important (yellow), Normal (white), FYI (gray)
- Decision trees with multiple choice responses
- Cannot advance week with unread urgent emails
- Alert badge in top navigation
- Inbox page with filters and email detail view

**NPC & Relationship System**
- NPCs table for donors, politicians, business owners
- Relationships table tracking loyalty (0-100) per NPC
- Relationship decay without maintenance
- Promise tracking (made/kept/broken)

**News Integration**
- Football-focused news with economy as sidebar "Business Corner"
- News articles generated from game results and economic events

**API Routes Added**
- `/api/economy/*` - State economies, school budgets, earnings
- `/api/emails/*` - Inbox, email responses, deadlines
- `/api/facilities/*` - Facility levels, upgrades, bonuses

**Database Tables Added (v2.2)**
- `state_economies`
- `school_economies`
- `economic_events`
- `npcs`
- `relationships`
- `emails`
- `news_articles`
- `ad_actions`
- `school_facilities`
- `facility_upgrades`

**UI Updates**
- Email alert button in top navigation with badge
- Inbox navigation item with unread count
- Inbox page with stats, filters, email list, and detail view
- Blocking warning for urgent unread emails

---

## [v2.1] - January 20, 2026

### Added - AD Role Expansion

**Role Change**
- Changed "Coach's Office" to "AD's Office"
- Player now manages both AD (Athletic Director) and Head Coach roles
- AD handles: finances, facilities, hiring/firing, program decisions
- HC handles: plays, roster, depth charts, game day

**Default Settings**
- Default AD name: "Keith Morton"

**Design Documents**
- Created economic system design document (`docs/plans/2026-01-20-economic-system-design.md`)

---

## [v2.0] - January 2026

### Added - Campus & Stadium Systems

**Stadium Configuration**
- 5 stadium tiers: Basic, Small Town, Suburban, Powerhouse, Elite
- Regional stadium variants by state/region
- Stadium features: press box, concessions, locker room, lights, scoreboard, etc.
- Budget system with revenue sources and expenses
- Financing options: cash, booster fundraising, district bond, private donation
- Player development bonuses per stadium tier

**Campus Configuration**
- 5 campus tiers: Basic, Modest, Standard, Premium, Elite
- Campus affects: recruiting, coaching, boosters, player morale, media exposure
- Upgrade requirements: prestige, wins, playoff appearances, championships

**Locker Room Configuration**
- 5 locker room tiers with unique features
- Affects: team morale, chemistry, pregame focus, halftime recovery
- Injury prevention bonuses
- Recruit impression modifiers

**Film Room Configuration**
- Playbook analysis capabilities
- Game film review features
- Coaching effectiveness bonuses

---

## [v1.0] - Initial Release

### Core Features
- 600 schools across 14 states
- 72,000+ players (120 per school)
- Player generation with ratings, attributes, positions
- Season simulation with 10-week regular season
- Playoff brackets by state
- National championship
- Depth chart management
- Roster management
- Schedule generation
- Stats tracking
- News system
- Rankings/polls

---

*This changelog follows [Keep a Changelog](https://keepachangelog.com/) format.*
