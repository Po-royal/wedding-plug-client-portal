// src/components/BottomNavigation.tsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import './BottomNavigation.css';

export const BottomNavigation: React.FC = () => {
  return (
    <div className="bottom-nav">
      <NavLink 
        to="/" 
        className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}
      >
        <span style={{ fontSize: '22px' }}>🏠</span>
        <span className="bottom-nav-label">Home</span>
      </NavLink>

      <NavLink 
        to="/vendors"
        className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}
      >
        <span style={{ fontSize: '22px' }}>👰</span>
        <span className="bottom-nav-label">Vendors</span>
      </NavLink>

      <NavLink 
        to="/planner" 
        className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}
      >
        <span style={{ fontSize: '22px' }}>📋</span>
        <span className="bottom-nav-label">Planner</span>
      </NavLink>

      <NavLink 
        to="/chats" 
        className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}
      >
        <span style={{ fontSize: '22px' }}>💬</span>
        <span className="bottom-nav-label">Chats</span>
      </NavLink>
    </div>
  );
};

export default BottomNavigation;
