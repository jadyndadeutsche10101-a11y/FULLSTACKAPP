import api from './axios.js';

/**
 * Registers a new user account.
 */
export function register(payload) {
  return api.post('/auth/register', payload).then((response) => response.data);
}

/**
 * Logs in an existing user.
 */
export function login(credentials) {
  return api.post('/auth/login', credentials).then((response) => response.data);
}

/**
 * Returns the current authenticated user.
 */
export function getCurrentUser() {
  return api.get('/auth/me').then((response) => response.data);
}

