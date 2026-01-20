# High School Football Sim - Project Context

## Vision
The ultimate high school football text-based simulator. A living, breathing universe where you play as an **Athletic Director** building programs from the ground up. Think **Football Manager meets NCAA Dynasty Mode** for high school football.

## Core Philosophy
- AD Mode (not coach) - You're the executive, not on the field
- Every high school in the country simulates simultaneously
- Build dynasties, develop players, watch them go pro and donate back
- Full financial ecosystem with boosters, brand deals, facilities

## What Makes This Different
- **Living World** - Not just your team, the whole football world runs
- **AD Career** - Your reputation follows you, get job offers, get fired
- **4-Year Cycles** - Boosters tied to their kid's enrollment (unless former players)
- **Alumni Pipeline** - Players go D1/D2/D3, go pro, donate back years later
- **AI-Generated Content** - Claude writes newspaper articles, yearbook entries

## Key Systems Built
1. **Roster System** - 40+ player attributes, injuries, development, personalities
2. **Dynasty System** - Promotion/relegation every 2 years, prestige, career tracking
3. **Financial System** - Tickets, concessions, boosters, endorsements (Nike/Adidas/UA)
4. **Facilities** - 7 stadium tiers (500-seat → 25K Allen-style), weight rooms, locker rooms
5. **Sim Engine** - Play types, momentum, weather, stat tracking
6. **Rankings** - USA Today Top 25, state rankings, playoff brackets
7. **Coaching** - HC + OC + DC, schemes, personalities, poaching, carousel

## Key Features Still To Build
- Campus visual screen (photo-realistic style)
- Field customization (turf/grass, logos, stands)
- Concession pricing control
- Band quality system
- Televised games (local → regional → national)
- AI newspaper/yearbook articles (Claude integration)
- Full game UI shell
- Game state manager (save/load)
- Complete New Game → Play flow

## Brand Deal System
- Brands come to you based on prestige
- Triggered by: CIF titles, playoff success, All-American players
- Boosters can buy brand deals for 1-2 years
- Available: Nike, Adidas, Jumpman, Under Armour, Russell, local brands

## Booster System
- 4-year cycle tied to their kid's time in school
- Former players become lifetime boosters
- Donation tiers: Bronze → Silver → Gold → Platinum → Diamond
- Can fund facility upgrades, brand deals, equipment

## UI Style
- NCAA Football/Madden inspired menus
- Photo-realistic facility images
- Yearbook and newspaper sections
- Weekly article generation

## Technology
- Web app (HTML/CSS/JavaScript)
- JSON data files (26 files, 224KB+)
- Local storage for game saves
- Claude API integration for article generation

## Memory System
This project uses three files to maintain continuity across sessions:
- `context.md` (this file) - Goals and project overview
- `checklist.md` - Numbered steps with progress tracking
- `insights.md` - Learnings discovered during work

---
**Last Updated:** 2026-01-16
