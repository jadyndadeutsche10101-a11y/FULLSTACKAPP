import { useContext } from 'react';
import { AuthContext } from '../context/authContext.js';

/**
 * Convenience hook for reading authentication state and actions.
 */
export default function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
}
