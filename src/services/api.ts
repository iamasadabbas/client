import axios, { AxiosError, AxiosInstance } from 'axios';
import { API_BASE_URL } from '../constants';
import { tokenStorage } from '../utils/token';
import { ApiResponse } from '../types';

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add token
api.interceptors.request.use(
  (config) => {
    const token = tokenStorage.get();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiResponse<null>>) => {
    // A failed login also returns 401; let the login page show that error
    const isLoginRequest = error.config?.url === '/auth/login';
    if (error.response?.status === 401 && !isLoginRequest) {
      // Session is missing or expired - clear the token and go to login
      tokenStorage.remove();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;

