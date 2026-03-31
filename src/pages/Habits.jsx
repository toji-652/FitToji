import useAppStore from '../store/appStore';
import { HABITS } from '../utils/constants';
import { calculateStreak, getLatest } from '../utils/chartHelpers';

export default function Habits() {
  const { habitData } = useAppStore();

  const last7 = getLatest(habitData, 7);
  const streak = calculateStreak(habitData, 7);
  const weeklyTotal = last7.reduce((s, d) => s + (d.dailyScore || 0), 0);
  const weeklyMax = last7.length * 10;
  const weeklyPct = weeklyMax > 0 ? Math.round((weeklyTotal / weeklyMax) * 100) : 0;

  return (
    <div className="stagger-children" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
      {/* Summary Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 'var(--space-4)' }}>
        <div className="card stat-card">
          <div className="stat-card__label">🔥 Current Streak</div>
          <div className="stat-card__value">{streak}<span style={{ fontSize: '0.5em', color: 'var(--text-secondary)', marginLeft: 4 }}>days</span></div>
        </div>
        <div className="card stat-card">
          <div className="stat-card__label">📊 Weekly Score</div>
          <div className="stat-card__value" style={{ color: weeklyPct >= 85 ? 'var(--accent-green-bright)' : weeklyPct >= 70 ? 'var(--accent-yellow)' : 'var(--accent-red)' }}>
            {weeklyPct}%
          </div>
        </div>
        <div className="card stat-card">
          <div className="stat-card__label">✅ Total Points</div>
          <div className="stat-card__value">{weeklyTotal}<span style={{ fontSize: '0.5em', color: 'var(--text-secondary)', marginLeft: 4 }}>/{weeklyMax}</span></div>
        </div>
      </div>

      {/* Daily Habit Table */}
      <div className="card card--static">
        <div className="chart-container__header">
          <h3 className="chart-container__title">Daily Habit Log</h3>
          <span className={`badge ${weeklyPct >= 85 ? 'badge--success' : 'badge--warning'}`}>
            {weeklyPct >= 85 ? 'On Track' : 'Needs Work'}
          </span>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
            <thead>
              <tr>
                <th style={{ padding: '8px', textAlign: 'left', borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.04em', position: 'sticky', left: 0, background: 'var(--glass-bg-heavy)', zIndex: 1 }}>Day</th>
                {HABITS.map(h => (
                  <th key={h.key} style={{ padding: '8px', textAlign: 'center', borderBottom: '1px solid var(--border-subtle)', fontSize: '0.7rem', minWidth: '60px' }}>
                    <div>{h.icon}</div>
                    <div style={{ color: 'var(--text-muted)', marginTop: '2px' }}>{h.label}</div>
                  </th>
                ))}
                <th style={{ padding: '8px', textAlign: 'center', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent-yellow)', fontSize: '0.7rem', fontWeight: 700 }}>Score</th>
              </tr>
            </thead>
            <tbody>
              {last7.map((day, i) => (
                <tr key={day.date} style={{ background: i % 2 === 0 ? 'transparent' : 'var(--bg-elevated)' }}>
                  <td style={{ padding: '8px', fontWeight: 600, whiteSpace: 'nowrap', position: 'sticky', left: 0, background: i % 2 === 0 ? 'var(--bg-surface)' : 'var(--bg-elevated)', zIndex: 1 }}>
                    <span style={{ color: 'var(--text-primary)' }}>{day.day}</span>
                    <br />
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>{day.date}</span>
                  </td>
                  {HABITS.map(h => {
                    const val = day[h.key];
                    const isDone = val === true;
                    const isRest = val === 'REST';
                    return (
                      <td key={h.key} style={{ padding: '8px', textAlign: 'center' }}>
                        {isRest ? (
                          <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>REST</span>
                        ) : isDone ? (
                          <span style={{ color: 'var(--accent-green-bright)', fontSize: '1.1rem' }}>✓</span>
                        ) : (
                          <span style={{ color: 'var(--accent-red)', fontSize: '1.1rem', opacity: 0.6 }}>✗</span>
                        )}
                      </td>
                    );
                  })}
                  <td style={{
                    padding: '8px',
                    textAlign: 'center',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    color: day.dailyScore >= 8 ? 'var(--accent-green-bright)' : day.dailyScore >= 6 ? 'var(--accent-yellow)' : 'var(--accent-red)',
                  }}>
                    {day.dailyScore}/10
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Habit Performance Breakdown */}
      <div className="card card--static">
        <h3 className="chart-container__title" style={{ marginBottom: 'var(--space-4)' }}>Habit Hit Rate (Last 7 Days)</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          {HABITS.map(h => {
            const total = last7.filter(d => d[h.key] !== 'REST').length;
            const hits = last7.filter(d => d[h.key] === true).length;
            const pct = total > 0 ? Math.round((hits / total) * 100) : 0;
            return (
              <div key={h.key}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <span style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {h.icon} {h.label}
                  </span>
                  <span style={{ fontSize: '0.8rem', fontWeight: 600, color: pct >= 85 ? 'var(--accent-green-bright)' : pct >= 60 ? 'var(--accent-yellow)' : 'var(--accent-red)' }}>
                    {hits}/{total} ({pct}%)
                  </span>
                </div>
                <div className="progress-bar" style={{ height: '6px' }}>
                  <div
                    className="progress-bar__fill"
                    style={{
                      width: `${pct}%`,
                      background: pct >= 85 ? 'var(--accent-green-bright)' : pct >= 60 ? 'var(--accent-yellow)' : 'var(--accent-red)',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
