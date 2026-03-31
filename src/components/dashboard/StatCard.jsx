import { formatDelta } from '../../utils/chartHelpers';

export default function StatCard({ label, value, unit, delta, deltaUnit, icon, invertDelta = false }) {
  const deltaInfo = formatDelta(delta, deltaUnit || '', invertDelta);

  return (
    <div className="card stat-card">
      <div className="stat-card__label">
        {icon && <span>{icon}</span>}
        {label}
      </div>
      <div className="stat-card__value">
        {value !== null && value !== undefined ? value : '—'}
        {unit && <span style={{ fontSize: '0.6em', fontWeight: 400, color: 'var(--text-secondary)', marginLeft: '4px' }}>{unit}</span>}
      </div>
      {deltaInfo && (
        <div className={`stat-card__delta ${
          deltaInfo.isNeutral ? 'stat-card__delta--neutral' :
          deltaInfo.isPositive ? 'stat-card__delta--positive' :
          'stat-card__delta--negative'
        }`}>
          {deltaInfo.text}
        </div>
      )}
    </div>
  );
}
