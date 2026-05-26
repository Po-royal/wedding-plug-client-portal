// /src/features/auth/RegisterForm.tsx
import React, { useState } from 'react';

interface RegisterFormProps {
  onSuccess: () => void;
}

export const RegisterForm: React.FC<RegisterFormProps> = ({ onSuccess }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'client' | 'vendor'>('client');
  const [error, setError] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password) {
      setError('All fields are mandatory.');
      return;
    }

    try {
      onSuccess();
    } catch {
      setError('Registration failed. Please check network parameters.');
    }
  };

  return (
    <div className="card" style={{ padding: '32px', maxWidth: '400px', margin: '0 auto' }}>
      <h3 style={{ marginTop: 0, marginBottom: '20px' }}>Create Your Account</h3>
      {error && <div style={{ color: '#ef4444', marginBottom: '16px', fontSize: '0.875rem' }}>{error}</div>}
      <form onSubmit={handleRegister}>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.875rem' }}>Full Name</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }} />
        </div>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.875rem' }}>Email</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }} />
        </div>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.875rem' }}>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }} />
        </div>
        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.875rem' }}>Account Type</label>
          <select value={role} onChange={e => setRole(e.target.value as 'client' | 'vendor')} style={{ width: '100%', padding: '10px' }}>
            <option value="client">Client (Planner)</option>
            <option value="vendor">Event Supplier / Vendor</option>
          </select>
        </div>
        <button className="btn" style={{ width: '100%' }}>Register</button>
      </form>
    </div>
  );
};