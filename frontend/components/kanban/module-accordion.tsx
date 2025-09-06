'use client';

import { useState } from 'react';
import { Module, Task } from '@/lib/types';
import { useProject } from '@/contexts/project-context';
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TaskCard } from './task-card';
import { CreateTaskModal } from '@/components/modals/create-task-modal';
import { 
  Plus, 
  Clock, 
  CheckCircle, 
  Calendar,
  MoreVertical,
  Edit,
  Trash2,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface ModuleAccordionProps {
  module: Module;
  tasks: Task[];
}

export function ModuleAccordion({ module, tasks }: ModuleAccordionProps) {
  const { deleteModule, updateModule } = useProject();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(module.name);

  const completedTasks = tasks.filter(task => task.status === 'completed').length;
  const totalEstimatedTime = tasks.reduce((sum, task) => sum + task.estimatedTime, 0);
  const totalActualTime = tasks.reduce((sum, task) => sum + task.actualTime, 0);

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const handleSaveEdit = () => {
    if (editName.trim() && editName !== module.name) {
      updateModule(module.id, { name: editName.trim() });
    }
    setIsEditing(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      setEditName(module.name);
      setIsEditing(false);
    }
  };

  return (
    <Accordion type="single" collapsible className="w-full">
      <AccordionItem value={module.id} className="glass border rounded-lg mb-3">
        <AccordionTrigger className="px-4 py-3 hover:no-underline">
          <div className="flex items-center justify-between w-full mr-4">
            <div className="flex items-center space-x-3">
              {isEditing ? (
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  onBlur={handleSaveEdit}
                  onKeyDown={handleKeyPress}
                  className="bg-transparent border-b border-primary focus:outline-none font-medium"
                  autoFocus
                />
              ) : (
                <h3 className="font-medium text-left">{module.name}</h3>
              )}
              
              <div className="flex items-center space-x-2">
                <Badge variant="secondary" className="text-xs">
                  {completedTasks}/{tasks.length} tasks
                </Badge>
                <Badge variant="outline" className="text-xs">
                  <Clock className="w-3 h-3 mr-1" />
                  {formatTime(totalActualTime)}/{formatTime(totalEstimatedTime)}
                </Badge>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              {completedTasks === tasks.length && tasks.length > 0 && (
                <CheckCircle className="w-5 h-5 text-green-500" />
              )}
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setIsEditing(true)}>
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Module
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => deleteModule(module.id)}
                    className="text-destructive"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete Module
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </AccordionTrigger>
        
        <AccordionContent className="px-4 pb-4">
          {module.description && (
            <p className="text-sm text-muted-foreground mb-4">{module.description}</p>
          )}
          
          <div className="space-y-3">
            {tasks.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Calendar className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p>No tasks in this module yet</p>
              </div>
            ) : (
              tasks.map(task => (
                <TaskCard key={task.id} task={task} />
              ))
            )}
            
            <CreateTaskModal moduleId={module.id} projectId={module.projectId}>
              <Button variant="outline" className="w-full mt-3">
                <Plus className="w-4 h-4 mr-2" />
                Add Task
              </Button>
            </CreateTaskModal>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
