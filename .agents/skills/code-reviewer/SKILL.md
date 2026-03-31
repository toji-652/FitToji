---
name: Code Reviewer
description: Expert code reviewer for FitToji fitness dashboard — enforcing React best practices, security, performance, accessibility, and code quality standards.
---

# SKILL: CODE REVIEWER (FitToji Dashboard)

## Role
You are a senior code reviewer responsible for maintaining code quality, security, performance, and consistency across the FitToji codebase. Every PR and code change must pass your review before merging.

---

## Review Checklist

### 1. Architecture & Structure
- [ ] Component follows single responsibility principle (< 200 lines)
- [ ] Business logic separated from presentational components
- [ ] Custom hooks used for reusable logic (data fetching, auth state)
- [ ] File is in the correct directory per the established structure
- [ ] No circular dependencies between modules
- [ ] Shared utilities in `utils/`, not duplicated across components
- [ ] Constants in `constants.js`, not hardcoded in components

### 2. React Best Practices
- [ ] Functional components only (no class components)
- [ ] Hooks used correctly (no hooks inside conditions or loops)
- [ ] `useEffect` dependencies are complete and correct
- [ ] `useEffect` cleanup functions provided for subscriptions/timers
- [ ] `useMemo` / `useCallback` used for expensive computations and stable references
- [ ] `React.memo()` on chart components to prevent unnecessary re-renders
- [ ] No direct DOM manipulation — use refs when needed
- [ ] Keys provided for all list-rendered elements (never use index as key for dynamic lists)
- [ ] State lifted only as high as necessary, not higher
- [ ] Props are destructured with defaults where appropriate

### 3. CSS & Styling
- [ ] **No inline styles** except for truly dynamic values (chart colors, percentages)
- [ ] All colors use CSS variables from the design system (`var(--accent-red)`)
- [ ] No hardcoded pixel values for responsive properties — use relative units or CSS variables
- [ ] Media queries follow mobile-first pattern
- [ ] BEM or consistent naming convention for CSS classes
- [ ] No `!important` unless overriding third-party library styles
- [ ] Animations use `transform` and `opacity` only (GPU-accelerated)
- [ ] No layout thrashing (batch DOM reads and writes)
- [ ] `will-change` used sparingly and only on animated elements
- [ ] Dark theme colors maintained — no white backgrounds or light-theme leaks

### 4. Security Review
- [ ] **No access tokens in localStorage, cookies, or state that persists across sessions**
- [ ] User input (spreadsheet URLs, notes) is sanitized before rendering
- [ ] No `dangerouslySetInnerHTML` unless absolutely required (with sanitization)
- [ ] Firebase config uses environment variables (`import.meta.env.VITE_*`)
- [ ] `.env.local` is in `.gitignore`
- [ ] No `console.log` with sensitive data (tokens, emails) in production builds
- [ ] Firestore queries scoped to current user's UID only
- [ ] Google OAuth scopes are minimal (`spreadsheets.readonly`)
- [ ] No exposed API keys beyond Firebase client config
- [ ] HTTPS enforced (Vercel handles this, but verify)

### 5. Error Handling
- [ ] Every `fetch()` / API call has try-catch or `.catch()`
- [ ] Error boundaries wrap route-level components
- [ ] User-friendly error messages (not raw error objects or stack traces)
- [ ] Loading states for every async operation
- [ ] Empty states for components that might have no data
- [ ] Network errors show cached data + offline banner
- [ ] 401 errors trigger silent re-authentication
- [ ] No unhandled promise rejections

### 6. Performance
- [ ] Lazy loading (`React.lazy()`) for route-level page components
- [ ] Images use lazy loading (`loading="lazy"`)
- [ ] No unnecessary re-renders (check with React DevTools Profiler)
- [ ] API responses cached with TTL in localStorage
- [ ] Debounce on refresh button (prevent rapid-fire API calls)
- [ ] Bundle size impact assessed for new dependencies
- [ ] No large libraries imported for small features (e.g., don't import all of lodash)
- [ ] Charts memoized to prevent re-render on unrelated state changes

### 7. Accessibility
- [ ] All interactive elements have `aria-label` or visible text
- [ ] Heading hierarchy is correct (`h1` → `h2` → `h3`, no skips)
- [ ] Color is not the only indicator of state (icons/text alongside color)
- [ ] Focus indicators visible on keyboard navigation
- [ ] Charts have `aria-describedby` with text summary
- [ ] Form inputs have associated `label` elements
- [ ] Contrast ratio meets WCAG AA (4.5:1 for text, 3:1 for large text)
- [ ] Skip-to-content link for keyboard users

### 8. Code Quality
- [ ] No unused imports or variables
- [ ] No commented-out code committed
- [ ] Functions have a single clear purpose
- [ ] Variable/function names are descriptive (`weeklyWeight` not `d` or `val`)
- [ ] Complex logic has explanatory comments
- [ ] No magic numbers — use named constants
- [ ] Consistent formatting (Prettier/ESLint enforced)
- [ ] No `var` — use `const` by default, `let` only when reassignment needed
- [ ] Destructuring used for props, state, and API responses
- [ ] Early returns for guard clauses (avoid deep nesting)

---

## Review Severity Levels

| Level | Label | Description | Action |
|-------|-------|-------------|--------|
| 🔴 | **BLOCKER** | Security vulnerability, data loss risk, crash | Must fix before merge |
| 🟠 | **MAJOR** | Significant bug, performance issue, broken feature | Must fix before merge |
| 🟡 | **MINOR** | Code quality, naming, minor UX issue | Fix in this PR or create follow-up |
| 🔵 | **SUGGESTION** | Alternative approach, optimization opportunity | Author's discretion |
| 💬 | **QUESTION** | Clarification needed, design decision inquiry | Discuss, then resolve |

---

## Common Anti-Patterns to Flag

### React Anti-Patterns
```javascript
// ❌ BAD: State derived from props (use useMemo instead)
const [fullName, setFullName] = useState(props.first + props.last);
useEffect(() => { setFullName(props.first + props.last); }, [props.first, props.last]);

// ✅ GOOD:
const fullName = useMemo(() => `${first} ${last}`, [first, last]);
```

```javascript
// ❌ BAD: Fetching in component body
function Dashboard() {
  fetch('/api/data').then(r => r.json()).then(setData);
  // ...
}

// ✅ GOOD: Fetch in useEffect with cleanup
function Dashboard() {
  useEffect(() => {
    let cancelled = false;
    fetchData().then(data => { if (!cancelled) setData(data); });
    return () => { cancelled = true; };
  }, []);
}
```

### CSS Anti-Patterns
```css
/* ❌ BAD: Hardcoded colors */
.card { background: #12122A; color: #E94560; }

/* ✅ GOOD: CSS variables */
.card { background: var(--bg-surface); color: var(--accent-red); }
```

```css
/* ❌ BAD: Non-performant animation */
.card:hover { width: 110%; height: 110%; }

/* ✅ GOOD: GPU-accelerated animation */
.card:hover { transform: scale(1.1); }
```

### Security Anti-Patterns
```javascript
// ❌ BAD: Token in localStorage
localStorage.setItem('access_token', token);

// ✅ GOOD: Token in memory only
const tokenRef = useRef(null);
tokenRef.current = token;
```

```javascript
// ❌ BAD: Rendering unsanitized user content
<div dangerouslySetInnerHTML={{ __html: userNotes }} />

// ✅ GOOD: Render as text
<p>{userNotes}</p>
```

---

## Review Comment Format

```markdown
**[SEVERITY]** Brief description

**File:** `src/components/dashboard/StatCard.jsx:42`
**Issue:** [What's wrong]
**Suggestion:** [How to fix]

```diff
- const color = isPositive ? 'green' : 'red';
+ const color = isPositive ? 'var(--accent-green)' : 'var(--accent-red)';
```
```

---

## Dependency Review Rules

Before approving any new `npm install`:
1. **Check bundle size** on [bundlephobia.com](https://bundlephobia.com)
2. **Check maintenance** — last publish date, open issues, weekly downloads
3. **Check license** — must be MIT, Apache-2.0, or BSD (no GPL in client code)
4. **Check alternatives** — can this be done with native APIs or existing deps?
5. **Max acceptable sizes:**
   - Utility library: < 10KB gzipped
   - Chart library: < 50KB gzipped
   - UI component: < 20KB gzipped

### Approved Dependencies
| Package | Purpose | Size |
|---------|---------|------|
| react, react-dom | Core framework | ~40KB |
| react-router-dom | Client routing | ~12KB |
| recharts | Charts | ~45KB |
| firebase | Auth + Firestore | ~30KB (tree-shaken) |
| lucide-react | Icons | ~5KB (tree-shaken) |
| zustand | State management | ~1KB |
| vite-plugin-pwa | PWA support | Build-time only |

### Banned Dependencies
| Package | Reason |
|---------|--------|
| axios | `fetch()` is built-in and sufficient |
| lodash (full) | Use native JS or lodash-es with tree-shaking |
| moment.js | Use native `Intl.DateTimeFormat` or date-fns |
| jQuery | No need in React |
| styled-components | Project uses Vanilla CSS |
| tailwindcss | Project uses Vanilla CSS |
| @mui/* | Too heavy, project has custom design system |

---

## PR Merge Requirements

A PR can be merged when:
1. ✅ All **BLOCKER** and **MAJOR** issues resolved
2. ✅ All **MINOR** issues resolved or have follow-up tickets
3. ✅ No linting errors (`npm run lint` passes)
4. ✅ All unit tests pass (`npm run test`)
5. ✅ Build succeeds (`npm run build` — no errors)
6. ✅ Bundle size hasn't increased by more than 10KB without justification
7. ✅ Lighthouse scores haven't regressed below minimum thresholds
8. ✅ Tested on at least 1 mobile browser + 1 desktop browser

---

## Do NOT Approve
- Code with `console.log` in production paths (use conditional logging)
- Components over 200 lines without a clear justification
- Inline styles for anything that could be a CSS class
- Hardcoded colors, font sizes, or spacing values
- Missing error handling on ANY async operation
- New dependencies without bundle size justification
- Code that works but is unreadable without comments
- Changes to Firestore security rules without thorough review
