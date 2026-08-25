import api from './api';

export const createRegistration = async (data) => {
  const response = await api.post('/registrations', data);
  return response.data.data;
};

export const getPixInfo = async () => {
  const response = await api.get('/registrations/pix');
  return response.data.data;
};

export const uploadPhoto = async (id, file) => {
  const formData = new FormData();
  formData.append('photo', file);
  const response = await api.patch(`/registrations/${id}/photo`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data.data;
};

export const uploadDocument = async (id, file) => {
  const formData = new FormData();
  formData.append('document', file);
  const response = await api.patch(`/registrations/${id}/document`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data.data;
};

export const uploadPaymentProof = async (id, file) => {
  const formData = new FormData();
  formData.append('proof', file);
  const response = await api.patch(`/registrations/${id}/proof`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data.data;
};

export const getStatusByCpf = async (cpf) => {
  const cleanCpf = cpf.replace(/\D/g, '');
  const response = await api.get(`/registrations/cpf/${cleanCpf}`);
  return response.data.data;
};

export const activateCard = async (token) => {
  const response = await api.get(`/registrations/activate/${token}`);
  return response.data.data;
};

export const activateCardByCode = async (cpf, cardCode) => {
  const response = await api.post('/registrations/activate', { cpf, card_code: cardCode });
  return response.data.data;
};

export const validateCard = async (cpf) => {
  const response = await api.post('/validations', { cpf });
  return response.data.data;
};
