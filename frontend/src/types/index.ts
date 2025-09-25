export interface Organization {
  id: string;
  name: string;
  slug: string;
  contactEmail: string;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'ACTIVE' | 'COMPLETED' | 'ON_HOLD' | 'CANCELLED';
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
  organization: Organization;
  organizationName: string;
  taskCount: number;
  completedTasks: number;
  completionRate: number;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'TODO' | 'IN_PROGRESS' | 'DONE' | 'CANCELLED';
  assigneeEmail: string;
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
  project: Project;
  projectName: string;
  organizationName: string;
  isOverdue: boolean;
  comments: TaskComment[];
}

export interface TaskComment {
  id: string;
  content: string;
  authorEmail: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectStatistics {
  totalTasks: number;
  completedTasks: number;
  completionRate: number;
  overdueTasks: number;
}

export interface CreateOrganizationInput {
  name: string;
  contactEmail: string;
}

export interface CreateProjectInput {
  organizationId: string;
  name: string;
  description?: string;
  status?: string;
  dueDate?: string;
}

export interface CreateTaskInput {
  projectId: string;
  title: string;
  description?: string;
  status?: string;
  assigneeEmail?: string;
  dueDate?: string;
}

export interface CreateTaskCommentInput {
  taskId: string;
  content: string;
  authorEmail: string;
}
