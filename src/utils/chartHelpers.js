import { PHASES, START_WEIGHT, GOAL_WEIGHT } from './constants';

/**
 * Get the current phase based on week number
 */
export function getCurrentPhase(weekNumber) {
  for (const phase of PHASES) {
    if (weekNumber >= phase.weeks[0] && weekNumber <= phase.weeks[1]) {
      return phase;
    }
  }
  return PHASES[PHASES.length - 1];
}

/**
 * Calculate phase progress percentage
 */
export function getPhaseProgress(weekNumber) {
  const phase = getCurrentPhase(weekNumber);
  const phaseStart = phase.weeks[0];
  const phaseEnd = phase.weeks[1];
  const progress = ((weekNumber - phaseStart) / (phaseEnd - phaseStart)) * 100;
  return Math.min(100, Math.max(0, progress));
}

/**
 * Calculate overall program progress percentage
 */
export function getProgramProgress(weekNumber) {
  return Math.min(100, Math.max(0, (weekNumber / 40) * 100));
}

/**
 * Calculate projected goal date based on weight trend
 */
export function getProjectedGoalDate(weeklyData, startDate) {
  const validWeights = weeklyData.filter(w => w.weight !== null);
  if (validWeights.length < 2) return null;

  const latestWeight = validWeights[validWeights.length - 1].weight;
  if (latestWeight <= GOAL_WEIGHT) return 'Achieved!';

  // Calculate average weekly loss rate from last 4 weeks
  const recent = validWeights.slice(-4);
  if (recent.length < 2) return null;

  const weightLoss = recent[0].weight - recent[recent.length - 1].weight;
  const weeks = recent[recent.length - 1].week - recent[0].week;
  const weeklyRate = weightLoss / weeks;

  if (weeklyRate <= 0) return 'Trending up — reassess';

  const weeksRemaining = (latestWeight - GOAL_WEIGHT) / weeklyRate;
  const goalDate = new Date(startDate);
  goalDate.setDate(goalDate.getDate() + (validWeights[validWeights.length - 1].week + weeksRemaining) * 7);

  return goalDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

/**
 * Calculate streak (consecutive days with habit score >= threshold)
 */
export function calculateStreak(habitData, threshold = 7) {
  let streak = 0;
  // Iterate from most recent day backwards
  for (let i = habitData.length - 1; i >= 0; i--) {
    if (habitData[i].dailyScore >= threshold) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

/**
 * Format weight delta with arrow
 */
export function formatDelta(value, unit = 'kg', invert = false) {
  if (value === null || value === undefined || isNaN(value)) return null;
  const isPositive = invert ? value < 0 : value > 0;
  const arrow = value > 0 ? '↑' : value < 0 ? '↓' : '→';
  const absValue = Math.abs(value).toFixed(1);
  return { text: `${arrow} ${absValue}${unit}`, isPositive, isNeutral: value === 0 };
}

/**
 * Format number with appropriate precision
 */
export function formatNumber(value, decimals = 1) {
  if (value === null || value === undefined || isNaN(value)) return '—';
  return Number(value).toFixed(decimals);
}

/**
 * Calculate calorie adherence percentage
 */
export function calcCalorieAdherence(dailyData) {
  const withData = dailyData.filter(d => d.caloriesActual && d.caloriesTarget);
  if (withData.length === 0) return null;
  const adherent = withData.filter(d => d.caloriesActual <= d.caloriesTarget + 100);
  return Math.round((adherent.length / withData.length) * 100);
}

/**
 * Calculate protein adherence percentage
 */
export function calcProteinAdherence(dailyData, targetGrams = 130) {
  const withData = dailyData.filter(d => d.protein !== null);
  if (withData.length === 0) return null;
  const adherent = withData.filter(d => d.protein >= targetGrams);
  return Math.round((adherent.length / withData.length) * 100);
}

/**
 * Get the latest N items from array
 */
export function getLatest(arr, n = 7) {
  return arr.slice(-n);
}
