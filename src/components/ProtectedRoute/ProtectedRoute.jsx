import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../../context/auth-context';

export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useContext(AuthContext);

  // Токен в localStorage — источник истины, состояние контекста лишь
  // синхронизировано с ним. Это защищает от ложного редиректа при F5.
  const hasStoredToken = Boolean(localStorage.getItem('token'));

  if (!hasStoredToken || !isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};
