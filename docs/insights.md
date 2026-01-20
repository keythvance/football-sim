# High School Football Sim - Insights

## 2026-01-16: Brainstorming Session

### Core Gameplay Decisions Made
1. **AD Mode, not Coach Mode** - You're the athletic director, not on the sidelines
2. **Hybrid recruiting** - Top prospects need wooing, average kids come based on reputation
3. **Coach intervention games** - Sim runs but you can pause for key decisions (4th down, timeouts)
4. **Full personality coaches** - Ratings + specialties + schemes + personality traits
5. **Photo-realistic campus style** - Not isometric or cards, actual facility images

### Coaching Staff Structure
- Head Coach
- Offensive Coordinator
- Defensive Coordinator
- (Position coaches unlocked at higher divisions)

### Coach Attributes
- Overall rating (1-100)
- Specialties: run game, pass D, recruiting, player development
- Scheme: spread, wing-T, pro-style, 3-4, 4-3, etc.
- Personality: disciplinarian, players' coach, hot-headed, mentor, old-school

### Booster Insight (Key Design Decision)
- **4-year cycle**: Boosters tied to their kid's enrollment
- **Exception**: Former players become lifetime boosters
- This creates natural churn and makes alumni pipeline critical

### Brand Deal Triggers
- Prestige threshold met
- CIF title won
- Multiple playoff years
- Star player makes All-American game
- Boosters can "buy" a brand deal for 1-2 years

### Stadium Customization Features
- Field surface: Turf vs Grass (quality levels)
- Field logos: End zones, midfield
- Stands: Bleachers → Full stadium (tiered)
- Concessions: Types + pricing control
- Band: Quality rating affects atmosphere

### Media Tiers
- Local broadcast
- Regional televised
- National televised (ESPN)
- Each tier = more exposure + revenue

### Farm System (Player Pathway)
```
Freshman Team → JV Team → Varsity
     ↓              ↓
  (most players take this path)

Super Freshman → Varsity directly (rare, elite talent)
```

### Development Logic
- Most: Freshman → JV (soph) → Varsity (jr/sr)
- Good: Freshman → Varsity (sophomore year)
- Elite: Varsity as freshman ("super freshman")

### Player Development Factors
- Potential grade (A+ to F)
- Practice reps
- Coach quality (development specialty)
- Playing time (game reps accelerate growth)
- Coachability attribute
- Grade level (freshmen grow faster than seniors)

---

## Data Files Summary (26 files, 224KB+)

| File | Purpose |
|------|---------|
| game_config.json | Master config, UI sections, features |
| roster_system.json | Positions, 40+ attributes, injuries, development |
| dynasty_system.json | Promotion/relegation, prestige, career, achievements |
| financial_system.json | Revenue, expenses, endorsements, equipment |
| facilities.json | Stadium tiers, weight room, locker room, film room |
| sim_engine.json | Play types, momentum, weather, stats |
| rankings_system.json | USA Today, state rankings, playoff brackets |
| national_powerhouses.json | 30 elite teams (Mater Dei, Duncanville, etc.) |
| cif_sections.json | All 10 California CIF sections |
| state_associations.json | 20 state athletic associations |
| divisions.json | Classification system |
| recruiting_data.json | Top prospects by state |

---

## UI/UX Decisions

### Visual Style
- NCAA Football / Madden inspired menus
- Photo-realistic facility images
- Dark theme with school color accents
- Card-based player/coach displays
- Radar charts for attributes

### Key Screens Needed
1. Main Dashboard (weekly hub)
2. Campus/Facilities (visual upgrade center)
3. Roster (Varsity/JV/Freshman tabs)
4. Schedule (game type badges)
5. Coaches (attribute circles, schemes)
6. Finances (budget allocation)
7. Recruiting (prospect cards)
8. Rankings (national + state)
9. Newspaper (AI-generated articles)
10. Yearbook (season memories)

---

*Add new insights below as work progresses*
