// src/layouts/MainLayout.tsx

import { Outlet } from 'react-router-dom';
import BottomNav from '../../components/BottomNav/BottomNavigation';
import './MainLayout.css';

const MainLayout = () => {
  return (
    <div className="wp-main-layout">
      <div className="wp-main-content">
        <Outlet />
      </div>

      <BottomNav />
    </div>
  );
};

export default MainLayout;