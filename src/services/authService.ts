import api from './api';
import { AuthResponse, User } from '../types';

export const authService = {
  register: async (data: { name: string; email: string; password: string; role?: string }) => {
    const response = await api.post<AuthResponse>('/auth/register', data);
    return response.data;
  },

  login: async (email: string, password: string) => {
    const response = await api.post<AuthResponse>('/auth/login', { email, password });
    return response.data;
  },

  getMe: async () => {
    const response = await api.get<{ success: boolean; data: { user: User } }>('/auth/me');
    return response.data;
  },
};

