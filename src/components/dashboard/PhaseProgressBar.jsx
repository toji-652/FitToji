import { getCurrentPhase, getPhaseProgress, getProgramProgress } from '../../utils/chartHelpers';
import { PHASES, GOAL_WEIGHT, START_WEIGHT } from '../../utils/constants';

export default function PhaseProgressBar({ weekNumber, currentWeight }) {
  const phase = getCurrentPhase(weekNumber);
  const phaseProgress = getPhaseProgress(weekNumber);
  const programProgress = getProgramProgress(weekNumber);

  const weightProgress = currentWeight
    ? Math.min(100, Math.max(0, ((START_WEIGHT - currentWeight) / (START_WEIGHT - GOAL_WEIGHT)) * 100))
    : 0;

  return (
    <div className="card card--static">
      <div className="chart-container__header">
        <h3 className="chart-container__title">Transformation Progress</h3>
        <span className={`badge ${phase.badgeClass}`}>
          Phase {phase.id}: {phase.name}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
        {/* Phase Progress */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-2)' }}>
            <span className="text-label">Phase {phase.id} Progress</span>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
              {Math.round(phaseProgress)}%
            </span>
          </div>
          <div className="progress-bar">
            <div className="progress-bar__fill" style={{ width: `${phaseProgress}%` }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'var(--space-1)' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Week {phase.weeks[0]}</span>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Week {phase.weeks[1]}</span>
          </div>
        </div>

        {/* Weight Progress */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-2)' }}>
            <span className="text-label">Weight Goal Progress</span>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-green-bright)' }}>
              {Math.round(weightProgress)}%
            </span>
          </div>
          <div className="progress-bar" style={{ height: '10px' }}>
            <div
              className="progress-bar__fill"
              style={{
                width: `${weightProgress}%`,
                background: 'linear-gradient(90deg, var(--accent-green), var(--accent-green-bright))',
              }}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'var(--space-1)' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{START_WEIGHT} kg</span>
            <span style={{ fontSize: '0.7rem', color: 'var(--accent-green-bright)', fontWeight: 600 }}>{GOAL_WEIGHT} kg</span>
          </div>
        </div>

        {/* Quick Stats Row */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-around',
          padding: 'var(--space-3)',
          background: 'var(--bg-elevated)',
          borderRadius: 'var(--radius-md)',
          fontSize: '0.8rem',
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Calories</div>
            <div style={{ fontWeight: 600, marginTop: '2px' }}>{phase.calories}</div>
          </div>
          <div style={{ width: '1px', background: 'var(--border-subtle)' }} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Loss Rate</div>
            <div style={{ fontWeight: 600, marginTop: '2px' }}>{phase.rate}</div>
          </div>
          <div style={{ width: '1px', background: 'var(--border-subtle)' }} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Program</div>
            <div style={{ fontWeight: 600, marginTop: '2px' }}>{Math.round(programProgress)}%</div>
          </div>
        </div>
      </div>
    </div>
  );
}
