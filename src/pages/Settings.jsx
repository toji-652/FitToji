import { useState } from 'react';
import { ExternalLink, LogOut, RefreshCw, Database, Palette, Info } from 'lucide-react';
import useAppStore from '../store/appStore';

export default function SettingsPage() {
  const { user, preferences, updatePreferences, setSpreadsheetUrl, signOut, refreshData, isSyncing, lastSyncAt } = useAppStore();
  const [sheetUrl, setSheetUrl] = useState(preferences.spreadsheetUrl || '');
  const [saved, setSaved] = useState(false);

  const handleSaveSheet = () => {
    setSpreadsheetUrl(sheetUrl);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const lastUpdated = lastSyncAt
    ? new Date(lastSyncAt).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
    : 'Never';

  return (
    <div className="stagger-children" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)', maxWidth: '640px' }}>
      {/* Profile Section */}
      <div className="card card--static">
        <div className="settings-section">
          <h3 className="settings-section__title" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <Info size={16} /> Profile
          </h3>
          <div className="settings-row">
            <span className="settings-row__label">Name</span>
            <span className="settings-row__value">{user?.displayName || 'Demo User'}</span>
          </div>
          <div className="settings-row">
            <span className="settings-row__label">Email</span>
            <span className="settings-row__value">{user?.email || 'demo@fittoji.app'}</span>
          </div>
          <div className="settings-row">
            <span className="settings-row__label">Last Sync</span>
            <span className="settings-row__value">{lastUpdated}</span>
          </div>
        </div>
      </div>

      {/* Google Sheet Connection */}
      <div className="card card--static">
        <div className="settings-section">
          <h3 className="settings-section__title" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <Database size={16} /> Google Sheet Connection
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)', lineHeight: 1.6 }}>
            Paste the URL of your FitToji Google Sheet tracker. The app will read your data from this sheet.
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
            <input
              className="input-field"
              type="url"
              placeholder="https://docs.google.com/spreadsheets/d/..."
              value={sheetUrl}
              onChange={(e) => setSheetUrl(e.target.value)}
              aria-label="Google Sheet URL"
              id="sheet-url-input"
            />
            <button className="btn btn--primary" onClick={handleSaveSheet} id="save-sheet-btn">
              {saved ? '✓ Saved' : 'Save'}
            </button>
          </div>
          {preferences.spreadsheetId && (
            <div style={{ marginTop: 'var(--space-3)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <span className="badge badge--success">Connected</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Sheet ID: {preferences.spreadsheetId.substring(0, 20)}...
              </span>
            </div>
          )}
          <div style={{ marginTop: 'var(--space-4)' }}>
            <a
              href="https://docs.google.com/spreadsheets"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
              style={{ fontSize: '0.85rem' }}
            >
              <ExternalLink size={14} /> Open Google Sheets
            </a>
          </div>
        </div>
      </div>

      {/* Transformation Goals */}
      <div className="card card--static">
        <div className="settings-section">
          <h3 className="settings-section__title" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <Palette size={16} /> Transformation Goals
          </h3>
          <div className="settings-row">
            <span className="settings-row__label">Start Weight</span>
            <span className="settings-row__value">{preferences.startWeight} kg</span>
          </div>
          <div className="settings-row">
            <span className="settings-row__label">Goal Weight</span>
            <span className="settings-row__value">{preferences.goalWeight} kg</span>
          </div>
          <div className="settings-row">
            <span className="settings-row__label">Start Date</span>
            <span className="settings-row__value">{new Date(preferences.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
          </div>
          <div className="settings-row">
            <span className="settings-row__label">Program Duration</span>
            <span className="settings-row__value">40 weeks</span>
          </div>
        </div>
      </div>

      {/* Data */}
      <div className="card card--static">
        <div className="settings-section">
          <h3 className="settings-section__title" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <RefreshCw size={16} /> Data
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            <button className="btn btn--secondary" onClick={refreshData} disabled={isSyncing} id="refresh-data-btn">
              <RefreshCw size={16} className={isSyncing ? 'spinning' : ''} style={isSyncing ? { animation: 'spin 1s linear infinite' } : {}} />
              {isSyncing ? 'Syncing...' : 'Refresh Data Now'}
            </button>
            <button className="btn btn--ghost" onClick={signOut} id="sign-out-btn" style={{ color: 'var(--accent-red)' }}>
              <LogOut size={16} />
              Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* App Info */}
      <div style={{ textAlign: 'center', padding: 'var(--space-6)', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
        <p>FitToji v1.0.0 • MVP</p>
        <p style={{ marginTop: '4px' }}>Built with React + Google Sheets API + Firebase</p>
        <p style={{ marginTop: '4px' }}>Project Toji — 40-Week Transformation</p>
      </div>
    </div>
  );
}
