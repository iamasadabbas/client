import api from './api';
import { ApiResponse, Task } from '../types';

export const taskService = {
  getTasks: async (params?: {
    projectId?: string;
    status?: string;
    assignedTo?: string;
    page?: number;
    limit?: number;
  }) => {
    const response = await api.get<ApiResponse<Task[]>>('/tasks', { params });
    return response.data;
  },

  getTask: async (id: string) => {
    const response = await api.get<ApiResponse<Task>>(`/tasks/${id}`);
    return response.data;
  },

  createTask: async (data: {
    title: string;
    description?: string;
    projectId: string;
    assignedTo: string;
    priority?: string;
    dueDate?: string;
  }) => {
    const response = await api.post<ApiResponse<Task>>('/tasks', data);
    return response.data;
  },

  updateTask: async (id: string, data: Partial<Task>) => {
    const response = await api.put<ApiResponse<Task>>(`/tasks/${id}`, data);
    return response.data;
  },

  deleteTask: async (id: string) => {
    const response = await api.delete<ApiResponse<null>>(`/tasks/${id}`);
    return response.data;
  },

  assignTask: async (id: string, assignedTo: string) => {
    const response = await api.patch<ApiResponse<Task>>(`/tasks/${id}/assign`, { assignedTo });
    return response.data;
  },

  updateTaskStatus: async (id: string, status: string) => {
    const response = await api.patch<ApiResponse<Task>>(`/tasks/${id}/status`, { status });
    return response.data;
  },
};

