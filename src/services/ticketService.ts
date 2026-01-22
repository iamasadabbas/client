import api from './api';
import { ApiResponse, Ticket } from '../types';

export const ticketService = {
  getTickets: async (verificationStatus?: string) => {
    const params = verificationStatus ? { verificationStatus } : {};
    const response = await api.get<ApiResponse<Ticket[]>>('/tickets', { params });
    return response.data;
  },

  getTicket: async (id: string) => {
    const response = await api.get<ApiResponse<Ticket>>(`/tickets/${id}`);
    return response.data;
  },

  createTicket: async (data: { taskId: string; resolutionNotes: string }) => {
    const response = await api.post<ApiResponse<Ticket>>('/tickets', data);
    return response.data;
  },

  verifyTicket: async (id: string) => {
    const response = await api.patch<ApiResponse<Ticket>>(`/tickets/${id}/verify`);
    return response.data;
  },

  rejectTicket: async (id: string) => {
    const response = await api.patch<ApiResponse<Ticket>>(`/tickets/${id}/reject`);
    return response.data;
  },

  getTicketsByUser: async (userId: string) => {
    const response = await api.get<ApiResponse<Ticket[]>>(`/tickets/user/${userId}`);
    return response.data;
  },

  getTicketsByTask: async (taskId: string) => {
    const response = await api.get<ApiResponse<Ticket[]>>(`/tickets/task/${taskId}`);
    return response.data;
  },
};

