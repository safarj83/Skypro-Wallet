import { Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ExpensesPage } from './pages/ExpensesPage';
import { NewExpensePage } from './pages/NewExpensePage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { AnalyticsPeriodPage } from './pages/AnalyticsPeriodPage';
import { ProtectedRoute } from './components/ProtectedRoute/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      
      <Route 
        path="/expenses" 
        element={
          <ProtectedRoute>
            <ExpensesPage />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/expenses/new" 
        element={
          <ProtectedRoute>
            <NewExpensePage />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/analytics" 
        element={
          <ProtectedRoute>
            <AnalyticsPage />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/analytics/period" 
        element={
          <ProtectedRoute>
            <AnalyticsPeriodPage />
          </ProtectedRoute>
        } 
      />
    </Routes>
  );
}

export default App;