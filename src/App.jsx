import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { AdminAuthProvider } from './context/AdminAuthContext';
import ScrollToTop from './components/layout/ScrollToTop';

import HomePage from './pages/Home/HomePage';
import AboutPage from './pages/About/AboutPage';
import GremioPage from './pages/Gremio/GremioPage';
import RegistrationPage from './pages/Registration/RegistrationPage';
import StatusPage from './pages/Status/StatusPage';
import ActivationPage from './pages/Activation/ActivationPage';
import ValidationPage from './pages/Validation/ValidationPage';
import AdminLoginPage from './pages/Admin/AdminLoginPage';
import AdminDashboardPage from './pages/Admin/AdminDashboardPage';
import AdminRegistrationsPage from './pages/Admin/AdminRegistrationsPage';
import AdminRegistrationDetailPage from './pages/Admin/AdminRegistrationDetailPage';
import AdminUsersPage from './pages/Admin/AdminUsersPage';
import AdminValidationsPage from './pages/Admin/AdminValidationsPage';
import AdminProtectedRoute from './pages/Admin/components/AdminProtectedRoute';

import './index.css';
import './styles/admin.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, staleTime: 30000 },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AdminAuthProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/o-que-e" element={<AboutPage />} />
            <Route path="/carteirinha-estudantil" element={<AboutPage />} />
            <Route path="/gremio-estudantil" element={<GremioPage />} />
            <Route path="/cadastro" element={<RegistrationPage />} />
            <Route path="/status" element={<StatusPage />} />
            <Route path="/validar" element={<ValidationPage />} />
            <Route path="/ativar" element={<ActivationPage />} />
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route
              path="/admin"
              element={
                <AdminProtectedRoute>
                  <AdminDashboardPage />
                </AdminProtectedRoute>
              }
            />
            <Route
              path="/admin/cadastros"
              element={
                <AdminProtectedRoute>
                  <AdminRegistrationsPage />
                </AdminProtectedRoute>
              }
            />
            <Route
              path="/admin/cadastros/:id"
              element={
                <AdminProtectedRoute>
                  <AdminRegistrationDetailPage />
                </AdminProtectedRoute>
              }
            />
            <Route
              path="/admin/validacoes"
              element={
                <AdminProtectedRoute>
                  <AdminValidationsPage />
                </AdminProtectedRoute>
              }
            />
            <Route
              path="/admin/usuarios"
              element={
                <AdminProtectedRoute>
                  <AdminUsersPage />
                </AdminProtectedRoute>
              }
            />
          </Routes>
        </BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            style: { fontFamily: 'var(--font-family)' },
            success: { style: { borderLeft: '4px solid #0097b2' } },
          }}
        />
      </AdminAuthProvider>
    </QueryClientProvider>
  );
}
