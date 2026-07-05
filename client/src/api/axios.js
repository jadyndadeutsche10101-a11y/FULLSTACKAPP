import axios from 'axios';

export const TOKEN_KEY = 'studysprint_token';
export const UNAUTHORIZED_EVENT = 'studysprint:unauthorized';

// Shared API client for all REST calls. The base URL comes from Vite env with a local API fallback.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);

  if (token) {
    // Every protected backend route expects Authorization: Bearer <token>.
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // AuthContext listens for this event and clears the stale session.
      window.dispatchEvent(new CustomEvent(UNAUTHORIZED_EVENT));
    }

    return Promise.reject(error);
  }
);

export default api;
