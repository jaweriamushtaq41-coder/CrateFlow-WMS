import axios from 'axios';

// Shared Axios instance. Every request automatically gets the JWT
// (saved at login time) attached as an Authorization header, so
// individual API files (userApi.js, etc.) never have to think about it.
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('wms_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default apiClient;
