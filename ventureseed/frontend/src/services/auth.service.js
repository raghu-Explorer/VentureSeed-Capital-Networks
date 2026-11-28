import apiClient, { IS_DEMO_MODE } from './api';
import { DEMO_USERS } from './mockData';

const AUTH_USER_KEY = 'ventureseed_current_user';
const AUTH_TOKEN_KEY = 'ventureseed_token';

export const authService = {
  /**
   * Log in user with credentials
   */
  login: async (email, password) => {
    if (!IS_DEMO_MODE) {
      try {
        const response = await apiClient.post('/api/auth/login', { email, password });
        const { token, user } = response.data;
        localStorage.setItem(AUTH_TOKEN_KEY, token);
        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
        return { success: true, user, token };
      } catch (err) {
        throw new Error(err.response?.data?.message || 'Login failed. Please check your credentials.');
      }
    }

    // Demo Mode Simulated Login
    await new Promise((resolve) => setTimeout(resolve, 600)); // simulate network latency
    
    // Check against demo accounts or allow any valid format login
    let user;
    if (email.toLowerCase().includes('creator')) {
      user = DEMO_USERS.creator;
    } else if (email.toLowerCase().includes('backer')) {
      user = DEMO_USERS.backer;
    } else {
      user = {
        id: `user-${Date.now()}`,
        name: email.split('@')[0].replace('.', ' '),
        username: email.split('@')[0],
        email: email,
        role: email.toLowerCase().includes('admin') ? 'CREATOR' : 'BACKER',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        joinedDate: 'October 2026'
      };
    }

    const demoToken = `demo_jwt_token_${Date.now()}`;
    localStorage.setItem(AUTH_TOKEN_KEY, demoToken);
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
    return { success: true, user, token: demoToken };
  },

  /**
   * Register a new user
   */
  register: async (userData) => {
    if (!IS_DEMO_MODE) {
      try {
        const response = await apiClient.post('/api/auth/register', userData);
        const { token, user } = response.data;
        localStorage.setItem(AUTH_TOKEN_KEY, token);
        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
        return { success: true, user, token };
      } catch (err) {
        throw new Error(err.response?.data?.message || 'Registration failed.');
      }
    }

    // Demo Mode Simulated Registration
    await new Promise((resolve) => setTimeout(resolve, 700));
    const newUser = {
      id: `user-${Date.now()}`,
      name: userData.fullName || userData.name,
      username: userData.username,
      email: userData.email,
      role: userData.role || 'BACKER',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      joinedDate: 'October 2026',
      bio: 'New community member on VentureSeed'
    };

    const demoToken = `demo_jwt_token_${Date.now()}`;
    localStorage.setItem(AUTH_TOKEN_KEY, demoToken);
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(newUser));
    return { success: true, user: newUser, token: demoToken };
  },

  /**
   * Fast Demo Account Switcher
   */
  loginAsDemo: (role = 'creator') => {
    const user = role.toLowerCase() === 'creator' ? DEMO_USERS.creator : DEMO_USERS.backer;
    const demoToken = `demo_jwt_token_${role}_${Date.now()}`;
    localStorage.setItem(AUTH_TOKEN_KEY, demoToken);
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
    return user;
  },

  /**
   * Get authenticated user from local storage
   */
  getCurrentUser: () => {
    try {
      const user = localStorage.getItem(AUTH_USER_KEY);
      return user ? JSON.parse(user) : null;
    } catch (e) {
      return null;
    }
  },

  /**
   * Log out and clean storage
   */
  logout: () => {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(AUTH_USER_KEY);
  },

  /**
   * Check if token exists
   */
  isAuthenticated: () => {
    return !!localStorage.getItem(AUTH_TOKEN_KEY);
  }
};
