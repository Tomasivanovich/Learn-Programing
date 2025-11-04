import api from './api';

export const progressService = {
  getProgress: async () => {
    const response = await api.get('/progress');
    return response.data;
  },
  
  updateProgress: async (lessonId, completed) => {
    const response = await api.post(`/progress/${lessonId}`, { completed });
    return response.data;
  }
};