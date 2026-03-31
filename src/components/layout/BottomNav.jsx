import { NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, Dumbbell, CheckSquare, Settings } from 'lucide-react';
import { NAV_ITEMS } from '../../utils/constants';

const iconMap = {
  LayoutDashboard: LayoutDashboard,
  Dumbbell: Dumbbell,
  CheckSquare: CheckSquare,
  Settings: Settings,
};

export default function BottomNav() {
  const location = useLocation();

  return (
    <nav className="bottomnav" aria-label="Mobile navigation">
      {NAV_ITEMS.map((item) => {
        const Icon = iconMap[item.iconName];
        const isActive = location.pathname === item.path;
        return (
          <NavLink
            key={item.path}
            to={item.path}
            className={`bottomnav__item ${isActive ? 'bottomnav__item--active' : ''}`}
            aria-current={isActive ? 'page' : undefined}
          >
            <Icon size={22} />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
