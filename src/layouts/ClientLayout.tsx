// src/layouts/ClientLayout.tsx
import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';

interface ClientLayoutProps {
  isAuthenticated: boolean;
  userRole: 'client' | 'vendor' | null;
}

const ClientLayout: React.FC<ClientLayoutProps> = ({ isAuthenticated, userRole }) => {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (userRole !== 'client') {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="client-layout">
      <nav className="sidebar">
        <h3>Event Planner</h3>
        <ul>
          <li style={{ fontWeight: 'bold' }}>💍 Dashboard</li>
          <li>📅 Checklist</li>
          <li>🏪 Vendor Marketplace</li>
          <li>💰 Budget Tracker</li>
        </ul>
      </nav>
      <main className="content-area">
        <Outlet /> 
      </main>
    </div>
  );
};

export default ClientLayout;