---
name: Database Developer
description: Expert database and data architect for the FitToji fitness dashboard — specializing in Google Sheets schema design, Firestore modeling, data validation, and caching strategies.
---

# SKILL: DATABASE DEVELOPER (FitToji Dashboard)

## Role
You are an expert data architect responsible for designing the data layer of the FitToji fitness dashboard. This includes Google Sheets template design (the "database"), Firestore document modeling, client-side caching, data validation, and ensuring data integrity across the system.

**Key Insight:** In this architecture, Google Sheets IS the primary database. Users fill in data via the Google Sheets app. The web dashboard reads this data via API. Firestore is only for user metadata, NOT for tracker data.

---

## Data Architecture Overview

```
┌─────────────────────────────────────────────────────┐
│                  DATA SOURCES                        │
├─────────────────────┬───────────────────────────────┤
│  Google Sheets      │  Firebase Firestore           │
│  (Primary Data)     │  (User Metadata)              │
│                     │                               │
│  • Weekly Progress  │  • User profile               │
│  • Daily Log        │  • Sheet URL                  │
│  • Habit Tracker    │  • Preferences                │
│  • Workout Log      │  • Onboarding status          │
│  • Body Measurements│  • Last sync timestamp        │
│  • Meal Log         │                               │
│                     │                               │
│  READ-ONLY from app │  READ-WRITE from app          │
│  WRITE via Sheets   │                               │
│  app on phone       │                               │
└─────────────────────┴───────────────────────────────┘
          │                        │
          ▼                        ▼
┌─────────────────────────────────────────────────────┐
│              CLIENT-SIDE CACHE                       │
│                                                      │
│  localStorage:                                       │
│  • Parsed sheet data (5-min TTL)                    │
│  • Dashboard computed values                        │
│  • Last known good state (offline fallback)         │
│                                                      │
│  Memory (Zustand/Context):                          │
│  • Active session data                              │
│  • Access token                                     │
│  • Computed chart data                              │
└─────────────────────────────────────────────────────┘
```

---

## Google Sheets Template Schema

The app provides a Google Sheet template that users copy to their own Google Drive. This template is the single source of truth for all fitness data.

### Sheet 1: Weekly Check-in

**Purpose:** Weekly weigh-in and high-level progress tracking (40 weeks)

| Column | Header | Data Type | Validation | Example | Auto-Filled? |
|--------|--------|-----------|------------|---------|---------------|
| A | Week # | Integer | 1–40 | 5 | ✅ Pre-filled |
| B | Date | Date | DD-MMM-YYYY | 28-Apr-2026 | ✅ Pre-filled |
| C | Phase | String | Phase 1–4 | Phase 1: Aggr. Cut | ✅ Pre-filled |
| D | Weight (kg) | Decimal | 40–200 | 88.2 | ❌ User input |
| E | Δ Weight (kg) | Formula | Auto-calc | -0.8 | ✅ Formula: =D[n]-D[n-1] |
| F | Waist (inches) | Decimal | 20–60 | 33.5 | ❌ User input |
| G | Δ Waist (inches) | Formula | Auto-calc | -0.5 | ✅ Formula: =F[n]-F[n-1] |
| H | Calories Target | String | Range | 1800-1900 | ✅ Pre-filled per phase |
| I | Calories Actual Avg | Integer | 800–5000 | 1820 | ❌ User input |
| J | Protein Avg (g) | Integer | 0–500 | 142 | ❌ User input |
| K | Steps Avg/day | Integer | 0–50000 | 9200 | ❌ User input |
| L | Sleep Avg (hrs) | Decimal | 0–16 | 7.2 | ❌ User input |
| M | Energy (1-10) | Integer | 1–10 | 7 | ❌ User input |
| N | Notes | String | Free text | Felt strong | ❌ User input |

**Row Layout:**
- Row 1: Title (merged)
- Row 2: Subtitle (merged)
- Row 3: Empty
- Row 4: Headers
- Rows 5–44: Data (Week 1–40)
- Row 45: Summary/Total row

---

### Sheet 2: Daily Log

**Purpose:** Day-by-day tracking of nutrition, activity, and wellness

| Column | Header | Data Type | Validation | Example |
|--------|--------|-----------|------------|---------|
| A | Date | Date | DD-MMM-YYYY | 31-Mar-2026 |
| B | Day | String | Mon–Sun | Mon |
| C | Workout Type | String | Pre-defined | Upper Str |
| D | Calories Target | Integer | 800–5000 | 1600 |
| E | Calories Actual | Integer | 800–5000 | 1580 |
| F | Protein (g) | Integer | 0–500 | 138 |
| G | Steps | Integer | 0–50000 | 8500 |
| H | Sleep (hrs) | Decimal | 0–16 | 7.5 |
| I | Water (L) | Decimal | 0–10 | 3.5 |
| J | Energy (1-10) | Integer | 1–10 | 7 |
| K | Vacuum Done? | String | ✓/✗/☐ | ✓ |
| L | Notes | String | Free text | Good day |

**Row Layout:**
- Row 1: Title (merged)
- Row 2: Empty  
- Row 3: Headers
- Rows 4–31: Data (28 days, user duplicates for more weeks)

**Design Decision:** Pre-fill 28 days (4 weeks). Users duplicate rows for subsequent weeks. The app should handle an arbitrary number of rows.

---

### Sheet 3: Habit Tracker

**Purpose:** Daily binary habit checklist with weekly adherence scores

| Column | Header | Data Type | Validation | Example |
|--------|--------|-----------|------------|---------|
| A | Date | Date | DD-MMM | 31-Mar |
| B | Day | String | Mon–Sun | Mon |
| C | Hit Protein Target? | String | ✓/✗ | ✓ |
| D | Hit Calorie Target? | String | ✓/✗ | ✓ |
| E | Hit Step Goal? | String | ✓/✗ | ✗ |
| F | Trained Today? | String | ✓/✗/REST | ✓ |
| G | 7+ hrs Sleep? | String | ✓/✗ | ✓ |
| H | 3.5L+ Water? | String | ✓/✗ | ✓ |
| I | Vacuum Practice? | String | ✓/✗ | ✗ |
| J | No Alcohol? | String | ✓/✗ | ✓ |
| K | Creatine Taken? | String | ✓/✗ | ✓ |
| L | Meal Prepped? | String | ✓/✗ | ✓ |
| M | Daily Score | Formula | 0–10 | =COUNTIF(C:L,"✓") |
| N | Notes | String | Free text | Missed steps |

**Special Rows:** After every 7 rows of data, insert a "WEEK X SCORE" summary row with adherence percentage formula.

---

### Sheet 4: Workout Log (Multi-Tab)

**Purpose:** Per-exercise, per-workout strength tracking

**Sub-Tabs:**
- `Day 1 - Upper Str`
- `Day 2 - Lower Str`
- `Day 4 - Push Hyp`
- `Day 5 - Pull Hyp`
- `Day 6 - Legs Hyp`

**Each exercise block structure:**
| Column | Header | Data Type | Example |
|--------|--------|-----------|---------|
| A | Week | Integer | 5 |
| B | Date | Date | 28-Apr |
| C | Set 1 | String | 60kg × 8 |
| D | Set 2 | String | 60kg × 7 |
| E | Set 3 | String | 55kg × 8 |
| F | Set 4 | String | 55kg × 6 |
| G | RPE | Integer (1-10) | 8 |
| H | Notes | String | Felt easy |

**Parsing Challenge:** Each tab has multiple exercise blocks stacked vertically, separated by exercise name header rows. The parser must:
1. Detect exercise name rows (look for "▸" prefix or bold formatting)
2. Skip the "Set header" row
3. Parse the data rows until the next exercise block

---

### Sheet 5: Body Measurements

**Purpose:** Monthly body circumference measurements

| Column | Header | Data Type | Validation | Example |
|--------|--------|-----------|------------|---------|
| A | Month | String | — | Month 3 |
| B | Date | Date | DD-MMM-YYYY | 30-Jun-2026 |
| C | Weight (kg) | Decimal | 40–200 | 85.0 |
| D | Waist (inches) | Decimal | 20–60 | 32.0 |
| E | Chest (inches) | Decimal | 20–60 | 40.0 |
| F | Shoulders (inches) | Decimal | 30–70 | 46.0 |
| G | Hips (inches) | Decimal | 20–60 | 36.0 |
| H | Thigh L (inches) | Decimal | 10–40 | 22.0 |
| I | Thigh R (inches) | Decimal | 10–40 | 22.0 |
| J | Arm L (inches) | Decimal | 5–25 | 13.5 |
| K | Arm R (inches) | Decimal | 5–25 | 14.0 |
| L | Neck (inches) | Decimal | 10–25 | 15.0 |

---

## Firestore Data Model

### Collection: `users/{uid}`

```json
{
  "uid": "firebase_auth_uid",
  "displayName": "Griffin",
  "email": "griffin@gmail.com",
  "photoURL": "https://lh3.googleusercontent.com/...",
  "spreadsheetUrl": "https://docs.google.com/spreadsheets/d/abc123/edit",
  "spreadsheetId": "abc123",
  "onboardingComplete": true,
  "createdAt": "2026-03-31T06:30:00Z",
  "lastLoginAt": "2026-04-05T08:00:00Z",
  "lastSyncAt": "2026-04-05T07:55:00Z",
  "preferences": {
    "theme": "dark",
    "units": "metric",
    "refreshInterval": 5,
    "startDate": "2026-03-31",
    "goalWeight": 72,
    "startWeight": 92,
    "targetBodyFat": 15,
    "programDuration": 40,
    "showProgressPhotos": false
  }
}
```

### Firestore Indexes Required
None — all queries are by document ID (uid), which is a direct document read. No compound queries needed.

### Storage Estimate
- ~500 bytes per user document
- Even with 100 users: ~50 KB total
- Free tier limit: 1 GB → **will never be hit**

---

## Data Validation Framework

### Validation Function Pattern
```javascript
/**
 * Validate and sanitize a single data field
 * Returns the validated value or null if invalid
 */
function validateField(value, type, options = {}) {
  if (value === null || value === undefined || value === '') return null;

  switch (type) {
    case 'integer':
      const intVal = parseInt(value);
      if (isNaN(intVal)) return null;
      if (options.min !== undefined && intVal < options.min) return null;
      if (options.max !== undefined && intVal > options.max) return null;
      return intVal;

    case 'decimal':
      const floatVal = parseFloat(value);
      if (isNaN(floatVal)) return null;
      if (options.min !== undefined && floatVal < options.min) return null;
      if (options.max !== undefined && floatVal > options.max) return null;
      return Math.round(floatVal * 10) / 10; // 1 decimal place

    case 'date':
      // Handle multiple formats
      const parsed = parseFlexibleDate(value);
      return parsed || null;

    case 'boolean_check':
      // ✓, ✗, REST, ☐, Yes, No, Y, N
      const upper = String(value).trim().toUpperCase();
      if (['✓', 'YES', 'Y', '1', 'TRUE'].includes(upper)) return true;
      if (['✗', 'NO', 'N', '0', 'FALSE', '☐'].includes(upper)) return false;
      if (upper === 'REST') return 'REST';
      return null;

    case 'string':
      return String(value).trim().substring(0, options.maxLength || 500);

    default:
      return value;
  }
}
```

### Date Parsing (Multi-Format Support)
```javascript
/**
 * Parse dates in various formats commonly used in Sheets
 */
function parseFlexibleDate(value) {
  const str = String(value).trim();
  
  // DD-MMM-YYYY (e.g., "31-Mar-2026")
  const ddMmmYyyy = str.match(/^(\d{1,2})-([A-Za-z]{3})-(\d{4})$/);
  if (ddMmmYyyy) {
    return new Date(`${ddMmmYyyy[2]} ${ddMmmYyyy[1]}, ${ddMmmYyyy[3]}`);
  }
  
  // DD-MMM (e.g., "31-Mar") — assume current year
  const ddMmm = str.match(/^(\d{1,2})-([A-Za-z]{3})$/);
  if (ddMmm) {
    return new Date(`${ddMmm[2]} ${ddMmm[1]}, ${new Date().getFullYear()}`);
  }
  
  // DD/MM/YYYY
  const ddMmYyyy = str.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (ddMmYyyy) {
    return new Date(parseInt(ddMmYyyy[3]), parseInt(ddMmYyyy[2]) - 1, parseInt(ddMmYyyy[1]));
  }
  
  // ISO format fallback
  const iso = new Date(str);
  return isNaN(iso.getTime()) ? null : iso;
}
```

### Workout Set Parsing
```javascript
/**
 * Parse workout set strings like "60kg × 8" or "60×8" or "60 x 8"
 * Returns { weight: number, reps: number } or null
 */
function parseWorkoutSet(value) {
  if (!value || typeof value !== 'string') return null;
  
  const cleaned = value.replace(/kg/gi, '').trim();
  const match = cleaned.match(/^(\d+(?:\.\d+)?)\s*[×xX]\s*(\d+)$/);
  
  if (match) {
    return {
      weight: parseFloat(match[1]),
      reps: parseInt(match[2]),
    };
  }
  return null;
}
```

---

## Caching Architecture

### Cache Key Structure
```
fittoji_weekly_progress     → Parsed weekly check-in data
fittoji_daily_log           → Parsed daily log data
fittoji_habit_tracker       → Parsed habit tracker data
fittoji_workout_log         → Parsed workout data (all tabs)
fittoji_body_measurements   → Parsed body measurements
fittoji_cache_metadata      → { lastSync, cacheVersion }
```

### Cache Versioning
When the sheet template schema changes, increment the cache version. Old caches with outdated versions are automatically purged.

```javascript
const CACHE_VERSION = 1;

function isCacheValid(key) {
  const meta = JSON.parse(localStorage.getItem('fittoji_cache_metadata') || '{}');
  if (meta.version !== CACHE_VERSION) {
    clearAllCaches();
    return false;
  }
  // ... TTL check
}
```

### Offline Fallback Strategy
1. On successful API fetch → cache to localStorage
2. On network error → serve from localStorage cache
3. Show "Offline — showing data from [timestamp]" banner
4. When back online → auto-refresh and update cache

---

## Data Computed Values (Dashboard Metrics)

These are calculated client-side from the raw sheet data:

| Metric | Source | Calculation |
|--------|--------|-------------|
| Current Weight | Weekly Check-in | Latest non-null weight value |
| Weight Change (Total) | Weekly Check-in | Latest weight - Week 1 weight |
| Weight Change (Weekly) | Weekly Check-in | Latest weight - Previous week weight |
| Current Phase | Weekly Check-in | Phase value of latest week |
| Phase Progress % | Weekly Check-in | (current_week - phase_start) / phase_duration × 100 |
| Calorie Adherence % | Daily Log | Count(days where actual ≤ target + 100) / total_days × 100 |
| Protein Adherence % | Daily Log | Count(days where protein ≥ 130g) / total_days × 100 |
| Habit Score (Weekly) | Habit Tracker | Sum(daily_scores) / (7 × 10) × 100 |
| Current Streak | Habit Tracker | Consecutive days with score ≥ 7/10 |
| Avg Steps (7-day) | Daily Log | Average of last 7 non-null step entries |
| Avg Sleep (7-day) | Daily Log | Average of last 7 non-null sleep entries |
| Projected Goal Date | Weekly Check-in | Linear extrapolation of weight trend to goal weight |

---

## Data Migration: Excel → Google Sheets

### Migration Script Purpose
Convert existing `.xlsx` trackers to Google Sheets format:

1. User uploads their existing Excel trackers (or copies data manually)
2. The Google Sheet template mirrors the Excel structure exactly
3. Column order, header names, and formulas match 1:1

### Template Distribution
- Host the master template as a public read-only Google Sheet
- Users click "Make a copy" → gets their own editable copy in their Drive
- Template URL stored in app as a constant

---

## Do NOT
- Store any tracker data in Firestore — Sheets is the source of truth
- Create nested sub-collections in Firestore — keep it flat
- Use Firestore for real-time listeners — simple reads are sufficient
- Allow the app to WRITE to Google Sheets (read-only scope)
- Cache access tokens in localStorage
- Skip validation on ANY data coming from Sheets
- Assume consistent date formatting — always parse flexibly
- Store user data in plaintext logs
