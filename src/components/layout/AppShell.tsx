import React from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from '../NavBar/NavBar';
import { BottomNavigation } from '../BottomNav/BottomNavigation';

const authFlowRoutes = [
  '/welcome',
  '/login',
  '/signup',
  '/otp',
  '/reset-password',
  '/success',
  '/know-you',
  '/role',
  '/event-setup',
  '/all-set',
];

const appScreenPrefixes = ['/', '/vendors', '/planner', '/chats', '/notifications'];

function shouldHideBottomNavigation(pathname: string) {
  return authFlowRoutes.includes(pathname);
}

function shouldHideTopNavigation(pathname: string) {
  const hideBottom = shouldHideBottomNavigation(pathname);

  const hideTop = appScreenPrefixes.some((prefix) =>
    prefix === '/' ? pathname === '/' : pathname.startsWith(prefix)
  );

  return hideBottom || hideTop;
}

export const AppShell: React.FC<React.PropsWithChildren> = ({ children }) => {
  const location = useLocation();

  const hideBottomNavigation = shouldHideBottomNavigation(location.pathname);
  const hideTopNavigation = shouldHideTopNavigation(location.pathname);

  return (
    <div className="app-layout">
      {!hideTopNavigation && <Navbar />}

      <main className="main-content">{children}</main>

      {!hideBottomNavigation && <BottomNavigation />}
    </div>
  );
};

