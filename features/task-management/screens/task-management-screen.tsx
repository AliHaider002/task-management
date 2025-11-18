import React from 'react';
import { KanbanBoard } from '../components/kanban-board';
import { Task } from '../utils/types';

// Sample data for demonstration
const sampleTasks: Task[] = [
  {
    id: '1',
    title: 'Design Homepage',
    description: 'Create wireframes and mockups for the new homepage design',
    status: 'todo',
    priority: 'high',
    dueDate: '2024-12-01',
  },
  {
    id: '2',
    title: 'Implement Authentication',
    description: 'Set up user login and registration functionality',
    status: 'progress',
    priority: 'medium',
  },
  {
    id: '3',
    title: 'Code Review',
    description: 'Review pull request for the new feature implementation',
    status: 'review',
    priority: 'low',
  },
  {
    id: '4',
    title: 'Deploy to Production',
    description: 'Deploy the latest changes to the production environment',
    status: 'done',
    priority: 'high',
  },
];

const TaskManagementScreen = () => {
  return (
    <div className='p-6'>
      <div className='mb-6'>
        <h1 className='text-3xl font-bold text-gray-900'>Task Management</h1>
        <p className='text-gray-600 mt-2'>Organize and track your team's tasks</p>
      </div>
      <KanbanBoard initialTasks={sampleTasks} />
    </div>
  );
};

export default TaskManagementScreen;
