// /src/context/AuthContext.tsx
import React, { useMemo, useState, type ReactNode } from 'react';
import type { AuthContextType, AuthState, User } from './authTypes';
import { AuthContext } from './AuthContextValues';


export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AuthState>(() => {
    const storedToken = localStorage.getItem('auth_token');
    const storedUser = localStorage.getItem('auth_user');

    if (!storedToken || !storedUser) {
      return {
        isAuthenticated: false,
        user: null,
        token: null,
        loading: false,
      };
    }

    try {
      const parsedUser = JSON.parse(storedUser) as User;
      return {
        isAuthenticated: true,
        token: storedToken,
        user: parsedUser,
        loading: false,
      };
    } catch {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_user');

      return {
        isAuthenticated: false,
        user: null,
        token: null,
        loading: false,
      };
    }
  });






  const login = (token: string, user: User) => {
    localStorage.setItem('auth_token', token);
    localStorage.setItem('auth_user', JSON.stringify(user));
    setState({
      isAuthenticated: true,
      token,
      user,
      loading: false,
    });
  };

  const logout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    setState({
      isAuthenticated: false,
      token: null,
      user: null,
      loading: false,
    });
  };

  const value = useMemo<AuthContextType>(
    () => ({
      ...state,
      login,
      logout,
    }),
    [state]
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
};
