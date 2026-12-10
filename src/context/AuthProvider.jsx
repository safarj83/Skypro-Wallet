import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useNavigate } from 'react-router-dom';
import { registerSessionExpiredHandler } from '../api/api';
import { AuthContext } from './auth-context';

const readStoredToken = () => localStorage.getItem('token');

const readStoredUser = () => {
  try {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(readStoredToken);
  const [user, setUser] = useState(() =>
    readStoredToken() ? readStoredUser() : null
  );
  const navigate = useNavigate();

  const clearSession = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  }, []);

  const loginUser = useCallback(
    ({ token: nextToken, user: nextUser }) => {
      if (typeof nextToken !== 'string' || !nextToken) {
        throw new Error('Сервер не вернул токен авторизации');
      }

      localStorage.setItem('token', nextToken);
      if (nextUser) {
        localStorage.setItem('user', JSON.stringify(nextUser));
      }
      setToken(nextToken);
      setUser(nextUser ?? null);
      navigate('/expenses', { replace: true });
    },
    [navigate]
  );

  const logoutUser = useCallback(() => {
    clearSession();
    navigate('/login', { replace: true });
  }, [clearSession, navigate]);

  const handleSessionExpired = useCallback(() => {
    clearSession();
    navigate('/login', { replace: true });
  }, [clearSession, navigate]);

  useEffect(
    () => registerSessionExpiredHandler(handleSessionExpired),
    [handleSessionExpired]
  );

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token),
      loginUser,
      logoutUser,
      handleSessionExpired,
    }),
    [user, token, loginUser, logoutUser, handleSessionExpired]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
