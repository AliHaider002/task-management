'use client';

import { Task } from '../utils/types';
import { Card } from '@/components/ui/card';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
}

export function TaskCard({ task, onEdit }: TaskCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className={`mb-3 ${isDragging ? 'opacity-50' : ''}`}>
      <Card className='p-4 cursor-pointer hover:shadow-md transition-shadow bg-background border-border' onClick={() => onEdit(task)}>
        <h3 className='font-semibold text-foreground mb-2 line-clamp-2'>{task.title}</h3>
        <p className='text-sm text-muted-foreground mb-3 line-clamp-2'>{task.description}</p>

        {/* Priority Badge */}
        {task.priority && (
          <div className='mb-2'>
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium ${
                task.priority === 'high'
                  ? 'bg-red-100 text-red-700'
                  : task.priority === 'medium'
                  ? 'bg-yellow-100 text-yellow-700'
                  : 'bg-green-100 text-green-700'
              }`}
            >
              {task.priority}
            </span>
          </div>
        )}

        {/* Due Date */}
        {task.dueDate && <div className='text-xs text-muted-foreground'>Due: {new Date(task.dueDate).toLocaleDateString()}</div>}
      </Card>
    </div>
  );
}
