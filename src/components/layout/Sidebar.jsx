import { NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, Dumbbell, CheckSquare, Settings, LogOut, Flame } from 'lucide-react';
import useAppStore from '../../store/appStore';
import { NAV_ITEMS } from '../../utils/constants';

const iconMap = {
  LayoutDashboard: LayoutDashboard,
  Dumbbell: Dumbbell,
  CheckSquare: CheckSquare,
  Settings: Settings,
};

export default function Sidebar() {
  const { user, signOut } = useAppStore();
  const location = useLocation();

  return (
    <aside className="sidebar" aria-label="Main navigation">
      <div className="sidebar__logo">
        <div className="sidebar__logo-icon">
          <Flame size={22} color="white" />
        </div>
        <span className="sidebar__logo-text text-gradient">FitToji</span>
      </div>

      <nav className="sidebar__nav">
        {NAV_ITEMS.map((item) => {
          const Icon = iconMap[item.iconName];
          const isActive = location.pathname === item.path;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {user && (
        <div className="sidebar__user">
          {user.photoURL ? (
            <img src={user.photoURL} alt="" className="sidebar__avatar" />
          ) : (
            <div className="sidebar__avatar" style={{
              background: 'linear-gradient(135deg, var(--accent-red), var(--accent-cyan))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.9rem', fontWeight: 700, color: 'white',
            }}>
              {user.displayName?.[0] || '?'}
            </div>
          )}
          <div className="sidebar__user-info">
            <div className="sidebar__user-name">{user.displayName || 'User'}</div>
            <div className="sidebar__user-email">{user.email || ''}</div>
          </div>
          <button className="btn btn--icon" onClick={signOut} aria-label="Sign out" title="Sign out">
            <LogOut size={16} />
          </button>
        </div>
      )}
    </aside>
  );
}
