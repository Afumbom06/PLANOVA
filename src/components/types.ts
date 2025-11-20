export type UserRole = 'user' | 'team_member' | 'team_lead' | 'admin' | 'viewer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  teamId?: string;
  avatar?: string;
}

export interface Team {
  id: string;
  name: string;
  description: string;
  leaderId: string;
  memberIds: string[];
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
  status: 'todo' | 'in-progress' | 'done';
  category: string;
  tags: string[];
  createdAt: string;
  createdBy: string;
  subtasks?: Subtask[];
  assignedTo?: string;
  teamId?: string;
  comments?: Comment[];
}

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Comment {
  id: string;
  text: string;
  author: string;
  timestamp: string;
}

export interface ActivityLog {
  id: string;
  action: 'created' | 'edited' | 'completed' | 'assigned' | 'commented' | 'moved' | 'deleted';
  taskId: string;
  taskTitle: string;
  userId: string;
  userName: string;
  timestamp: string;
  details?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  teamId: string;
  createdAt: string;
  createdBy: string;
  memberIds: string[];
}
