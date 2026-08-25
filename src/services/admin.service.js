import api from './api';

export const adminLogin = async (email, password) => {
  const response = await api.post('/auth/login', { email, password });
  return response.data.data;
};

export const listAdmins = async () => {
  const response = await api.get('/auth/admins');
  return response.data.data;
};

export const createAdmin = async (data) => {
  const response = await api.post('/auth/admins', data);
  return response.data.data;
};

export const removeAdmin = async (id) => {
  const response = await api.delete(`/auth/admins/${id}`);
  return response.data.data;
};

export const getDashboardStats = async () => {
  const response = await api.get('/admin/stats');
  return response.data.data;
};

export const listRegistrations = async (params) => {
  const response = await api.get('/admin/registrations', { params });
  return response.data.data;
};

export const getRegistration = async (id) => {
  const response = await api.get(`/admin/registrations/${id}`);
  return response.data.data;
};

export const updateRegistrationStatus = async (id, status, adminNotes) => {
  const response = await api.patch(`/admin/registrations/${id}/status`, {
    status,
    adminNotes,
  });
  return response.data.data;
};

export const listValidations = async (params) => {
  const response = await api.get('/admin/validations', { params });
  return response.data.data;
};

export const setCardCode = async (id, cardCode) => {
  const response = await api.patch(`/admin/registrations/${id}/card-code`, { card_code: cardCode });
  return response.data.data;
};

export const getRegistrationFileUrls = async (id) => {
  const response = await api.get(`/admin/registrations/${id}/file-urls`);
  return response.data.data;
};
