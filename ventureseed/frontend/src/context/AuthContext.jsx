import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/auth.service';
import { useNotification } from './NotificationContext';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { notifySuccess, notifyInfo } = useNotification();

  // Load existing session on initial load
  useEffect(() => {
    try {
      const currentUser = authService.getCurrentUser();
      if (currentUser) {
        setUser(currentUser);
      } else {
        // By default initialize as Backer demo user if desired, or leave null for clean landing
        // Let's leave null initially so landing page shows login/register actions clearly!
      }
    } catch (e) {
      console.error('Failed to load user session', e);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const result = await authService.login(email, password);
      setUser(result.user);
      notifySuccess(`Welcome back, ${result.user.name}!`);
      return result.user;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    setLoading(true);
    try {
      const result = await authService.register(userData);
      setUser(result.user);
      notifySuccess(`Account created successfully! Welcome to VentureSeed, ${result.user.name}.`);
      return result.user;
    } finally {
      setLoading(false);
    }
  };

  const switchDemoRole = (role) => {
    const newUser = authService.loginAsDemo(role);
    setUser(newUser);
    notifyInfo(`Switched active profile to ${newUser.role} mode: ${newUser.name}`);
    return newUser;
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    notifyInfo('You have been logged out.');
  };

  const updateProfile = (updates) => {
    const updated = { ...user, ...updates };
    localStorage.setItem('ventureseed_current_user', JSON.stringify(updated));
    setUser(updated);
    notifySuccess('Profile details updated.');
    return updated;
  };

  const value = {
    user,
    role: user?.role || null,
    isAuthenticated: !!user,
    loading,
    login,
    register,
    logout,
    switchDemoRole,
    updateProfile,
    isCreator: user?.role === 'CREATOR',
    isBacker: user?.role === 'BACKER'
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
