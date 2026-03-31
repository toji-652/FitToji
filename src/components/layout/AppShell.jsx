import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';
import TopBar from './TopBar';
import { useMediaQuery } from '../../hooks/useResponsive';

export default function AppShell() {
  const isMobile = useMediaQuery('(max-width: 1023px)');

  return (
    <div className="app-shell">
      {!isMobile && <Sidebar />}
      <div className="app-shell__content">
        <TopBar />
        <main className="app-shell__main">
          <Outlet />
        </main>
      </div>
      {isMobile && <BottomNav />}
    </div>
  );
}
