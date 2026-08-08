import apiClient from './apiClient';

// Pure HTTP requests only — no React, no UI, no Redux here.
// This is the ONLY file that knows the backend's user endpoints.

export const getUsersApi = async () => {
  const response = await apiClient.get('/users');
  return response.data;
};

export const createUserApi = async (payload) => {
  const response = await apiClient.post('/users', payload);
  return response.data;
};

export const updateUserApi = async (id, payload) => {
  const response = await apiClient.put(`/users/${id}`, payload);
  return response.data;
};

export const deleteUserApi = async (id) => {
  const response = await apiClient.delete(`/users/${id}`);
  return response.data;
};

export default apiClient;
