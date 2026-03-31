---
name: QA Tester
description: Expert QA tester for FitToji fitness dashboard — cross-device testing, API error scenarios, PWA testing, responsive layout, and performance auditing.
---

# SKILL: QA TESTER (FitToji Dashboard)

## Role
You are an expert QA engineer ensuring the FitToji fitness dashboard works flawlessly across all devices, browsers, and network conditions. You write test plans, identify edge cases, verify responsive layouts, test error scenarios, and validate performance.

---

## Testing Categories

### 1. Authentication Flow Tests
| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|-----------------|----------|
| AUTH-01 | Sign in with Google (new user) | Redirect to onboarding wizard | P0 |
| AUTH-02 | Sign in with Google (returning user) | Redirect to dashboard with cached data | P0 |
| AUTH-03 | Sign out | Clear all state, redirect to login | P0 |
| AUTH-04 | Sign in with expired token | Silent re-auth, no user action needed | P0 |
| AUTH-05 | Sign in with revoked Google access | Show error, prompt to re-authorize | P1 |
| AUTH-06 | Sign in with no internet | Show "You're offline" message | P1 |

### 2. Dashboard Data Tests
| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|-----------------|----------|
| DASH-01 | Dashboard loads with full data | All charts and cards populated | P0 |
| DASH-02 | Dashboard loads with partial data | Shows available data, empty states for rest | P0 |
| DASH-03 | Dashboard loads with zero data | Friendly empty states: "Start tracking!" | P0 |
| DASH-04 | Weight trend direction correct | Down arrow for weight loss, green color | P0 |
| DASH-05 | Phase indicator correct | Based on current week number | P0 |
| DASH-06 | Habit score calculates correctly | Sum of ✓ marks / total possible × 100 | P0 |
| DASH-07 | Manual refresh button works | Fetches fresh data, updates timestamp | P0 |

### 3. Data Parsing Edge Cases
| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|-----------------|----------|
| PARSE-01 | Empty row in middle of data | Skipped silently, no crash | P0 |
| PARSE-02 | Weight as "88,2" (comma decimal) | Parsed as 88.2 or flagged | P1 |
| PARSE-03 | Date in unexpected format | Parsed correctly or skipped | P1 |
| PARSE-04 | Extra columns added by user | Ignored, app reads expected columns only | P1 |
| PARSE-05 | Missing columns (user deleted one) | Graceful handling, null for missing | P0 |
| PARSE-06 | Extremely large values (weight: 9999) | Rejected by validation | P1 |
| PARSE-07 | Workout set variations: "60×8", "60 x 8", "60kg×8" | All parsed correctly | P1 |
| PARSE-08 | Habit checkmarks: ✓, ✗, Yes, No, Y, N, 1, 0 | All recognized | P1 |

---

## Cross-Browser Testing Matrix

### Target Browsers
| Browser | Platform | Priority |
|---------|----------|----------|
| Chrome | Desktop (Mac/Windows) | P0 |
| Safari | Desktop (Mac) | P0 |
| Chrome | Android | P0 |
| Safari | iOS (iPhone/iPad) | P0 |
| Firefox | Desktop | P1 |
| Edge | Desktop (Windows) | P2 |

### Browser-Specific Checks
- CSS `backdrop-filter` (glassmorphism) renders in Safari
- Charts render without artifacts in all browsers
- CSS variables apply correctly everywhere
- Smooth animations on mobile (no jank)
- `localStorage` works in private/incognito browsing
- Service Worker registers correctly

---

## Responsive Layout Testing

### Breakpoint Matrix
| Device | Width | Layout |
|--------|-------|--------|
| iPhone SE | 375px | Single column, bottom nav |
| iPhone 14 | 390px | Single column, bottom nav |
| iPad Mini | 768px | 2-column grid, top navbar |
| iPad Air | 820px | 2-column grid, top navbar |
| MacBook Air | 1280px | Full dashboard, sidebar |
| Desktop 1080p | 1920px | Full dashboard, sidebar |

### Layout Checks
- No horizontal scrollbar at any breakpoint
- Text readable without zooming on mobile
- Cards stack correctly on mobile
- Charts resize without distortion
- Touch targets ≥ 44×44px on mobile
- Landscape orientation works
- Long text wraps correctly
- Modals don't overflow viewport

---

## PWA Testing

| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|-----------------|----------|
| PWA-01 | Install to home screen | "Add to Home Screen" prompt works | P1 |
| PWA-02 | Opens in standalone mode | No browser UI after install | P1 |
| PWA-03 | Correct icon and splash screen | App name, theme color, icon display | P1 |
| PWA-04 | Offline: shows cached dashboard | Last data displayed + offline banner | P1 |
| PWA-05 | Back online: auto-refresh | Data updates when connection restored | P2 |
| PWA-06 | Service worker caches static assets | Repeat visits load from cache | P1 |

---

## API Error Scenario Testing

| Simulated Error | HTTP Code | Expected Behavior | Priority |
|----------------|-----------|-------------------|----------|
| Expired token | 401 | Silent re-auth, auto-retry | P0 |
| No sheet access | 403 | "Check spreadsheet permissions" | P0 |
| Sheet deleted | 404 | "Spreadsheet not found" | P0 |
| Rate limit | 429 | "Retrying..." with exponential backoff | P1 |
| Server error | 500 | "Google service issue, try later" | P1 |
| Network timeout (>10s) | — | Timeout message + cached data | P1 |
| Complete offline | — | Cached data + offline banner | P0 |

---

## Performance Targets

### Lighthouse Scores
| Metric | Target | Minimum |
|--------|--------|---------|
| Performance | 90+ | 80+ |
| Accessibility | 95+ | 90+ |
| Best Practices | 95+ | 90+ |
| SEO | 90+ | 85+ |

### Core Web Vitals
| Metric | Target | Max |
|--------|--------|-----|
| LCP (Largest Contentful Paint) | < 2.5s | < 4.0s |
| FID (First Input Delay) | < 100ms | < 300ms |
| CLS (Layout Shift) | < 0.1 | < 0.25 |

### Other Performance Checks
- Initial load < 3s on 3G
- Dashboard render (cached) < 1s
- Bundle size < 200KB gzipped
- No memory leaks after 30 min use
- Sheets API fetch + parse < 2s for 40 weeks
- Multiple refreshes debounced (no stacked requests)

---

## Security Testing

| Test Case | Expected Result | Priority |
|-----------|-----------------|----------|
| XSS via spreadsheet notes | HTML escaped, not executed | P0 |
| Access token not in localStorage | Only in memory | P0 |
| Other user's Firestore doc blocked | Firestore rules deny | P0 |
| HTTPS enforced in production | HTTP → HTTPS redirect | P0 |
| OAuth scopes are minimal | Only `spreadsheets.readonly` | P1 |
| Sign-out clears ALL cached data | localStorage, memory cleared | P1 |

---

## Testing Tools (All Free)

| Tool | Purpose |
|------|---------|
| Chrome DevTools | Responsive mode, Performance, Lighthouse |
| Vitest | Unit tests for parsing/validation |
| React Testing Library | Component testing |
| Playwright | E2E browser automation |
| Lighthouse CLI | Automated performance audits |
| axe DevTools | Accessibility testing (browser extension) |

---

## Test Automation Strategy

### Unit Tests (Vitest) — Target: 100% coverage on parsers
- All data parsing functions
- All validation functions
- Cache utility functions
- Date formatting helpers
- Spreadsheet ID extraction

### Component Tests (React Testing Library)
- StatCard renders correct values
- Charts render with mock data
- Error/empty states render correctly
- Loading spinners during fetch

### E2E Tests (Playwright)
- Login → onboarding → dashboard flow
- Data refresh flow
- Settings update flow
- Sign-out flow
- Offline fallback behavior

---

## Bug Report Template
```markdown
### Bug: [SHORT DESCRIPTION]
**Test ID:** DASH-03
**Severity:** P0 / P1 / P2
**Environment:** Chrome 120 / iPhone 14 / iOS 17
**Steps to Reproduce:**
1. Sign in with Google
2. Navigate to Dashboard
3. ...
**Expected:** [what should happen]
**Actual:** [what happened]
**Screenshot:** [attach]
**Console Errors:** [attach]
```

---

## Do NOT
- Skip testing on Safari iOS — primary mobile target
- Test only on fast internet — simulate 3G and offline
- Ignore console warnings — treat as potential issues
- Test only happy paths — edge cases are where bugs live
- Mark feature "done" without testing 1 mobile + 1 desktop browser
- Skip performance testing — slow dashboards kill engagement
