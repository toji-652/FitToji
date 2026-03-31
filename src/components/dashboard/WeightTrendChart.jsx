import { memo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Area } from 'recharts';
import { CHART_COLORS, GOAL_WEIGHT } from '../../utils/constants';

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
      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Week {label}</div>
      <div style={{ fontSize: '1rem', fontWeight: 600, color: CHART_COLORS.weight }}>
        {payload[0].value} kg
      </div>
    </div>
  );
};

function WeightTrendChart({ data }) {
  const chartData = data
    .filter(d => d.weight !== null)
    .map(d => ({
      week: d.week,
      weight: d.weight,
    }));

  if (chartData.length === 0) {
    return (
      <div className="card chart-container">
        <div className="chart-container__header">
          <h3 className="chart-container__title">Weight Trend</h3>
        </div>
        <div className="empty-state">
          <div className="empty-state__icon">📊</div>
          <div className="empty-state__title">No data yet</div>
          <div className="empty-state__text">Start logging your weekly weigh-ins</div>
        </div>
      </div>
    );
  }

  return (
    <div className="card card--static chart-container">
      <div className="chart-container__header">
        <h3 className="chart-container__title">Weight Trend</h3>
        <span className="badge badge--fire">Goal: {GOAL_WEIGHT} kg</span>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="weightGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={CHART_COLORS.weight} stopOpacity={0.3} />
              <stop offset="100%" stopColor={CHART_COLORS.weight} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
          <XAxis
            dataKey="week"
            tick={{ fontSize: 11, fill: 'var(--text-muted)' }}
            axisLine={{ stroke: CHART_COLORS.grid }}
            tickLine={false}
            label={{ value: 'Week', position: 'insideBottom', offset: -5, fontSize: 11, fill: 'var(--text-muted)' }}
          />
          <YAxis
            domain={['dataMin - 2', 'dataMax + 2']}
            tick={{ fontSize: 11, fill: 'var(--text-muted)' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${v}`}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine
            y={GOAL_WEIGHT}
            stroke="var(--accent-green-bright)"
            strokeDasharray="6 4"
            strokeWidth={1.5}
            label={{
              value: `Goal ${GOAL_WEIGHT}kg`,
              position: 'right',
              fontSize: 10,
              fill: 'var(--accent-green-bright)',
            }}
          />
          <Area
            type="monotone"
            dataKey="weight"
            stroke="none"
            fill="url(#weightGradient)"
          />
          <Line
            type="monotone"
            dataKey="weight"
            stroke={CHART_COLORS.weight}
            strokeWidth={2.5}
            dot={{ r: 4, fill: CHART_COLORS.weight, stroke: 'var(--bg-surface)', strokeWidth: 2 }}
            activeDot={{ r: 6, fill: CHART_COLORS.weight, stroke: 'white', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default memo(WeightTrendChart);
