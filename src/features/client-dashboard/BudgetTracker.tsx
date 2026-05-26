// /src/features/client-dashboard/BudgetTracker.tsx
import React, { useState } from 'react';
import { formatCurrency } from '../../utils/formatCurrency';

interface BudgetItem {
  id: string;
  title: string;
  allocated: number;
}

export const BudgetTracker: React.FC = () => {
  const [items, setItems] = useState<BudgetItem[]>([
    { id: '1', title: 'Venue Booking', allocated: 15000000 },
    { id: '2', title: 'Catering & Beverages', allocated: 8500000 },
    { id: '3', title: 'Decor & Flowers', allocated: 4000000 }
  ]);

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !amount) return;

    setItems([...items, { id: Date.now().toString(), title, allocated: parseFloat(amount) }]);
    setTitle('');
    setAmount('');
  };

  const totalSpent = items.reduce((sum, item) => sum + item.allocated, 0);

  return (
    <div className="card">
      <h3 style={{ marginTop: 0 }}>Budget Allocation Workspace</h3>
      <p style={{ fontWeight: 'bold', color: '#10b981', fontSize: '1.25rem' }}>
        Total Assigned: {formatCurrency(totalSpent)}
      </p>
      
      <form onSubmit={handleAddItem} style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
        <input type="text" placeholder="Expense description" value={title} onChange={e => setTitle(e.target.value)} style={{ flex: 1, padding: '10px' }} />
        <input type="number" placeholder="Cost (TZS)" value={amount} onChange={e => setAmount(e.target.value)} style={{ width: '180px', padding: '10px' }} />
        <button className="btn">Add Expense</button>
      </form>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {items.map(item => (
          <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: '#f9fafb', borderRadius: '4px' }}>
            <span style={{ fontWeight: 500 }}>{item.title}</span>
            <span style={{ color: '#4b5563', fontWeight: 600 }}>{formatCurrency(item.allocated)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};