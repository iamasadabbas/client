import api from './api';
import { ApiResponse, Project } from '../types';

export const projectService = {
  getProjects: async (status?: string) => {
    const params = status ? { status } : {};
    const response = await api.get<ApiResponse<Project[]>>('/projects', { params });
    return response.data;
  },

  getProject: async (id: string) => {
    const response = await api.get<ApiResponse<Project>>(`/projects/${id}`);
    return response.data;
  },

  createProject: async (data: { title: string; description?: string }) => {
    const response = await api.post<ApiResponse<Project>>('/projects', data);
    return response.data;
  },

  updateProject: async (id: string, data: Partial<Project>) => {
    const response = await api.put<ApiResponse<Project>>(`/projects/${id}`, data);
    return response.data;
  },

  deleteProject: async (id: string) => {
    const response = await api.delete<ApiResponse<null>>(`/projects/${id}`);
    return response.data;
  },

  getProjectTasks: async (id: string, status?: string) => {
    const params = status ? { status } : {};
    const response = await api.get<ApiResponse<any[]>>(`/projects/${id}/tasks`, { params });
    return response.data;
  },
};

