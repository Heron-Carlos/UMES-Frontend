import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 30000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('umes_admin_token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLoginRequest = error.config?.url?.includes('/auth/login');
    const alreadyOnLogin = window.location.pathname === '/admin/login';

    if (error.response?.status === 401 && !isLoginRequest && !alreadyOnLogin) {
      localStorage.removeItem('umes_admin_token');
      localStorage.removeItem('umes_admin');
      window.location.href = '/admin/login';
    }

    return Promise.reject(error);
  }
);

export default api;
