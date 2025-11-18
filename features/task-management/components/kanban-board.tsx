'use client';

import { useEffect, useState, useCallback } from 'react';
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Task, TaskStatus } from '../utils/types';
import { KanbanColumn } from './kanban-column';
import { TaskDialog } from './task-dialog';
import { useToast } from '@/hooks/use-toast';

interface KanbanBoardProps {
  initialTasks: Task[];
}

const STATUSES: TaskStatus[] = [
  { id: 'todo', title: 'To Do', tasks: [] },
  { id: 'progress', title: 'In Progress', tasks: [] },
  { id: 'review', title: 'Review', tasks: [] },
  { id: 'done', title: 'Done', tasks: [] },
];

export function KanbanBoard({ initialTasks }: KanbanBoardProps) {
  const [columns, setColumns] = useState<TaskStatus[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [currentColumn, setCurrentColumn] = useState<string>('todo');
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const { toast } = useToast();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  // Initialize columns
  useEffect(() => {
    const groupedTasks = STATUSES.map((status) => ({
      ...status,
      tasks: initialTasks.filter((task) => task.status === status.id),
    }));
    setColumns(groupedTasks);
  }, [initialTasks]);

  // Handle drag start
  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const task = columns.flatMap((col) => col.tasks).find((t) => t.id === active.id);
    setActiveTask(task || null);
  };

  // Handle drag end
  const handleDragEnd = useCallback(
    async (event: DragEndEvent) => {
      const { active, over } = event;
      setActiveTask(null);

      if (!over) return;

      const taskId = active.id as string;
      const newStatus = over.id as string;

      // Find the task being moved
      const draggedTask = columns.flatMap((col) => col.tasks).find((t) => t.id === taskId);
      if (!draggedTask || draggedTask.status === newStatus) return;

      // Update local state optimistically
      const newColumns = columns.map((col) => ({
        ...col,
        tasks: col.tasks.filter((t) => t.id !== taskId),
      }));

      const updatedTask = { ...draggedTask, status: newStatus as any };
      const destCol = newColumns.find((col) => col.id === newStatus);
      if (destCol) {
        destCol.tasks.push(updatedTask);
      }
      setColumns(newColumns);

      // Call API to update
      try {
        const res = await fetch(`/api/tasks/${taskId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: newStatus }),
        });

        if (!res.ok) {
          throw new Error('Failed to update task');
        }

        toast({
          title: 'Task updated',
          description: 'Task status has been changed.',
        });
      } catch (error) {
        console.error('Failed to update task:', error);
        toast({
          title: 'Error',
          description: 'Failed to update task status.',
          variant: 'destructive',
        });
        // Revert on error
        setColumns(columns);
      }
    },
    [columns, toast]
  );

  // Handle add/edit task
  const handleOpenDialog = (columnId: string) => {
    setCurrentColumn(columnId);
    setSelectedTask(null);
    setDialogOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setSelectedTask(task);
    setDialogOpen(true);
  };

  const handleSaveTask = useCallback(
    async (taskData: Partial<Task>) => {
      setIsLoading(true);
      try {
        if (selectedTask) {
          // Update existing task
          const res = await fetch(`/api/tasks/${selectedTask.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(taskData),
          });

          if (!res.ok) throw new Error('Failed to update task');

          const updatedTask = await res.json();
          setColumns((prev) =>
            prev.map((col) => ({
              ...col,
              tasks: col.tasks.map((t) => (t.id === selectedTask.id ? updatedTask : t)),
            }))
          );

          toast({
            title: 'Task updated',
            description: 'Task has been updated successfully.',
          });
        } else {
          // Create new task
          const res = await fetch('/api/tasks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              ...taskData,
              status: currentColumn,
            }),
          });

          if (!res.ok) throw new Error('Failed to create task');

          const newTask = await res.json();
          setColumns((prev) => prev.map((col) => (col.id === currentColumn ? { ...col, tasks: [...col.tasks, newTask] } : col)));

          toast({
            title: 'Task created',
            description: 'New task has been created successfully.',
          });
        }

        setDialogOpen(false);
        setSelectedTask(null);
      } catch (error) {
        console.error('Error saving task:', error);
        toast({
          title: 'Error',
          description: 'Failed to save task. Please try again.',
          variant: 'destructive',
        });
      } finally {
        setIsLoading(false);
      }
    },
    [selectedTask, currentColumn, toast]
  );

  return (
    <>
      <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <div className='flex gap-6 overflow-x-auto pb-4'>
          {columns.map((column) => (
            <KanbanColumn key={column.id} column={column} onAddTask={() => handleOpenDialog(column.id)} onEditTask={handleEditTask} />
          ))}
        </div>
        <DragOverlay>
          {activeTask ? (
            <div className='bg-white p-3 rounded-lg shadow-lg border opacity-90'>
              <h4 className='font-medium text-sm'>{activeTask.title}</h4>
              {activeTask.description && <p className='text-xs text-gray-600 mt-1'>{activeTask.description}</p>}
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      <TaskDialog
        open={dialogOpen}
        task={selectedTask}
        onClose={() => {
          setDialogOpen(false);
          setSelectedTask(null);
        }}
        onSave={handleSaveTask}
        isLoading={isLoading}
      />
    </>
  );
}
