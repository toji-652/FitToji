import { memo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell } from 'recharts';
import { CHART_COLORS } from '../../utils/constants';

const CustomTooltip = ({ active, payload, label }) => {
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
      <div style={{ fontSize: '0.9rem', fontWeight: 600, color: CHART_COLORS.protein }}>
        {payload[0].value}g protein
      </div>
    </div>
  );
};

function ProteinBarChart({ data }) {
  const TARGET = 140;
  const chartData = data.map(d => ({
    day: d.day,
    protein: d.protein,
    isBelow: d.protein < TARGET - 10,
  }));

  return (
    <div className="card card--static chart-container">
      <div className="chart-container__header">
        <h3 className="chart-container__title">Protein Intake</h3>
        <span className="text-label">Target: {TARGET}g</span>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={chartData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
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
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine
            y={TARGET}
            stroke="var(--accent-green-bright)"
            strokeDasharray="6 4"
            strokeWidth={1.5}
          />
          <Bar dataKey="protein" radius={[4, 4, 0, 0]} name="Protein" barSize={20}>
            {chartData.map((entry, index) => (
              <Cell key={index} fill={entry.isBelow ? CHART_COLORS.weight : CHART_COLORS.protein} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default memo(ProteinBarChart);
