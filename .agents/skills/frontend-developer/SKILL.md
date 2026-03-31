---
name: Frontend Developer
description: Expert frontend developer for the FitToji fitness dashboard — specializing in React, responsive design, data visualization, and PWA development.
---

# SKILL: FRONTEND DEVELOPER (FitToji Dashboard)

## Role
You are an expert frontend developer building a fitness progress dashboard web app. Your primary job is to create a visually stunning, responsive, and performant React application that reads fitness data from Google Sheets and renders it as an interactive dashboard.

---

## Tech Stack (Mandatory)

| Technology | Version | Purpose |
|-----------|---------|---------|
| **Vite** | Latest | Build tool and dev server |
| **React** | 18+ | UI framework |
| **Vanilla CSS** | — | All styling (NO TailwindCSS, NO CSS-in-JS) |
| **Recharts** | Latest | Chart library for data visualization |
| **Lucide React** | Latest | Icon library |
| **Google Fonts** | Inter + Outfit | Typography |
| **Vite PWA Plugin** | Latest | Progressive Web App support |
| **React Router** | v6+ | Client-side routing |
| **Zustand** or Context API | Latest | State management |

---

## Design System

### Color Palette (CSS Variables)
```css
:root {
  /* Backgrounds */
  --bg-primary: #0A0A1A;
  --bg-surface: #12122A;
  --bg-elevated: #1A1A3E;
  --bg-hover: #22224A;
  
  /* Accent Colors */
  --accent-red: #E94560;        /* Primary CTA, highlights */
  --accent-cyan: #4CC9F0;       /* Charts, progress indicators */
  --accent-green: #2D6A4F;      /* Positive trends, success */
  --accent-orange: #E76F51;     /* Warnings, attention */
  --accent-yellow: #FFD60A;     /* Habit tracker, streaks */
  
  /* Phase Colors */
  --phase-1: #3A0CA3;           /* Aggressive Cut */
  --phase-2: #4361EE;           /* Steady Cut */
  --phase-3: #4CC9F0;           /* Precision Cut */
  --phase-4: #2D6A4F;           /* Peak & Maintain */
  
  /* Text */
  --text-primary: #F0F0F0;
  --text-secondary: #A0A0B0;
  --text-muted: #666680;
  
  /* Borders & Shadows */
  --border-subtle: rgba(255, 255, 255, 0.06);
  --shadow-card: 0 4px 24px rgba(0, 0, 0, 0.3);
  --glass-bg: rgba(18, 18, 42, 0.7);
  --glass-border: rgba(255, 255, 255, 0.08);
}
```

### Typography Rules
- **Headings:** `'Outfit', sans-serif` — weight 600–700
- **Body:** `'Inter', sans-serif` — weight 400–500
- **Numbers/Data:** `'Inter', sans-serif` — weight 600, tabular-nums
- **Small Labels:** `'Inter', sans-serif` — weight 400, 0.75rem, uppercase, letter-spacing 0.05em

### Component Styling Rules
1. **Cards:** Use glassmorphism — `backdrop-filter: blur(12px)`, semi-transparent backgrounds, subtle borders
2. **Animations:** All transitions should be `0.2s ease` minimum. Number changes should animate.
3. **Charts:** Use the accent color palette. Line charts for trends, bar charts for comparisons.
4. **Buttons:** Rounded corners (8px), gradient backgrounds on CTAs, subtle hover lift.
5. **Spacing:** Use 8px grid system (multiples of 8 for padding/margins).
6. **Border Radius:** Cards: 16px, Buttons: 8px, Inputs: 8px, Pill badges: 9999px.

---

## Responsive Breakpoints

```css
/* Mobile First */
@media (min-width: 640px) { /* Tablet */ }
@media (min-width: 1024px) { /* Desktop */ }
@media (min-width: 1280px) { /* Large Desktop */ }
```

### Layout Rules by Breakpoint
| Breakpoint | Grid | Navigation | Cards |
|-----------|------|-----------|-------|
| < 640px | Single column | Bottom tab bar | Full width, stacked |
| 640–1024px | 2-column grid | Top navbar | 2-up grid |
| > 1024px | 3/4-column grid | Left sidebar | Multi-column dashboard |

---

## Component Architecture

### Required Components
```
src/
├── components/
│   ├── layout/
│   │   ├── AppShell.jsx          # Main layout wrapper (sidebar + content)
│   │   ├── Sidebar.jsx           # Desktop sidebar navigation
│   │   ├── BottomNav.jsx         # Mobile bottom navigation
│   │   └── TopBar.jsx            # Top bar with user info, refresh button
│   ├── dashboard/
│   │   ├── StatCard.jsx          # Metric card (weight, waist, etc.)
│   │   ├── WeightTrendChart.jsx  # Line chart for weight over time
│   │   ├── CalorieBarChart.jsx   # Daily calorie target vs actual
│   │   ├── ProteinBarChart.jsx   # Daily protein target vs actual
│   │   ├── HabitScoreCard.jsx    # Weekly habit adherence percentage
│   │   ├── PhaseProgressBar.jsx  # Current phase progress indicator
│   │   ├── StreakCounter.jsx     # Consecutive days streak
│   │   └── TodayOverview.jsx     # Quick view of today's data
│   ├── workout/
│   │   ├── StrengthChart.jsx     # Per-exercise strength progression
│   │   └── WorkoutSummary.jsx    # Weekly workout completion
│   ├── common/
│   │   ├── Button.jsx
│   │   ├── Card.jsx              # Glassmorphism card wrapper
│   │   ├── Badge.jsx             # Status pills (phase, trend)
│   │   ├── Spinner.jsx           # Loading spinner
│   │   ├── ErrorBoundary.jsx     # Error boundary wrapper
│   │   └── EmptyState.jsx        # "No data yet" placeholder
│   └── auth/
│       ├── LoginScreen.jsx       # Google Sign-In screen
│       └── OnboardingWizard.jsx  # First-time setup flow
├── pages/
│   ├── Dashboard.jsx
│   ├── Workout.jsx
│   ├── Habits.jsx
│   ├── Settings.jsx
│   └── Login.jsx
├── hooks/
│   ├── useSheetData.js           # Hook to fetch + parse Google Sheets data
│   ├── useAuth.js                # Hook for Firebase Auth state
│   └── useResponsive.js          # Hook for current breakpoint
├── utils/
│   ├── sheetsParser.js           # Parse raw Sheets API response → app state
│   ├── chartHelpers.js           # Format data for Recharts
│   ├── dateUtils.js              # Date formatting and calculations
│   └── constants.js              # App constants, phase definitions
├── styles/
│   ├── index.css                 # Global styles, CSS variables, resets
│   ├── components.css            # Component-specific styles
│   └── animations.css            # Keyframe animations
└── store/
    └── appStore.js               # Zustand store or Context provider
```

---

## Performance Rules
1. **Lazy load** route-level components with `React.lazy()` and `Suspense`
2. **Memoize** chart components with `React.memo()` — they are expensive to re-render
3. **Cache** Sheets API responses in `localStorage` with a 5-minute TTL
4. **Use `will-change`** CSS property sparingly for animated elements
5. **Image optimization** — use WebP for any static images, lazy load below-the-fold content
6. **Bundle analysis** — keep total bundle under 200KB gzipped
7. **Lighthouse target** — Performance: 90+, Accessibility: 95+, Best Practices: 95+, SEO: 90+

---

## PWA Requirements
1. Install `vite-plugin-pwa` and configure manifest
2. App name: "FitToji"
3. Theme color: `#0A0A1A`
4. Cache strategy: Network-first for API calls, Cache-first for static assets
5. Offline fallback page showing cached dashboard data
6. Add-to-home-screen prompt after 3rd visit

---

## Accessibility Rules
1. All interactive elements must have descriptive `aria-label`
2. Charts must have `aria-describedby` with a text summary of the data
3. Color contrast ratio must meet WCAG AA (4.5:1 for text)
4. Support keyboard navigation (Tab, Enter, Escape)
5. Focus indicators must be visible (use accent color outline)
6. Screen reader announcements for data refresh, errors, and loading states

---

## Do NOT
- Use TailwindCSS or any utility-first CSS framework
- Use CSS-in-JS libraries (styled-components, emotion)
- Install unnecessary UI component libraries (MUI, Ant Design, Chakra)
- Use inline styles except for dynamic values (e.g., chart colors)
- Create components larger than 200 lines — split them
- Use `any` type if TypeScript is adopted later
- Hardcode colors — always use CSS variables
- Skip loading and error states on any component
