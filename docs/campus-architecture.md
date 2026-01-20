# Campus Screen Architecture Spec

> Implementation-ready specification for the modular composited campus system.
> Last updated: 2026-01-16

---

## 0) Non-Negotiables

### A. File:// Loading (CORS workaround)

Safari and Chrome block `fetch()` for local JSON files under `file://` protocol.

**Solution:** Embed JSON manifests in HTML:
```html
<script type="application/json" id="campusManifest">
{ ... }
</script>
```

Parse with:
```js
const manifest = JSON.parse(document.getElementById('campusManifest').textContent);
```

### B. Canonical Coordinate Space

- **Design canvas:** 1920 × 1080 (16:9)
- All positions, polygons, and overlays authored against this
- No exceptions

### C. Tier Mapping (Avoid Asset Explosion)

Map 10 upgrade levels to 5 visual tiers:

| Tier | Levels |
|------|--------|
| 1    | 1–2    |
| 2    | 3–4    |
| 3    | 5–6    |
| 4    | 7–8    |
| 5    | 9–10   |

---

## 1) Campus Screen Layout

### Desktop (1920×1080 base)

```
┌─────────────────────────────────────────────────────────────────┐
│ TOP HUD (72px)                                                  │
│ [School | Season | Week]  [Treasury | Budget | Mood | Prestige] │
├───────────────────────────────────────────┬─────────────────────┤
│                                           │                     │
│                                           │  INSPECTOR PANEL    │
│         CAMPUS MAP VIEW                   │     (420px)         │
│      (calc(100% - 420px))                 │                     │
│                                           │  - Facility header  │
│         16:9 aspect ratio                 │  - Effects now      │
│         Composited layers                 │  - Maintenance      │
│         SVG hotspot overlay               │  - Upgrade          │
│                                           │  - Customization    │
│                                           │  - History          │
│                                           │  - Alerts           │
├───────────────────────────────────────────┴─────────────────────┤
│ BOTTOM ALERT STRIP (48px)                                       │
│ [critical] [construction done] [damage event] [booster demand]  │
└─────────────────────────────────────────────────────────────────┘
```

### Mobile

- Map goes full screen
- Inspector becomes bottom sheet (swipe up)
- HUD compresses to 2 rows

---

## 2) DOM Structure

```html
<div id="campusStage">
  <!-- Base layer -->
  <img class="layer base" id="layer-ground" />

  <!-- Facility layers (injected dynamically) -->
  <div id="facilityLayers"></div>

  <!-- Condition/atmosphere overlays -->
  <div id="overlayLayers"></div>

  <!-- SVG hotspots -->
  <svg id="hotspots" viewBox="0 0 1920 1080"></svg>

  <!-- UI badges -->
  <div id="uiBadges"></div>
</div>
```

---

## 3) Core CSS

```css
#campusStage {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: #0b0f14;
}

.layer, .facilityLayer, .overlayLayer {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  pointer-events: none;
}

#hotspots {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

#hotspots .spot {
  fill: transparent;
  stroke: transparent;
  cursor: pointer;
  transition: stroke 0.2s ease;
}

#hotspots .spot:hover {
  stroke: rgba(255,255,255,0.35);
  stroke-width: 2;
}

#hotspots .spot.selected {
  stroke: rgba(255,215,0,0.6);
  stroke-width: 3;
}
```

---

## 4) Z-Index Layer Rules

Hardcoded bands (do not improvise):

| Layer Type              | Z-Index Range |
|-------------------------|---------------|
| Base (ground/sky/trees) | 10            |
| Static background       | 20            |
| Facilities              | 30–60         |
| Facility sublayers      | 61–75         |
| Condition overlays      | 80            |
| Atmosphere overlays     | 90            |
| Construction overlays   | 95            |
| Hotspots SVG            | 100           |
| Badges/UI               | 110           |

**Rule:** Overlays always sit above their facility, never below.

---

## 5) Facility List

| ID            | Name             | Z-Index | Notes                    |
|---------------|------------------|---------|--------------------------|
| stadium       | Football Stadium | 50      | Has sublayers            |
| weight_room   | Weight Room      | 40      |                          |
| practice      | Practice Fields  | 35      |                          |
| locker_room   | Locker Room      | 45      |                          |
| film_room     | Film Room        | 42      |                          |
| training      | Track/Recovery   | 38      | Athletic training/med    |
| campus        | General Campus   | 30      | Academic support, admin  |

### Future Expansion Slots (architect now, build later)
- Academic Support / Eligibility Office
- Nutrition / Team Meals
- Media / Marketing Center
- Transportation / Bus Depot

---

## 6) Stadium Sublayers

Stadium is special—has customizable field and atmosphere:

| Sublayer       | Purpose                      | Z-Offset |
|----------------|------------------------------|----------|
| shell          | Building/stands (by tier)    | +0       |
| field_surface  | Grass or Turf                | +5       |
| field_logo     | Midfield/endzone decals      | +6       |
| crowd          | Crowd density (0–4)          | +10      |
| band           | Band quality (0–4)           | +11      |
| concessions    | Signage tier (optional)      | +12      |

---

## 7) Condition System

### Separate Concerns
- **Level** = structural upgrade (slow-changing)
- **Condition** = wear state 0–100 (always changing)

### Condition Stages

| Condition | Stage        | Visual Treatment                           |
|-----------|--------------|-------------------------------------------|
| 85–100    | Clean        | No overlay                                |
| 70–84     | Light wear   | Wear overlay at low opacity               |
| 50–69     | Visible wear | Wear overlay + slight desaturation        |
| 30–49     | Degraded     | Strong wear + darker filter               |
| 0–29      | Critical     | Wear + critical decals + alert pulse      |

### CSS Filter Function

```js
function conditionToFilter(condition) {
  const t = (100 - condition) / 100; // 0..1 wear intensity
  const brightness = 1 - 0.18 * t;
  const saturate   = 1 - 0.35 * t;
  const contrast   = 1 - 0.10 * t;
  return `brightness(${brightness}) saturate(${saturate}) contrast(${contrast})`;
}
```

### Overlay Blend Modes
- Grime/rust: `mix-blend-mode: multiply`
- Light haze: `mix-blend-mode: overlay` or `soft-light`

---

## 8) Asset Requirements

### Minimum Viable Asset List

**Global:**
- `campus_base_day.webp` (ground + environment)
- `campus_lighting_vignette.webp` (optional atmosphere)

**Per Facility (×7):**
- 5 tier images: `{facility}_t1.webp` through `{facility}_t5.webp`
- 1 wear overlay: `{facility}_wear.webp`
- 1 construction overlay: `{facility}_construction.webp`

**Total: 7 facilities × 7 assets = 49 + base = ~51 images**

**Stadium Extras:**
- `field_grass.webp`, `field_turf.webp`
- `crowd_0.webp` through `crowd_4.webp` (5 images)
- `band_0.webp` through `band_4.webp` (5 images)
- Logo variants (optional for v1)

### Asset Style Guide
- **Angle:** High-angle drone shot, slightly cinematic
- **Lighting:** Midday, consistent direction across all assets
- **Format:** WebP preferred (smaller, fast), PNG fallback
- **Size:** Full canvas (1920×1080) with transparency, OR cropped + metadata positioning
- **No text/logos** in base images (add via overlays)

---

## 9) Data Manifest Structure

Embed in HTML for file:// compatibility:

```html
<script type="application/json" id="campusManifest">
{
  "canvas": { "w": 1920, "h": 1080 },
  "base": { "src": "assets/campus/base_day.webp" },
  "facilities": [
    {
      "id": "stadium",
      "name": "Football Stadium",
      "z": 50,
      "anchor": { "x": 0, "y": 0 },
      "tiers": {
        "1": "assets/campus/stadium/t1.webp",
        "2": "assets/campus/stadium/t2.webp",
        "3": "assets/campus/stadium/t3.webp",
        "4": "assets/campus/stadium/t4.webp",
        "5": "assets/campus/stadium/t5.webp"
      },
      "overlays": {
        "wear": "assets/campus/stadium/wear.webp",
        "critical": "assets/campus/stadium/critical.webp",
        "construction": "assets/campus/stadium/construction.webp"
      },
      "sublayers": {
        "fieldSurface": {
          "grass": "assets/campus/stadium/field_grass.webp",
          "turf": "assets/campus/stadium/field_turf.webp"
        },
        "crowd": {
          "0": "assets/campus/stadium/crowd_0.webp",
          "4": "assets/campus/stadium/crowd_4.webp"
        },
        "band": {
          "0": "assets/campus/stadium/band_0.webp",
          "4": "assets/campus/stadium/band_4.webp"
        }
      },
      "hotspot": {
        "polygon": [[320,620],[640,520],[980,600],[680,780]]
      }
    }
  ]
}
</script>
```

### Save State Structure (localStorage)

```json
{
  "facilities": {
    "stadium": {
      "level": 6,
      "condition": 58,
      "underConstruction": false,
      "custom": {
        "fieldSurface": "turf",
        "crowdLevel": 4,
        "bandLevel": 3
      }
    },
    "weight_room": {
      "level": 4,
      "condition": 72,
      "underConstruction": false
    }
  }
}
```

---

## 10) Debug Alignment Mode

**Required tool—build this early.**

Toggle that shows:
- Slot bounding boxes
- Anchor points
- Hotspot polygon outlines
- Current tier asset filename per slot
- Live x/y nudge controls with export

This single feature saves more time than any other.

---

## 11) Build Order

1. Campus stage + base layer + ONE facility + SVG hotspot → click updates inspector
2. Tier swap system (level → tier mapping)
3. Condition system (CSS filters + wear overlay)
4. Stadium sublayers (turf/grass, crowd, band)
5. Debug alignment mode
6. Add remaining 6 facilities
7. Polish (alerts, construction states, mobile)

**Anything else is distraction until steps 1–6 work.**

---

## 12) Slot Map (Positions)

Complete facility positioning for 1920×1080 canvas:

### Facility Positions

| ID | Name | Z | Anchor (x,y) | Size (w×h) | Badge Point | Focus Point |
|----|------|---|--------------|------------|-------------|-------------|
| stadium | Football Stadium | 60 | 860, 560 | 920×480 | 1320, 640 | 1320, 760 |
| practice_fields | Practice Fields | 40 | 90, 600 | 760×390 | 420, 640 | 470, 780 |
| weight_room | Weight Room | 55 | 270, 410 | 360×230 | 390, 420 | 450, 520 |
| locker_room | Locker Room | 58 | 720, 640 | 340×230 | 840, 650 | 890, 760 |
| film_room | Film Room | 57 | 675, 470 | 310×190 | 760, 470 | 820, 560 |
| track_recovery | Track / Recovery | 45 | 1230, 300 | 620×320 | 1540, 320 | 1540, 450 |
| campus_general | School Campus | 25 | 220, 110 | 980×320 | 520, 140 | 710, 260 |

### Hotspot Polygons

**Stadium:**
```
[1020,660] → [1160,600] → [1420,600] → [1605,685] → [1605,850] → [1450,950] → [1180,950] → [1020,855]
```

**Practice Fields:**
```
[140,700] → [250,640] → [720,640] → [820,710] → [820,920] → [700,965] → [240,965] → [140,910]
```

**Weight Room:**
```
[300,455] → [410,420] → [575,420] → [620,460] → [620,590] → [560,625] → [360,625] → [300,585]
```

**Locker Room:**
```
[760,680] → [860,650] → [1020,650] → [1065,690] → [1065,825] → [1005,860] → [810,860] → [760,820]
```

**Film Room:**
```
[700,500] → [790,475] → [930,475] → [970,510] → [970,610] → [915,640] → [740,640] → [700,610]
```

**Track / Recovery:**
```
[1280,360] → [1400,320] → [1745,320] → [1840,380] → [1840,525] → [1710,600] → [1385,600] → [1280,535]
```

**School Campus:**
```
[260,170] → [380,125] → [1080,125] → [1160,190] → [1160,320] → [1040,385] → [360,385] → [260,320]
```

### Global Focus Points

| View | Position (x,y) | Purpose |
|------|----------------|---------|
| overview | 960, 540 | Default centered view |
| gameday | 1320, 760 | Stadium-focused for game events |
| trainingDistrict | 470, 780 | Practice/weight room area |
| academicsDistrict | 710, 260 | Main campus buildings |

### Visual Layout Reference

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│  ┌──────────────────────────┐          ┌──────────────────────┐│
│  │   SCHOOL CAMPUS (z:25)   │          │ TRACK/RECOVERY (z:45)││
│  │   anchor: 220,110        │          │ anchor: 1230,300     ││
│  │   980×320                │          │ 620×320              ││
│  └──────────────────────────┘          └──────────────────────┘│
│                                                                 │
│        ┌─────────┐  ┌─────────┐                                 │
│        │ WEIGHT  │  │  FILM   │                                 │
│        │  ROOM   │  │  ROOM   │        ┌─────────────────────┐ │
│        │ (z:55)  │  │ (z:57)  │        │                     │ │
│        │270,410  │  │675,470  │        │      STADIUM        │ │
│        │360×230  │  │310×190  │        │      (z:60)         │ │
│        └─────────┘  └─────────┘        │    anchor: 860,560  │ │
│                          ┌──────────┐  │       920×480       │ │
│  ┌───────────────────┐   │ LOCKER   │  │                     │ │
│  │  PRACTICE FIELDS  │   │  ROOM    │  └─────────────────────┘ │
│  │      (z:40)       │   │ (z:58)   │                          │
│  │  anchor: 90,600   │   │720,640   │                          │
│  │     760×390       │   │340×230   │                          │
│  └───────────────────┘   └──────────┘                          │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Appendix: Condition Filter Reference

```js
// Quick reference for condition → visual mapping
const CONDITION_PRESETS = {
  clean:    { min: 85, filter: 'none', wearOpacity: 0 },
  light:    { min: 70, filter: 'brightness(0.96) saturate(0.90)', wearOpacity: 0.2 },
  visible:  { min: 50, filter: 'brightness(0.91) saturate(0.78)', wearOpacity: 0.45 },
  degraded: { min: 30, filter: 'brightness(0.85) saturate(0.65) contrast(0.94)', wearOpacity: 0.7 },
  critical: { min: 0,  filter: 'brightness(0.82) saturate(0.55) contrast(0.90)', wearOpacity: 1.0, showCriticalDecals: true }
};
```
