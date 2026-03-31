// Phase definitions matching the 40-week transformation roadmap
export const PHASES = [
  { id: 1, name: 'Aggressive Cut', weeks: [1, 12], color: 'var(--phase-1)', badgeClass: 'badge--phase1', calories: '1800–1900', rate: '~0.8 kg/week' },
  { id: 2, name: 'Steady Cut', weeks: [13, 24], color: 'var(--phase-2)', badgeClass: 'badge--phase2', calories: '1700–1800', rate: '~0.5 kg/week' },
  { id: 3, name: 'Precision Cut', weeks: [25, 34], color: 'var(--phase-3)', badgeClass: 'badge--phase3', calories: '1600–1750', rate: '~0.4 kg/week' },
  { id: 4, name: 'Peak & Maintain', weeks: [35, 40], color: 'var(--phase-4)', badgeClass: 'badge--phase4', calories: '2200–2300', rate: 'Maintenance' },
];

export const DELOAD_WEEKS = [4, 8, 12, 16, 20, 24, 28, 32, 34];
export const DIET_BREAK_WEEKS = [12, 24, 34];

export const HABITS = [
  { key: 'protein', label: 'Hit Protein', icon: '🥩' },
  { key: 'calories', label: 'Hit Calories', icon: '🔥' },
  { key: 'steps', label: 'Hit Steps', icon: '👟' },
  { key: 'trained', label: 'Trained', icon: '🏋️' },
  { key: 'sleep', label: '7+ hrs Sleep', icon: '😴' },
  { key: 'water', label: '3.5L+ Water', icon: '💧' },
  { key: 'vacuum', label: 'Vacuum', icon: '🫁' },
  { key: 'noAlcohol', label: 'No Alcohol', icon: '🚫' },
  { key: 'creatine', label: 'Creatine', icon: '💊' },
  { key: 'mealPrep', label: 'Meal Prepped', icon: '🍱' },
];

export const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', iconName: 'LayoutDashboard' },
  { path: '/workout', label: 'Workout', iconName: 'Dumbbell' },
  { path: '/habits', label: 'Habits', iconName: 'CheckSquare' },
  { path: '/settings', label: 'Settings', iconName: 'Settings' },
];

export const CHART_COLORS = {
  weight: '#E94560',
  calories: '#4CC9F0',
  protein: '#52B788',
  steps: '#FFD60A',
  sleep: '#7B2FBE',
  target: 'rgba(255, 255, 255, 0.2)',
  grid: 'rgba(255, 255, 255, 0.04)',
  tooltip: '#1A1A3E',
};

export const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes
export const CACHE_VERSION = 1;

export const SHEET_RANGES = {
  weeklyCheckin: 'Weekly Check-in!A4:N44',
  bodyMeasurements: 'Body Measurements!A3:L14',
  dailyLog: 'Daily Log!A3:L200',
  habitTracker: 'Habit Tracker!A4:N200',
  strengthLog: 'Strength Log!A4:K45',
};

export const START_DATE = '2026-03-31';
export const GOAL_WEIGHT = 72;
export const START_WEIGHT = 92;
export const PROGRAM_WEEKS = 40;
