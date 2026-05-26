// /src/pages/ClientDashboard.tsx
import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { formatCurrency } from '../../utils/formatCurrency';

const ClientDashboard: React.FC = () => {
  const { user } = useAuth();

  const metrics = {
    daysLeft: 184,
    totalBudget: 35000000,
    spentBudget: 12400000,
    completedTasks: 14,
    totalTasks: 42
  };

  return (
    <div>
      <h2 style={{ marginTop: 0, color: '#111827' }}>Welcome Back, {user?.name || 'Planner'}!</h2>
      <p style={{ color: '#4b5563', marginBottom: '32px' }}>Here is a running checklist breakdown overview of your active event timeline milestones.</p>
      
      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
        <div className="card" style={{ flex: '1 1 200px' }}>
          <h4 style={{ margin: '0 0 8px 0', color: '#4b5563', fontSize: '0.875rem', textTransform: 'uppercase' }}>Timeline countdown</h4>
          <p style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#f43f5e', margin: 0 }}>{metrics.daysLeft} Days</p>
        </div>
        <div className="card" style={{ flex: '1 1 200px' }}>
          <h4 style={{ margin: '0 0 8px 0', color: '#4b5563', fontSize: '0.875rem', textTransform: 'uppercase' }}>Budget Allocated</h4>
          <p style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#10b981', margin: 0 }}>
            {formatCurrency(metrics.spentBudget)}
          </p>
          <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>Limit: {formatCurrency(metrics.totalBudget)}</span>
        </div>
        <div className="card" style={{ flex: '1 1 200px' }}>
          <h4 style={{ margin: '0 0 8px 0', color: '#4b5563', fontSize: '0.875rem', textTransform: 'uppercase' }}>Milestone Progression</h4>
          <p style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#3b82f6', margin: 0 }}>
            {metrics.completedTasks} / {metrics.totalTasks}
          </p>
          <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>Tasks executed cleanly</span>
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;