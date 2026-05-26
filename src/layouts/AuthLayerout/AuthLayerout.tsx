// src/layouts/AuthLayout.tsx

import { Outlet } from 'react-router-dom';
import './AuthLayout.css';

const AuthLayout = () => {
  return (
    <div className="wp-auth-layout">
      <Outlet />
    </div>
  );
};

export default AuthLayout;