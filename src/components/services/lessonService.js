import api from './api';

export const lessonService = {
  getLessons: async () => {
    const response = await api.get('/lessons');
    return response.data;
  },
  
  getLesson: async (id) => {
    const response = await api.get(`/lessons/${id}`);
    return response.data;
  }
};