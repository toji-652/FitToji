import { HABITS } from '../../utils/constants';

export default function HabitScoreCard({ habitData }) {
  if (!habitData || habitData.length === 0) {
    return (
      <div className="card">
        <h3 className="chart-container__title" style={{ marginBottom: 'var(--space-4)' }}>Today's Habits</h3>
        <div className="empty-state">
          <div className="empty-state__text">No habit data yet</div>
        </div>
      </div>
    );
  }

  const today = habitData[habitData.length - 1];
  const weekData = habitData.slice(-7);
  const weeklyScore = weekData.reduce((sum, d) => sum + (d.dailyScore || 0), 0);
  const maxScore = weekData.length * 10;
  const weeklyPct = maxScore > 0 ? Math.round((weeklyScore / maxScore) * 100) : 0;

  return (
    <div className="card card--static">
      <div className="chart-container__header">
        <h3 className="chart-container__title">Today's Habits</h3>
        <span className={`badge ${weeklyPct >= 85 ? 'badge--success' : weeklyPct >= 70 ? 'badge--warning' : 'badge--phase1'}`}>
          {weeklyPct}% weekly
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
        <span style={{ fontSize: '1.8rem', fontWeight: 700, fontFamily: 'var(--font-heading)', color: today.dailyScore >= 8 ? 'var(--accent-green-bright)' : today.dailyScore >= 6 ? 'var(--accent-yellow)' : 'var(--accent-red)' }}>
          {today.dailyScore}/10
        </span>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{today.date} ({today.day})</span>
      </div>

      <div className="habits-grid">
        {HABITS.map((habit) => {
          const val = today[habit.key];
          const isDone = val === true;
          const isMissed = val === false;
          const isRest = val === 'REST';
          return (
            <div
              key={habit.key}
              className={`habit-cell ${isDone ? 'habit-cell--done' : isMissed ? 'habit-cell--missed' : ''}`}
            >
              <span style={{ fontSize: '1.1rem' }}>{habit.icon}</span>
              <span>{isDone ? '✓' : isRest ? 'REST' : '✗'}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
