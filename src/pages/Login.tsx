// /src/pages/Login.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Login: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    try {
      const mockToken = 'mock_jwt_token_string';
      const mockUser = {
        id: 'usr_9821',
        name: 'Alex J.',
        email: email,
        role: 'client' as const,
      };

      login(mockToken, mockUser);
      navigate('/planner');
    } catch {
      setError('Invalid credentials. Please try again.');
    }
  };

  return (
    <div style={{ padding: '80px 20px', maxWidth: '400px', margin: '0 auto' }}>
      <div className="card" style={{ padding: '32px' }}>
        <h2 style={{ marginTop: 0, marginBottom: '24px', textAlign: 'center' }}>Sign In</h2>
        
        {error && (
          <div style={{ color: '#ef4444', backgroundColor: '#fef2f2', padding: '10px', borderRadius: '4px', marginBottom: '16px', fontSize: '0.875rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.875rem', fontWeight: 500 }}>Email Address</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: '100%', padding: '10px', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }} 
            />
          </div>
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.875rem', fontWeight: 500 }}>Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: '100%', padding: '10px', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }} 
            />
          </div>
          <button className="btn" style={{ width: '100%', padding: '12px' }}>Sign In</button>
        </form>
      </div>
    </div>
  );
};

export default Login;