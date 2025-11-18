'use client';

import { useState, useEffect } from 'react';
import { Task, Assignee } from '../utils/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';

interface TaskDialogProps {
  open: boolean;
  task: Task | null;
  onClose: () => void;
  onSave: (task: Partial<Task>) => Promise<void>;
  isLoading?: boolean;
}

export function TaskDialog({ open, task, onClose, onSave, isLoading }: TaskDialogProps) {
  const [formData, setFormData] = useState<Partial<Task>>({
    title: '',
    description: '',
    assignees: [],
  });
  const [allAssignees, setAllAssignees] = useState<Assignee[]>([]);
  const [selectedAssignees, setSelectedAssignees] = useState<string[]>([]);

  // Fetch assignees
  useEffect(() => {
    const fetchAssignees = async () => {
      try {
        const res = await fetch('/api/assignees');
        const data = await res.json();
        setAllAssignees(data);
      } catch (error) {
        console.error('Failed to fetch assignees:', error);
      }
    };

    fetchAssignees();
  }, []);

  // Update form when task changes
  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description,
      });
      setSelectedAssignees(task.assignees?.map((a) => a.id) || []);
    } else {
      setFormData({ title: '', description: '', assignees: [] });
      setSelectedAssignees([]);
    }
  }, [task, open]);

  const handleSave = async () => {
    const assigneeObjects = allAssignees.filter((a) => selectedAssignees.includes(a.id));
    await onSave({
      ...formData,
      assignees: assigneeObjects,
      assigneeIds: selectedAssignees,
    });
  };

  const toggleAssignee = (assigneeId: string) => {
    setSelectedAssignees((prev) => (prev.includes(assigneeId) ? prev.filter((id) => id !== assigneeId) : [...prev, assigneeId]));
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className='max-w-md'>
        <DialogHeader>
          <DialogTitle>{task ? 'Edit Task' : 'Add New Task'}</DialogTitle>
        </DialogHeader>

        <div className='space-y-4'>
          {/* Title */}
          <div>
            <Label htmlFor='title'>Task Title</Label>
            <Input
              id='title'
              placeholder='Enter task title'
              value={formData.title || ''}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className='mt-1'
            />
          </div>

          {/* Description */}
          <div>
            <Label htmlFor='description'>Description</Label>
            <Textarea
              id='description'
              placeholder='Enter task description'
              value={formData.description || ''}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className='mt-1 resize-none'
              rows={3}
            />
          </div>

          {/* Assignees */}
          <div>
            <Label>Assignees</Label>
            <ScrollArea className='h-48 border rounded-lg p-3 mt-1'>
              <div className='space-y-2'>
                {allAssignees.map((assignee) => (
                  <button
                    key={assignee.id}
                    onClick={() => toggleAssignee(assignee.id)}
                    className={`w-full flex items-center gap-3 p-2 rounded-lg transition-colors ${
                      selectedAssignees.includes(assignee.id) ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
                    }`}
                  >
                    <Avatar className='h-8 w-8'>
                      <AvatarImage src={assignee.avatar_url || '/placeholder.svg'} alt={assignee.name} />
                      <AvatarFallback>
                        {assignee.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </AvatarFallback>
                    </Avatar>
                    <span className='flex-1 text-left text-sm font-medium'>{assignee.name}</span>
                    <input type='checkbox' checked={selectedAssignees.includes(assignee.id)} onChange={() => {}} className='h-4 w-4' />
                  </button>
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>

        <DialogFooter>
          <Button variant='outline' onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={isLoading || !formData.title?.trim()}>
            {isLoading ? 'Saving...' : 'Save Task'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
