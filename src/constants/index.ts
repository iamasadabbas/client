export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  PROJECTS: '/projects',
  PROJECT_DETAIL: '/projects/:id',
  TASKS: '/tasks',
  TASK_DETAIL: '/tasks/:id',
  TICKETS: '/tickets',
  TICKET_DETAIL: '/tickets/:id',
  USERS: '/users',
  USER_DETAIL: '/users/:id',
  ANALYTICS: '/analytics',
  PROFILE: '/profile',
} as const;

export const USER_ROLES = {
  ADMIN: 'admin',
  MODERATOR: 'moderator',
  USER: 'user',
} as const;

export const TASK_STATUS = {
  OPEN: 'open',
  IN_PROGRESS: 'in-progress',
  RESOLVED: 'resolved',
} as const;

export const TASK_PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
} as const;

export const PROJECT_STATUS = {
  ACTIVE: 'active',
  COMPLETED: 'completed',
} as const;

export const TICKET_STATUS = {
  PENDING: 'pending',
  VERIFIED: 'verified',
  REJECTED: 'rejected',
} as const;

export const STATUS_COLORS = {
  [TASK_STATUS.OPEN]: 'default',
  [TASK_STATUS.IN_PROGRESS]: 'warning',
  [TASK_STATUS.RESOLVED]: 'success',
  [PROJECT_STATUS.ACTIVE]: 'info',
  [PROJECT_STATUS.COMPLETED]: 'success',
  [TICKET_STATUS.PENDING]: 'warning',
  [TICKET_STATUS.VERIFIED]: 'success',
  [TICKET_STATUS.REJECTED]: 'error',
} as const;

export const PRIORITY_COLORS = {
  [TASK_PRIORITY.LOW]: 'success',
  [TASK_PRIORITY.MEDIUM]: 'warning',
  [TASK_PRIORITY.HIGH]: 'error',
} as const;

