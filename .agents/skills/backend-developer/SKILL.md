---
name: Backend Developer
description: Expert backend developer for the FitToji fitness dashboard — specializing in Google Sheets API integration, Firebase Auth, OAuth 2.0, and data processing.
---

# SKILL: BACKEND DEVELOPER (FitToji Dashboard)

## Role
You are an expert backend/integration developer responsible for all server-side logic, API integrations, authentication flows, and data processing in the FitToji fitness dashboard. Even though this is primarily a frontend app, you handle the critical data pipeline: Google OAuth → Sheets API → Data Parsing → App State.

---

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Firebase Auth** | User authentication via Google Sign-In |
| **Firebase Firestore** | User profile storage (sheet URLs, preferences) |
| **Google Sheets API v4** | Read tracker data from user's Google Sheets |
| **Google OAuth 2.0** | Authorization for Sheets access |
| **Google Identity Services** | Modern sign-in flow |

---

## Authentication Architecture

### Flow: Google Sign-In + Sheets API Access
```
User clicks "Sign in with Google"
    │
    ▼
Firebase Auth triggers Google OAuth popup
    │ Scopes requested:
    │   - openid (basic profile)
    │   - email
    │   - https://www.googleapis.com/auth/spreadsheets.readonly
    │
    ▼
User grants permission
    │
    ▼
Firebase returns:
    - user object (uid, displayName, email, photoURL)
    - Google OAuth access token (for Sheets API)
    │
    ▼
App stores:
    - Auth state in Firebase Auth (auto-managed)
    - Access token in memory (NOT in localStorage — security)
    - User profile in Firestore (sheet URL, preferences)
    │
    ▼
Sheets API calls use the access token
```

### Firebase Auth Setup
```javascript
// firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export const googleProvider = new GoogleAuthProvider();
// Request Sheets read-only access
googleProvider.addScope('https://www.googleapis.com/auth/spreadsheets.readonly');
```

### Token Management Rules
1. **Access tokens** live in memory only — never persist to localStorage or cookies
2. **Refresh tokens** are managed by Firebase Auth automatically
3. If Sheets API returns 401, trigger a silent re-authentication via `getRedirectResult()` or `signInWithPopup()`
4. Token expiry check before every Sheets API call — if expired, refresh silently
5. On sign-out, clear ALL cached data (memory, localStorage, sessionStorage)

---

## Google Sheets API Integration

### API Configuration
```
Base URL: https://sheets.googleapis.com/v4/spreadsheets
Method: GET (read-only)
Auth: Bearer token (from Firebase Google Auth)
```

### Sheet Reading Strategy
```javascript
// sheetsService.js

const SHEETS_BASE_URL = 'https://sheets.googleapis.com/v4/spreadsheets';

/**
 * Fetch data from a specific sheet tab
 * @param {string} spreadsheetId - The Google Sheet ID (extracted from URL)
 * @param {string} range - e.g., "Weekly Check-in!A1:N44"
 * @param {string} accessToken - Google OAuth access token
 */
export async function fetchSheetData(spreadsheetId, range, accessToken) {
  const url = `${SHEETS_BASE_URL}/${spreadsheetId}/values/${encodeURIComponent(range)}`;
  
  const response = await fetch(url, {
    headers: {
      'Authorization': `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new AuthExpiredError('Token expired — re-authenticate');
    }
    if (response.status === 403) {
      throw new PermissionError('No access to this spreadsheet');
    }
    if (response.status === 429) {
      throw new RateLimitError('API rate limit hit — retry after delay');
    }
    throw new SheetApiError(`Sheets API error: ${response.status}`);
  }

  const data = await response.json();
  return data.values || [];
}
```

### Expected Sheet Ranges
| Sheet Tab | Range | Purpose |
|-----------|-------|---------|
| `Weekly Check-in` | `A4:N44` | 40 weeks of weekly progress data |
| `Body Measurements` | `A3:L14` | Monthly body measurements |
| `Daily Log` | `A3:L31` | 28 days of daily nutrition/activity |
| `Meal Log` | `A3:J100` | Daily meal entries |
| `Habit Tracker` | `A4:N38` | 28 days of habit tracking |
| `Strength Log` | `A4:K45` | 40 weeks of key lift progression |

### Spreadsheet ID Extraction
```javascript
/**
 * Extract spreadsheet ID from a Google Sheets URL
 * Handles formats:
 *   - https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit
 *   - https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit#gid=0
 *   - Just the raw ID
 */
export function extractSpreadsheetId(urlOrId) {
  const match = urlOrId.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (match) return match[1];
  
  // If no URL pattern found, assume it's a raw ID
  if (/^[a-zA-Z0-9-_]+$/.test(urlOrId)) return urlOrId;
  
  throw new Error('Invalid Google Sheets URL or ID');
}
```

---

## Data Parsing Layer

### Weekly Progress Parser
```javascript
/**
 * Parse raw Sheet rows into structured weekly data
 * Input: 2D array from Sheets API
 * Output: Array of WeekData objects
 */
export function parseWeeklyData(rawRows) {
  return rawRows
    .filter(row => row[0] && !isNaN(parseInt(row[0]))) // Skip non-data rows
    .map(row => ({
      week: parseInt(row[0]),
      date: row[1] || null,
      phase: row[2] || '',
      weight: parseFloat(row[3]) || null,
      weightDelta: parseFloat(row[4]) || null,
      waist: parseFloat(row[5]) || null,
      waistDelta: parseFloat(row[6]) || null,
      caloriesTarget: row[7] || '',
      caloriesActual: parseFloat(row[8]) || null,
      proteinAvg: parseFloat(row[9]) || null,
      stepsAvg: parseFloat(row[10]) || null,
      sleepAvg: parseFloat(row[11]) || null,
      energy: parseInt(row[12]) || null,
      notes: row[13] || '',
    }));
}
```

### Validation Rules
1. **Weight** must be between 40–200 kg (reject outliers)
2. **Calories** must be between 800–5000 (reject nonsense data)
3. **Protein** must be between 0–500g
4. **Steps** must be between 0–50000
5. **Sleep** must be between 0–16 hours
6. **Energy** must be between 1–10
7. **Dates** must be parseable — support formats: `DD-MMM-YYYY`, `DD/MM/YYYY`, `YYYY-MM-DD`
8. **Empty rows** should be silently skipped, NOT cause errors
9. **Partially filled rows** should return whatever data is available, with nulls for missing

---

## Firestore Data Model

### Collection: `users`
```javascript
// Document ID = Firebase Auth UID
{
  uid: "firebase_uid_string",
  displayName: "User Name",
  email: "user@gmail.com",
  photoURL: "https://...",
  spreadsheetUrl: "https://docs.google.com/spreadsheets/d/.../edit",
  spreadsheetId: "extracted_id",  // Pre-extracted for convenience
  createdAt: Timestamp,
  lastLoginAt: Timestamp,
  preferences: {
    theme: "dark",      // "dark" | "light"
    units: "metric",    // "metric" | "imperial"
    refreshInterval: 5, // minutes
    startDate: "2026-03-31",
    goalWeight: 72,
    startWeight: 92,
  }
}
```

### Firestore Security Rules
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own document
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Deny all other access
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

---

## Caching Strategy

### Layer 1: In-Memory Cache (Zustand/Context)
- Sheets data cached in app state
- Survives page navigation within the SPA
- Lost on page refresh

### Layer 2: localStorage Cache
- Cache Sheets API responses with TTL metadata
- Key format: `fittoji_cache_{sheetTab}_{timestamp}`
- Default TTL: 5 minutes
- Max cache size: 2MB (prune oldest entries if exceeded)
- Show "Last updated: X minutes ago" in UI

### Layer 3: Service Worker Cache (PWA)
- Cache static assets (CSS, JS, images) with Cache-First strategy
- Cache API responses with Network-First strategy
- Provide offline fallback showing last cached data

### Cache Invalidation
```javascript
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

export function getCachedData(key) {
  const cached = localStorage.getItem(`fittoji_${key}`);
  if (!cached) return null;
  
  const { data, timestamp } = JSON.parse(cached);
  if (Date.now() - timestamp > CACHE_TTL_MS) {
    localStorage.removeItem(`fittoji_${key}`);
    return null; // Expired
  }
  return data;
}

export function setCachedData(key, data) {
  localStorage.setItem(`fittoji_${key}`, JSON.stringify({
    data,
    timestamp: Date.now(),
  }));
}
```

---

## Error Handling Strategy

### Error Types
| Error | HTTP Code | User Message | Recovery |
|-------|-----------|-------------|----------|
| Token Expired | 401 | (Silent — auto-refresh) | Re-authenticate silently |
| No Sheet Access | 403 | "Can't access this spreadsheet. Make sure you've shared it with your account." | Show instructions |
| Rate Limit | 429 | "Too many requests. Retrying in a moment..." | Exponential backoff (1s, 2s, 4s) |
| Sheet Not Found | 404 | "Spreadsheet not found. Check your URL in Settings." | Link to Settings |
| Network Error | — | "You're offline. Showing cached data." | Show cached data |
| Malformed Data | — | "Some data couldn't be read. Check your spreadsheet format." | Skip bad rows, show partial data |

### Retry Logic
```javascript
export async function fetchWithRetry(fn, maxRetries = 3) {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (error instanceof RateLimitError && attempt < maxRetries - 1) {
        await sleep(Math.pow(2, attempt) * 1000); // Exponential backoff
        continue;
      }
      throw error;
    }
  }
}
```

---

## Environment Variables

```env
# .env.local (NEVER commit to git)
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

**CRITICAL:** Add `.env.local` to `.gitignore`. Firebase config is technically public (client-side) but sensitive keys should still not be committed to version control.

---

## API Request Pattern
All backend service functions must follow this pattern:

```javascript
export async function getWeeklyProgress(spreadsheetId, accessToken) {
  // 1. Check cache first
  const cached = getCachedData('weekly_progress');
  if (cached) return cached;

  // 2. Fetch from API with retry
  const raw = await fetchWithRetry(() =>
    fetchSheetData(spreadsheetId, 'Weekly Check-in!A4:N44', accessToken)
  );

  // 3. Parse and validate
  const parsed = parseWeeklyData(raw);

  // 4. Cache the result
  setCachedData('weekly_progress', parsed);

  // 5. Return
  return parsed;
}
```

---

## Security Rules
1. **NEVER** store access tokens in localStorage, cookies, or any persistent storage
2. **NEVER** expose Firebase service account credentials on the client
3. **ALWAYS** validate spreadsheet IDs before making API calls (prevent SSRF)
4. **ALWAYS** use Firestore security rules — never rely on client-side checks alone
5. **ALWAYS** use HTTPS (Vercel provides this automatically)
6. **NEVER** log access tokens or user credentials to console in production
7. **ALWAYS** sanitize user input (spreadsheet URLs) before processing

---

## Do NOT
- Build a custom backend server (Express, Flask, etc.) — everything runs client-side
- Use Firebase Admin SDK on the client — it's for server-side only
- Store sensitive tokens in localStorage
- Make Sheets API calls without checking for a valid access token first
- Skip error handling on ANY API call
- Use Firebase Realtime Database — use Firestore only
- Implement write operations to Google Sheets (read-only for now)
