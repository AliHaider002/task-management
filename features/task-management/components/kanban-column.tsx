'use client';

import { Task, TaskStatus } from '../utils/types';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { TaskCard } from './task-card';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

interface KanbanColumnProps {
  column: TaskStatus;
  onAddTask: () => void;
  onEditTask: (task: Task) => void;
}

const columnColors: Record<string, { bg: string; badge: string }> = {
  todo: { bg: 'bg-slate-50', badge: 'bg-slate-200 text-slate-700' },
  progress: { bg: 'bg-blue-50', badge: 'bg-blue-200 text-blue-700' },
  review: { bg: 'bg-amber-50', badge: 'bg-amber-200 text-amber-700' },
  done: { bg: 'bg-green-50', badge: 'bg-green-200 text-green-700' },
};

export function KanbanColumn({ column, onAddTask, onEditTask }: KanbanColumnProps) {
  const colors = columnColors[column.id] || columnColors.todo;
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  const taskIds = column.tasks.map((task) => task.id);

  return (
    <div className='flex-shrink-0 w-80'>
      <div className='mb-4 flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <h2 className='font-semibold text-foreground text-lg'>{column.title}</h2>
          <span className={`px-2.5 py-1 rounded-full text-sm font-medium ${colors.badge}`}>{column.tasks.length}</span>
        </div>
      </div>

      <div ref={setNodeRef} className={`rounded-lg p-3 min-h-96 transition-colors ${isOver ? 'bg-muted' : colors.bg}`}>
        <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
          {column.tasks.map((task) => (
            <TaskCard key={task.id} task={task} onEdit={onEditTask} />
          ))}
        </SortableContext>

        {column.tasks.length === 0 && !isOver && (
          <div className='flex flex-col items-center justify-center h-96 text-muted-foreground'>
            <p className='text-sm'>No tasks yet</p>
          </div>
        )}
      </div>

      <Button variant='outline' className='w-full mt-3 gap-2' onClick={onAddTask}>
        <Plus className='h-4 w-4' />
        Add task
      </Button>
    </div>
  );
}
