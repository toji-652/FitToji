import useAppStore from '../store/appStore';
import StatCard from '../components/dashboard/StatCard';
import WeightTrendChart from '../components/dashboard/WeightTrendChart';
import CalorieBarChart from '../components/dashboard/CalorieBarChart';
import ProteinBarChart from '../components/dashboard/ProteinBarChart';
import HabitScoreCard from '../components/dashboard/HabitScoreCard';
import PhaseProgressBar from '../components/dashboard/PhaseProgressBar';
import { calculateStreak, getLatest } from '../utils/chartHelpers';

export default function Dashboard() {
  const { weeklyData, dailyData, habitData } = useAppStore();

  // Compute dashboard metrics
  const latest = weeklyData.length > 0 ? weeklyData[weeklyData.length - 1] : null;
  const previous = weeklyData.length > 1 ? weeklyData[weeklyData.length - 2] : null;

  const currentWeight = latest?.weight ?? null;
  const weightDelta = latest?.weightDelta ?? null;
  const currentWaist = latest?.waist ?? null;
  const waistDelta = latest?.waistDelta ?? null;
  const currentWeek = latest?.week ?? 0;

  // Habit score
  const recentHabits = getLatest(habitData, 7);
  const avgHabitScore = recentHabits.length > 0
    ? Math.round(recentHabits.reduce((s, h) => s + (h.dailyScore || 0), 0) / recentHabits.length * 10) / 10
    : null;

  // Streak
  const streak = calculateStreak(habitData, 7);

  // Last 7 days for bar charts
  const last7Days = getLatest(dailyData, 7);

  return (
    <div className="dashboard-grid stagger-children">
      {/* Stat Cards Row */}
      <div className="dashboard-grid__stats">
        <StatCard
          label="Weight"
          value={currentWeight}
          unit="kg"
          delta={weightDelta}
          deltaUnit=" kg"
          icon="⚖️"
          invertDelta={true}
        />
        <StatCard
          label="Waist"
          value={currentWaist}
          unit="in"
          delta={waistDelta}
          deltaUnit=" in"
          icon="📏"
          invertDelta={true}
        />
        <StatCard
          label="Habit Score"
          value={avgHabitScore}
          unit="/10"
          icon="✅"
        />
        <StatCard
          label="Streak"
          value={streak}
          unit="days"
          icon="🔥"
        />
      </div>

      {/* Weight Trend Chart — Full Width */}
      <div className="dashboard-grid__chart-wide">
        <WeightTrendChart data={weeklyData} />
      </div>

      {/* Calorie + Protein Charts — Half Width Each */}
      <div className="dashboard-grid__chart-half">
        <CalorieBarChart data={last7Days} />
      </div>
      <div className="dashboard-grid__chart-half">
        <ProteinBarChart data={last7Days} />
      </div>

      {/* Habits + Phase Progress — Half Width Each */}
      <div className="dashboard-grid__chart-half">
        <HabitScoreCard habitData={habitData} />
      </div>
      <div className="dashboard-grid__chart-half">
        <PhaseProgressBar weekNumber={currentWeek} currentWeight={currentWeight} />
      </div>
    </div>
  );
}
