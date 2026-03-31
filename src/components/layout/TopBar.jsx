import { RefreshCw } from 'lucide-react';
import useAppStore from '../../store/appStore';
import { getCurrentPhase } from '../../utils/chartHelpers';

export default function TopBar({ title }) {
  const { weeklyData, isSyncing, lastSyncAt, refreshData } = useAppStore();

  const latestWeek = weeklyData.length > 0 ? weeklyData[weeklyData.length - 1].week : 0;
  const currentPhase = getCurrentPhase(latestWeek);

  const lastUpdated = lastSyncAt
    ? new Date(lastSyncAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    : '—';

  return (
    <header className="topbar">
      <div className="topbar__left">
        <div>
          <div className="topbar__title">{title || 'Dashboard'}</div>
          <div className="topbar__subtitle">
            Week {latestWeek} • {currentPhase.name}
          </div>
        </div>
      </div>
      <div className="topbar__right">
        <span className="topbar__refresh-time">Updated {lastUpdated}</span>
        <button
          className="btn btn--icon"
          onClick={refreshData}
          disabled={isSyncing}
          aria-label="Refresh data"
          title="Refresh data"
        >
          <RefreshCw size={18} className={isSyncing ? 'spinning' : ''} style={isSyncing ? { animation: 'spin 1s linear infinite' } : {}} />
        </button>
      </div>
    </header>
  );
}
