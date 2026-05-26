// src/App.tsx

import { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';

import AppRoutes from './routes';
import { AuthProvider } from './context/AuthContext';
import { SplashScreen } from './components/SplashScreen';
import { AppShell } from './components/layout/AppShell';
import { useAuth } from './hooks/useAuth';

function AppContent() {
  const { isAuthenticated, user } = useAuth();
  const role = user?.role ?? null;

  return (
    <AppShell>
      <AppRoutes authState={{ isAuthenticated, user, role } as any} />
    </AppShell>
  );
}

function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <AuthProvider>
      {showSplash ? (
        <SplashScreen onFadeComplete={() => setShowSplash(false)} />
      ) : (
        <Router>
          <AppContent />
        </Router>
      )}
    </AuthProvider>
  );
}

export default App;

