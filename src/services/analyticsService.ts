import api from './api';
import {
  ApiResponse,
  AnalyticsOverview,
  ProjectAnalytics,
  UserAnalytics,
  ModeratorAnalytics,
  TicketAnalytics,
} from '../types';

export const analyticsService = {
  getOverview: async () => {
    const response = await api.get<ApiResponse<AnalyticsOverview>>('/analytics/overview');
    return response.data;
  },

  getProjectAnalytics: async (id: string) => {
    const response = await api.get<ApiResponse<ProjectAnalytics>>(`/analytics/projects/${id}`);
    return response.data;
  },

  getUserAnalytics: async (id: string) => {
    const response = await api.get<ApiResponse<UserAnalytics>>(`/analytics/users/${id}`);
    return response.data;
  },

  getModeratorAnalytics: async (id: string) => {
    const response = await api.get<ApiResponse<ModeratorAnalytics>>(`/analytics/moderator/${id}`);
    return response.data;
  },

  getTicketAnalytics: async () => {
    const response = await api.get<ApiResponse<TicketAnalytics>>('/analytics/tickets');
    return response.data;
  },
};

