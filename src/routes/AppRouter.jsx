import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuthStore } from '../store/authStore';

import Layout from '../components/layout/Layout';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import Dashboard from '../pages/dashboard/Dashboard';
import TaskDetails from '../pages/dashboard/TaskDetails';
import ProtectedRoute from '../routes/ProtectedRoute';
import LoadingSpinner from '../components/common/LoadingSpinner';

export default function AppRouter() {
  const { initializeAuth, loading } = useAuthStore();

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta q redirige a dashboard */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        
        {/*  public route */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* routes protegidas con layout compartido */}
        <Route path="/" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          {/* rutas hijas que comparten el layout */}
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="tasks/:taskId" element={<TaskDetails />} />
        </Route>

        {/*404*/}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}