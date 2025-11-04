import api from './api';

export const authService = {
  login: async (credentials) => {
    const response = await api.post('/auth/login', { 
      email: credentials.email, 
      password: credentials.password 
    });
    return response.data;
  },
  
  register: async (userData) => {
    // Envía solo los datos que el backend espera
    const response = await api.post('/auth/register', { 
      name: userData.name,
      email: userData.email, 
      password: userData.password 
    });
    return response.data;
  }
};