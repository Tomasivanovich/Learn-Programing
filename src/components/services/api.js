import axios from 'axios';

const API_URL = 'learn-programing-api.vercel.app';

const api = axios.create({
  baseURL: API_URL,
});

// Interceptor para agregar el token a las peticiones
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
