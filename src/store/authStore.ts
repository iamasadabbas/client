import { create } from 'zustand';
import { User } from '../types';
import { authService } from '../services/authService';
import { tokenStorage } from '../utils/token';

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: { name: string; email: string; password: string; role?: string }) => Promise<void>;
  logout: () => void;
  fetchUser: () => Promise<void>;
  updateUser: (user: User) => void;
}

export const useAuthStore = create<AuthState>((set) => {
  // Initialize from localStorage
  const token = tokenStorage.get();

  return {
    user: null,
    token,
    isLoading: false,
    isAuthenticated: !!token,

    login: async (email: string, password: string) => {
      set({ isLoading: true });
      try {
        const response = await authService.login(email, password);
        tokenStorage.set(response.data.token);
        set({
          user: response.data.user,
          token: response.data.token,
          isAuthenticated: true,
          isLoading: false,
        });
      } catch (error) {
        set({ isLoading: false });
        throw error;
      }
    },

    register: async (data) => {
      set({ isLoading: true });
      try {
        const response = await authService.register(data);
        tokenStorage.set(response.data.token);
        set({
          user: response.data.user,
          token: response.data.token,
          isAuthenticated: true,
          isLoading: false,
        });
      } catch (error) {
        set({ isLoading: false });
        throw error;
      }
    },

    logout: () => {
      tokenStorage.remove();
      set({
        user: null,
        token: null,
        isAuthenticated: false,
      });
    },

    fetchUser: async () => {
      set({ isLoading: true });
      try {
        const response = await authService.getMe();
        set({
          user: response.data.user,
          isAuthenticated: true,
          isLoading: false,
        });
      } catch (error) {
        tokenStorage.remove();
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
        });
        throw error;
      }
    },

    updateUser: (user: User) => {
      set({ user });
    },
  };
});

