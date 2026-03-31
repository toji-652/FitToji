import { memo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell } from 'recharts';
import { CHART_COLORS } from '../../utils/constants';

const CustomTooltip = ({ active, payload, label, title, unit }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: CHART_COLORS.tooltip,
      border: `1px solid var(--glass-border)`,
      borderRadius: '10px',
      padding: '10px 14px',
      boxShadow: 'var(--shadow-md)',
    }}>
      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ fontSize: '0.9rem', fontWeight: 600, color: p.color || p.fill }}>
          {p.name}: {p.value} {unit}
        </div>
      ))}
    </div>
  );
};

function CalorieBarChart({ data }) {
  const chartData = data.map(d => ({
    day: d.day,
    target: d.caloriesTarget,
    actual: d.caloriesActual,
    isOver: d.caloriesActual > d.caloriesTarget + 100,
  }));

  return (
    <div className="card card--static chart-container">
      <div className="chart-container__header">
        <h3 className="chart-container__title">Calorie Adherence</h3>
        <span className="text-label">Last 7 days</span>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={chartData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }} barGap={2}>
          <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
          <XAxis
            dataKey="day"
            tick={{ fontSize: 11, fill: 'var(--text-muted)' }}
            axisLine={{ stroke: CHART_COLORS.grid }}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: 'var(--text-muted)' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip unit="kcal" />} />
          <Bar dataKey="target" fill={CHART_COLORS.target} radius={[4, 4, 0, 0]} name="Target" barSize={14} />
          <Bar dataKey="actual" radius={[4, 4, 0, 0]} name="Actual" barSize={14}>
            {chartData.map((entry, index) => (
              <Cell key={index} fill={entry.isOver ? CHART_COLORS.weight : CHART_COLORS.calories} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default memo(CalorieBarChart);
