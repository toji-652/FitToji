import { create } from 'zustand';
import { mockWeeklyData, mockDailyData, mockHabitData, mockStrengthData } from '../utils/mockData';

const useAppStore = create((set, get) => ({
  // Auth state
  user: null,
  isAuthenticated: false,
  isLoading: true,
  onboardingComplete: true, // Set to true for demo mode

  // Data state
  weeklyData: mockWeeklyData,
  dailyData: mockDailyData,
  habitData: mockHabitData,
  strengthData: mockStrengthData,
  lastSyncAt: new Date().toISOString(),
  isSyncing: false,

  // User preferences
  preferences: {
    theme: 'dark',
    spreadsheetUrl: '',
    spreadsheetId: '',
    refreshInterval: 5,
    startDate: '2026-03-31',
    goalWeight: 72,
    startWeight: 92,
  },

  // Actions
  setUser: (user) => set({
    user,
    isAuthenticated: !!user,
    isLoading: false,
  }),

  setLoading: (isLoading) => set({ isLoading }),

  setOnboardingComplete: (complete) => set({ onboardingComplete: complete }),

  setWeeklyData: (data) => set({ weeklyData: data }),
  setDailyData: (data) => set({ dailyData: data }),
  setHabitData: (data) => set({ habitData: data }),
  setStrengthData: (data) => set({ strengthData: data }),

  setSyncing: (isSyncing) => set({ isSyncing }),
  setLastSyncAt: (timestamp) => set({ lastSyncAt: timestamp }),

  updatePreferences: (updates) => set((state) => ({
    preferences: { ...state.preferences, ...updates },
  })),

  setSpreadsheetUrl: (url) => {
    const match = url.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
    const id = match ? match[1] : '';
    set((state) => ({
      preferences: { ...state.preferences, spreadsheetUrl: url, spreadsheetId: id },
    }));
  },

  refreshData: async () => {
    const { isSyncing } = get();
    if (isSyncing) return;

    set({ isSyncing: true });
    // TODO: Replace with real Sheets API calls in Phase 5
    await new Promise((resolve) => setTimeout(resolve, 1000));
    set({
      isSyncing: false,
      lastSyncAt: new Date().toISOString(),
    });
  },

  signOut: () => set({
    user: null,
    isAuthenticated: false,
    onboardingComplete: false,
    weeklyData: [],
    dailyData: [],
    habitData: [],
    strengthData: [],
  }),

  // Demo mode login
  demoLogin: () => set({
    user: {
      uid: 'demo-user',
      displayName: 'Griffin',
      email: 'griffin@demo.com',
      photoURL: null,
    },
    isAuthenticated: true,
    isLoading: false,
    onboardingComplete: true,
    weeklyData: mockWeeklyData,
    dailyData: mockDailyData,
    habitData: mockHabitData,
    strengthData: mockStrengthData,
  }),
}));

export default useAppStore;
