export type UserRole = 'admin' | 'moderator' | 'user';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt?: string;
}

export interface AuthResponse {
  success: boolean;
  data: {
    user: User;
    token: string;
  };
}

export interface Project {
  id: string;
  title: string;
  description?: string;
  createdBy: User | string;
  status: 'active' | 'completed';
  createdAt?: string;
  updatedAt?: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  projectId: Project | string;
  assignedTo: User | string;
  status: 'open' | 'in-progress' | 'resolved';
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Ticket {
  id: string;
  taskId: Task | string;
  resolvedBy: User | string;
  resolutionNotes: string;
  verifiedBy?: User | string;
  verificationStatus: 'pending' | 'verified' | 'rejected';
  resolvedAt: string;
  verifiedAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  count?: number;
  pagination?: {
    next?: { page: number; limit: number };
    prev?: { page: number; limit: number };
  };
  total?: number;
}

export interface AnalyticsOverview {
  projects: {
    total: number;
    active: number;
    completed: number;
  };
  tasks: {
    total: number;
    open: number;
    inProgress: number;
    resolved: number;
  };
  users: {
    total: number;
    admin: number;
    moderator: number;
    user: number;
  };
}

export interface ProjectAnalytics {
  project: {
    id: string;
    title: string;
    status: string;
  };
  tasks: {
    total: number;
    open: number;
    inProgress: number;
    resolved: number;
    completionRate: string;
  };
  teamProgress: Array<{
    userId: string;
    name: string;
    email: string;
    tasksAssigned: number;
    tasksResolved: number;
    completionRate: string;
  }>;
}

export interface UserAnalytics {
  user: User;
  tasks: {
    assigned: number;
    resolved: number;
    resolutionRate: string;
  };
  tickets: {
    resolved: number;
    verified: number;
    verificationRate: string;
  };
}

export interface ModeratorAnalytics {
  moderator: User;
  projects: {
    total: number;
    active: number;
    completed: number;
    completionRate: string;
  };
  tasks: {
    assigned: number;
    resolved: number;
    completionRate: string;
  };
  team: {
    size: number;
  };
}

export interface TicketAnalytics {
  ticketsResolvedPerUser: Array<{
    userId: string;
    userName: string;
    userEmail: string;
    ticketsResolved: number;
  }>;
  verificationStatus: {
    total: number;
    pending: number;
    verified: number;
    rejected: number;
  };
  averageResolutionTime: {
    hours: string;
    days: string;
  };
}

