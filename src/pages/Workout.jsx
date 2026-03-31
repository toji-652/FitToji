import { memo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import useAppStore from '../store/appStore';
import { parseSetWeight } from '../utils/mockData';
import { CHART_COLORS } from '../utils/constants';

const EXERCISES = [
  { key: 'benchPress', label: 'Bench Press', color: '#E94560' },
  { key: 'squat', label: 'Squat', color: '#4CC9F0' },
  { key: 'overhead', label: 'Overhead Press', color: '#FFD60A' },
  { key: 'row', label: 'Barbell Row', color: '#52B788' },
  { key: 'pullup', label: 'Pull-Up', color: '#7B2FBE' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: CHART_COLORS.tooltip,
      border: '1px solid var(--glass-border)',
      borderRadius: '10px',
      padding: '10px 14px',
      boxShadow: 'var(--shadow-md)',
    }}>
      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '6px' }}>Week {label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: p.stroke, display: 'inline-block' }} />
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{p.name}:</span>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: p.stroke }}>{p.value} kg</span>
        </div>
      ))}
    </div>
  );
};

function StrengthChart({ data, exercises }) {
  const chartData = data.map(d => {
    const point = { week: d.week };
    exercises.forEach(ex => {
      point[ex.key] = parseSetWeight(d[ex.key]);
    });
    return point;
  });

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
        <XAxis
          dataKey="week"
          tick={{ fontSize: 11, fill: 'var(--text-muted)' }}
          axisLine={{ stroke: CHART_COLORS.grid }}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 11, fill: 'var(--text-muted)' }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip content={<CustomTooltip />} />
        {exercises.map((ex) => (
          <Line
            key={ex.key}
            type="monotone"
            dataKey={ex.key}
            name={ex.label}
            stroke={ex.color}
            strokeWidth={2}
            dot={{ r: 3, fill: ex.color, stroke: 'var(--bg-surface)', strokeWidth: 2 }}
            activeDot={{ r: 5 }}
            connectNulls
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}

const MemoizedStrengthChart = memo(StrengthChart);

export default function Workout() {
  const { strengthData, weeklyData } = useAppStore();

  const latestWeek = weeklyData.length > 0 ? weeklyData[weeklyData.length - 1] : null;

  return (
    <div className="stagger-children" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-4)' }}>
        <div className="card stat-card">
          <div className="stat-card__label">📅 Workout Days</div>
          <div className="stat-card__value">5<span style={{ fontSize: '0.5em', color: 'var(--text-secondary)', marginLeft: 4 }}>/week</span></div>
        </div>
        <div className="card stat-card">
          <div className="stat-card__label">🏋️ Split</div>
          <div className="stat-card__value" style={{ fontSize: '1.1rem' }}>Upper/Lower + PPL</div>
        </div>
        <div className="card stat-card">
          <div className="stat-card__label">⚡ Current Week</div>
          <div className="stat-card__value">{latestWeek?.week || '—'}</div>
        </div>
      </div>

      {/* Strength Progression Chart */}
      <div className="card card--static">
        <div className="chart-container__header">
          <h3 className="chart-container__title">Strength Progression — Key Lifts</h3>
          <span className="text-label">Weight (kg) over weeks</span>
        </div>
        {strengthData.length > 0 ? (
          <MemoizedStrengthChart data={strengthData} exercises={EXERCISES} />
        ) : (
          <div className="empty-state">
            <div className="empty-state__icon">🏋️</div>
            <div className="empty-state__title">No workout data yet</div>
            <div className="empty-state__text">Start logging your lifts in the Workout Log sheet</div>
          </div>
        )}
      </div>

      {/* Exercise Legend */}
      <div className="card card--static" style={{ padding: 'var(--space-4)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-4)', justifyContent: 'center' }}>
          {EXERCISES.map(ex => (
            <div key={ex.key} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: ex.color, display: 'inline-block' }} />
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{ex.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Workout Log Table */}
      <div className="card card--static">
        <h3 className="chart-container__title" style={{ marginBottom: 'var(--space-4)' }}>Recent Workout Log</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr>
                <th style={{ padding: '8px 12px', textAlign: 'left', borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Week</th>
                {EXERCISES.map(ex => (
                  <th key={ex.key} style={{ padding: '8px 12px', textAlign: 'center', borderBottom: '1px solid var(--border-subtle)', color: ex.color, fontWeight: 600, fontSize: '0.75rem' }}>{ex.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {strengthData.slice(-6).map((row, i) => (
                <tr key={row.week} style={{ background: i % 2 === 0 ? 'transparent' : 'var(--bg-elevated)' }}>
                  <td style={{ padding: '8px 12px', fontWeight: 600 }}>W{row.week}</td>
                  {EXERCISES.map(ex => (
                    <td key={ex.key} style={{ padding: '8px 12px', textAlign: 'center', color: 'var(--text-secondary)', fontVariantNumeric: 'tabular-nums' }}>
                      {row[ex.key] || '—'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
