export interface Assignee {
  id: string;
  name: string;
  avatar_url: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'progress' | 'review' | 'done';
  priority?: 'low' | 'medium' | 'high';
  dueDate?: string;
  assignees?: Assignee[];
}

export interface TaskStatus {
  id: string;
  title: string;
  tasks: Task[];
}
