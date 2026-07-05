import { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { getCurrentUser, login as loginRequest, register as registerRequest } from '../api/authApi.js';
import { TOKEN_KEY, UNAUTHORIZED_EVENT } from '../api/axios.js';
import { AuthContext } from './authContext.js';

const USER_KEY = 'studysprint_user';

function readStoredUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
}

/**
 * Provides authentication state and actions to the React app.
 */
export function AuthProvider({ children }) {
  // Token and user are restored on page load so browser refreshes keep the session alive.
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(readStoredUser);
  const [isLoading, setIsLoading] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(Boolean(localStorage.getItem(TOKEN_KEY)));

  const persistSession = useCallback((authToken, authUser) => {
    // The Axios interceptor reads this token and attaches it as a Bearer header.
    localStorage.setItem(TOKEN_KEY, authToken);
    localStorage.setItem(USER_KEY, JSON.stringify(authUser));
    setToken(authToken);
    setUser(authUser);
  }, []);

  const clearSession = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken(null);
    setUser(null);
  }, []);

  const login = useCallback(
    async (credentials) => {
      setIsLoading(true);

      try {
        const data = await loginRequest(credentials);
        persistSession(data.token, data.user);
        toast.success('Welcome back');
        return data.user;
      } catch (error) {
        const message = error.response?.data?.message || 'Login failed';
        toast.error(message);
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    [persistSession]
  );

  const register = useCallback(
    async (payload) => {
      setIsLoading(true);

      try {
        const data = await registerRequest(payload);
        persistSession(data.token, data.user);
        toast.success('Account created');
        return data.user;
      } catch (error) {
        const message = error.response?.data?.message || 'Registration failed';
        toast.error(message);
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    [persistSession]
  );

  const logout = useCallback(() => {
    clearSession();
    toast.success('Signed out');
  }, [clearSession]);

  useEffect(() => {
    function handleUnauthorized() {
      // A 401 from any API request means the saved token is no longer trustworthy.
      clearSession();
    }

    window.addEventListener(UNAUTHORIZED_EVENT, handleUnauthorized);

    return () => {
      window.removeEventListener(UNAUTHORIZED_EVENT, handleUnauthorized);
    };
  }, [clearSession]);

  useEffect(() => {
    if (!token) return;

    let isMounted = true;

    async function refreshProfile() {
      try {
        // Validate the stored token against the backend before protected pages render fully.
        const data = await getCurrentUser();
        if (isMounted) {
          localStorage.setItem(USER_KEY, JSON.stringify(data.user));
          setUser(data.user);
        }
      } catch {
        if (isMounted) {
          clearSession();
        }
      } finally {
        if (isMounted) {
          setIsCheckingAuth(false);
        }
      }
    }

    refreshProfile();

    return () => {
      isMounted = false;
    };
  }, [clearSession, token]);

  useEffect(() => {
    if (!token) {
      setIsCheckingAuth(false);
    }
  }, [token]);

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token),
      isLoading,
      isCheckingAuth,
      login,
      register,
      logout
    }),
    [isCheckingAuth, isLoading, login, logout, register, token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
