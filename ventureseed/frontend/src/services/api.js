import axios from 'axios';

// Base URL defaults to Spring Boot default (http://localhost:8080)
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

// Demo fallback is opt-in. Production builds use the backend by default.
export const IS_DEMO_MODE = import.meta.env.VITE_ENABLE_DEMO_MODE === 'true';

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request interceptor to attach JWT token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('ventureseed_token');
    if (token) {
      config.headers.Authorization = "Bearer " + token;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for centralized error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Server responded with an error status (4xx, 5xx)
      if (error.response.status === 401) {
        // Handle unauthorized / expired session
        // Optionally redirect or clear token
      }
    } else if (error.request) {
      // Network error (e.g. backend server is not running on localhost:8080)
      console.warn('Backend server at', BASE_URL, 'is unreachable. Utilizing Demo Mode fallback.');
    }
    return Promise.reject(error);
  }
);

export default apiClient;
