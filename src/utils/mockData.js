/**
 * Mock data for development — mirrors the Google Sheets tracker structure
 * This will be replaced with real Sheets API data in Phase 5
 */

export const mockWeeklyData = [
  { week: 1, date: '31-Mar-2026', phase: 'Phase 1: Aggr. Cut', weight: 92.0, weightDelta: null, waist: 36.0, waistDelta: null, caloriesTarget: '1800-1900', caloriesActual: 1870, proteinAvg: 138, stepsAvg: 7800, sleepAvg: 6.8, energy: 6, notes: 'Starting week' },
  { week: 2, date: '07-Apr-2026', phase: 'Phase 1: Aggr. Cut', weight: 91.2, weightDelta: -0.8, waist: 35.8, waistDelta: -0.2, caloriesTarget: '1800-1900', caloriesActual: 1840, proteinAvg: 142, stepsAvg: 8200, sleepAvg: 7.0, energy: 6, notes: '' },
  { week: 3, date: '14-Apr-2026', phase: 'Phase 1: Aggr. Cut', weight: 90.5, weightDelta: -0.7, waist: 35.5, waistDelta: -0.3, caloriesTarget: '1800-1900', caloriesActual: 1860, proteinAvg: 140, stepsAvg: 8500, sleepAvg: 7.2, energy: 7, notes: '' },
  { week: 4, date: '21-Apr-2026', phase: 'Phase 1: Aggr. Cut', weight: 89.8, weightDelta: -0.7, waist: 35.2, waistDelta: -0.3, caloriesTarget: '1800-1900', caloriesActual: 1900, proteinAvg: 135, stepsAvg: 7500, sleepAvg: 7.5, energy: 7, notes: '🔄 DELOAD WEEK' },
  { week: 5, date: '28-Apr-2026', phase: 'Phase 1: Aggr. Cut', weight: 89.1, weightDelta: -0.7, waist: 35.0, waistDelta: -0.2, caloriesTarget: '1800-1900', caloriesActual: 1830, proteinAvg: 144, stepsAvg: 9100, sleepAvg: 7.3, energy: 8, notes: '' },
  { week: 6, date: '05-May-2026', phase: 'Phase 1: Aggr. Cut', weight: 88.2, weightDelta: -0.9, waist: 34.6, waistDelta: -0.4, caloriesTarget: '1800-1900', caloriesActual: 1810, proteinAvg: 146, stepsAvg: 9400, sleepAvg: 7.1, energy: 7, notes: 'Feeling strong' },
  { week: 7, date: '12-May-2026', phase: 'Phase 1: Aggr. Cut', weight: 87.5, weightDelta: -0.7, waist: 34.2, waistDelta: -0.4, caloriesTarget: '1800-1900', caloriesActual: 1850, proteinAvg: 143, stepsAvg: 9800, sleepAvg: 7.4, energy: 8, notes: '' },
  { week: 8, date: '19-May-2026', phase: 'Phase 1: Aggr. Cut', weight: 87.0, weightDelta: -0.5, waist: 34.0, waistDelta: -0.2, caloriesTarget: '1800-1900', caloriesActual: 1920, proteinAvg: 140, stepsAvg: 8200, sleepAvg: 7.8, energy: 7, notes: '🔄 DELOAD WEEK' },
];

export const mockDailyData = [
  { date: '12-May-2026', day: 'Mon', workoutType: 'Upper Str', caloriesTarget: 1600, caloriesActual: 1580, protein: 142, steps: 9200, sleep: 7.5, water: 3.5, energy: 8, vacuumDone: true, notes: '' },
  { date: '13-May-2026', day: 'Tue', workoutType: 'Lower Str', caloriesTarget: 1900, caloriesActual: 1870, protein: 145, steps: 8800, sleep: 7.2, water: 3.8, energy: 7, vacuumDone: false, notes: '' },
  { date: '14-May-2026', day: 'Wed', workoutType: 'Recovery', caloriesTarget: 1700, caloriesActual: 1650, protein: 135, steps: 10200, sleep: 7.8, water: 4.0, energy: 8, vacuumDone: true, notes: 'Zone 2 run' },
  { date: '15-May-2026', day: 'Thu', workoutType: 'Push Hyp', caloriesTarget: 2000, caloriesActual: 1950, protein: 148, steps: 8500, sleep: 6.8, water: 3.2, energy: 7, vacuumDone: false, notes: '' },
  { date: '16-May-2026', day: 'Fri', workoutType: 'Pull Hyp', caloriesTarget: 1900, caloriesActual: 1920, protein: 150, steps: 9800, sleep: 7.0, water: 3.6, energy: 8, vacuumDone: false, notes: '' },
  { date: '17-May-2026', day: 'Sat', workoutType: 'Legs Hyp', caloriesTarget: 2000, caloriesActual: 2100, protein: 140, steps: 7200, sleep: 8.2, water: 3.4, energy: 9, vacuumDone: false, notes: 'Great session' },
  { date: '18-May-2026', day: 'Sun', workoutType: 'REST', caloriesTarget: 1800, caloriesActual: 1780, protein: 132, steps: 6500, sleep: 8.5, water: 3.0, energy: 8, vacuumDone: false, notes: '' },
];

export const mockHabitData = [
  { date: '12-May', day: 'Mon', protein: true, calories: true, steps: true, trained: true, sleep: true, water: true, vacuum: true, noAlcohol: true, creatine: true, mealPrep: true, dailyScore: 10, notes: 'Perfect day' },
  { date: '13-May', day: 'Tue', protein: true, calories: true, steps: false, trained: true, sleep: true, water: true, vacuum: false, noAlcohol: true, creatine: true, mealPrep: true, dailyScore: 8, notes: '' },
  { date: '14-May', day: 'Wed', protein: true, calories: true, steps: true, trained: true, sleep: true, water: true, vacuum: true, noAlcohol: true, creatine: true, mealPrep: false, dailyScore: 9, notes: '' },
  { date: '15-May', day: 'Thu', protein: true, calories: true, steps: false, trained: true, sleep: false, water: false, vacuum: false, noAlcohol: true, creatine: true, mealPrep: true, dailyScore: 6, notes: 'Tired' },
  { date: '16-May', day: 'Fri', protein: true, calories: false, steps: true, trained: true, sleep: true, water: true, vacuum: false, noAlcohol: true, creatine: true, mealPrep: true, dailyScore: 8, notes: '' },
  { date: '17-May', day: 'Sat', protein: true, calories: false, steps: false, trained: true, sleep: true, water: true, vacuum: false, noAlcohol: false, creatine: true, mealPrep: false, dailyScore: 5, notes: 'Cheat day' },
  { date: '18-May', day: 'Sun', protein: true, calories: true, steps: false, trained: 'REST', sleep: true, water: false, vacuum: false, noAlcohol: true, creatine: true, mealPrep: true, dailyScore: 7, notes: '' },
];

export const mockStrengthData = [
  { week: 1, benchPress: '50×8', squat: '60×8', overhead: '30×8', row: '50×8', pullup: 'BW×5' },
  { week: 2, benchPress: '52.5×8', squat: '65×8', overhead: '32.5×8', row: '52.5×8', pullup: 'BW×6' },
  { week: 3, benchPress: '55×7', squat: '67.5×8', overhead: '32.5×8', row: '55×7', pullup: 'BW×6' },
  { week: 4, benchPress: '35×8', squat: '40×8', overhead: '20×8', row: '35×8', pullup: 'BW×5' },
  { week: 5, benchPress: '57.5×7', squat: '70×7', overhead: '35×7', row: '55×8', pullup: 'BW×7' },
  { week: 6, benchPress: '57.5×8', squat: '72.5×7', overhead: '35×8', row: '57.5×7', pullup: '+5×6' },
  { week: 7, benchPress: '60×6', squat: '75×6', overhead: '37.5×7', row: '57.5×8', pullup: '+5×7' },
  { week: 8, benchPress: '40×8', squat: '45×8', overhead: '22.5×8', row: '35×8', pullup: 'BW×8' },
];

// Helper to extract weight from set string like "60×8" → 60
export function parseSetWeight(setStr) {
  if (!setStr) return null;
  const cleaned = setStr.replace(/BW/i, '0').replace(/\+/g, '').replace(/kg/gi, '');
  const match = cleaned.match(/^(\d+(?:\.\d+)?)/);
  return match ? parseFloat(match[1]) : null;
}
