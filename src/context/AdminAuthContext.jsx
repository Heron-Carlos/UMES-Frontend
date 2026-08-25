import { createContext, useContext, useState } from 'react';
import { adminLogin } from '../services/admin.service';

const AdminAuthContext = createContext(null);

const STORAGE_TOKEN_KEY = 'umes_admin_token';
const STORAGE_ADMIN_KEY = 'umes_admin';

export const AdminAuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(() => {
    const stored = localStorage.getItem(STORAGE_ADMIN_KEY);
    return stored ? JSON.parse(stored) : null;
  });

  const login = async (email, password) => {
    const result = await adminLogin(email, password);
    localStorage.setItem(STORAGE_TOKEN_KEY, result.token);
    localStorage.setItem(STORAGE_ADMIN_KEY, JSON.stringify(result.admin));
    setAdmin(result.admin);
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_TOKEN_KEY);
    localStorage.removeItem(STORAGE_ADMIN_KEY);
    setAdmin(null);
  };

  return (
    <AdminAuthContext.Provider value={{ admin, login, logout, isAuthenticated: !!admin }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error('useAdminAuth must be used within AdminAuthProvider');
  return ctx;
};
