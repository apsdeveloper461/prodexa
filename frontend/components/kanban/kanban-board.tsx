"use client";

import { useEffect } from "react";
import { useProject } from "@/contexts/project-context";
import { Task } from "@/lib/types";
import { ModuleAccordion } from "./module-accordion";
import { TaskCard } from "./task-card";
import { CreateModuleModal } from "@/components/modals/create-module-modal";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  FolderOpen,
  Calendar,
  CheckCircle,
  AlertTriangle,
  Plus,
  Clock,
  PlayCircle,
} from "lucide-react";

interface KanbanBoardProps {
  projectId: string;
}

export function KanbanBoard({ projectId }: KanbanBoardProps) {
  const { projects, timerState } = useProject();

  const project = projects.find((p) => p.id === projectId);

  if (!project) {
    return (
      <div className="flex items-center justify-center h-96">
        <p className="text-muted-foreground">Project not found</p>
      </div>
    );
  }

  // Get all tasks from all modules
  const allTasks = project.modules.flatMap((module) => module.tasks);

  // Group tasks by status
  const backlogTasks = allTasks.filter((task) => task.status === "backlog");
  const todayTasks = allTasks.filter((task) => task.status === "today");
  const completedTasks = allTasks.filter((task) => task.status === "completed");
  const missingTasks = allTasks.filter((task) => task.status === "missing");

  // Get active timer task
  const activeTask = timerState.taskId
    ? allTasks.find((task) => task.id === timerState.taskId)
    : null;

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const formatTimerTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, "0")}:${secs
        .toString()
        .padStart(2, "0")}`;
    }
    return `${minutes}:${secs.toString().padStart(2, "0")}`;
  };

  const KanbanColumn = ({
    title,
    icon: Icon,
    tasks,
    color,
    description,
  }: {
    title: string;
    icon: any;
    tasks: Task[];
    color: string;
    description?: string;
  }) => (
    <Card className="glass flex-1 min-w-[280px] md:min-w-[320px]">
      <div className="p-3 md:p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon className={`w-4 h-4 md:w-5 md:h-5 ${color}`} />
            <h3 className="font-semibold text-sm md:text-base">{title}</h3>
            <Badge variant="secondary" className="text-xs">
              {tasks.length}
            </Badge>
          </div>
          {tasks.length > 0 && (
            <Badge variant="outline" className="text-xs">
              {formatTime(
                tasks.reduce((sum, task) => sum + task.actualTime, 0)
              )}
            </Badge>
          )}
        </div>
        {description && (
          <p className="text-xs md:text-sm text-muted-foreground mt-1">
            {description}
          </p>
        )}
      </div>

      <div className="p-3 md:p-4 space-y-2 md:space-y-3 max-h-[300px] md:max-h-96 overflow-y-auto scrollbar-thin">
        {tasks.length === 0 ? (
          <div className="text-center py-6 md:py-8 text-muted-foreground">
            <Icon
              className={`w-6 h-6 md:w-8 md:h-8 mx-auto mb-2 opacity-50 ${color}`}
            />
            <p className="text-xs md:text-sm">No tasks here</p>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard key={task.id} task={task} showMoveActions={true} />
          ))
        )}
      </div>
    </Card>
  );

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Project Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1
            className="text-xl md:text-2xl font-bold"
            style={{ color: project.color }}
          >
            {project.name}
          </h1>
          <p className="text-sm md:text-base text-muted-foreground">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 md:gap-3">
          {project.type === "client" && (
            <Badge variant="outline" className="text-xs">
              Client: {project.clientName}
            </Badge>
          )}
          <Badge variant="outline" className="text-xs">
            {project.completedTasks}/{project.totalTasks} tasks
          </Badge>
          <Badge variant="outline" className="text-xs">
            {formatTime(project.totalTime)} logged
          </Badge>
        </div>
      </div>

      {/* Active Timer Display */}
      {timerState.isRunning && activeTask && (
        <Card className="glass p-3 md:p-4 border-2 border-primary">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center space-x-3">
              <PlayCircle className="w-5 h-5 md:w-6 md:h-6 text-primary animate-pulse" />
              <div>
                <h3 className="font-medium text-sm md:text-base">
                  Currently Working On
                </h3>
                <p className="text-xs md:text-sm text-muted-foreground">
                  {activeTask.title}
                </p>
              </div>
            </div>
            <div className="text-left md:text-right">
              <div className="text-xl md:text-2xl font-mono font-bold text-primary">
                {formatTimerTime(timerState.elapsedTime)}
              </div>
              <div className="text-xs text-muted-foreground">
                Estimated: {formatTime(activeTask.estimatedTime)}
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Kanban Board */}
      <div className="flex gap-3 md:gap-6 overflow-x-auto pb-4">
        {/* Backlog Column */}
        <Card className="glass flex-1 min-w-[280px] md:min-w-[320px]">
          <div className="p-3 md:p-4 border-b border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <FolderOpen className="w-4 h-4 md:w-5 md:h-5 text-gray-600" />
                <h3 className="font-semibold text-sm md:text-base">Backlog</h3>
                <Badge variant="secondary" className="text-xs">
                  {project.modules.length}
                </Badge>
              </div>
              <CreateModuleModal projectId={projectId}>
                <Button size="sm" variant="outline" className="text-xs">
                  <Plus className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
                  <span className="hidden md:inline">Module</span>
                </Button>
              </CreateModuleModal>
            </div>
            <p className="text-xs md:text-sm text-muted-foreground mt-1">
              Organize tasks by modules
            </p>
          </div>

          <div className="p-3 md:p-4 space-y-2 md:space-y-3 max-h-[300px] md:max-h-96 overflow-y-auto scrollbar-thin">
            {project.modules.length === 0 ? (
              <div className="text-center py-6 md:py-8 text-muted-foreground">
                <FolderOpen className="w-6 h-6 md:w-8 md:h-8 mx-auto mb-2 opacity-50" />
                <p className="text-xs md:text-sm">No modules yet</p>
                <CreateModuleModal projectId={projectId}>
                  <Button size="sm" variant="outline" className="mt-2 text-xs">
                    <Plus className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
                    Create First Module
                  </Button>
                </CreateModuleModal>
              </div>
            ) : (
              project.modules.map((module) => {
                const moduleTasks = module.tasks.filter(
                  (task) => task.status === "backlog"
                );
                return (
                  <ModuleAccordion
                    key={module.id}
                    module={module}
                    tasks={moduleTasks}
                  />
                );
              })
            )}
          </div>
        </Card>

        {/* Today Tasks Column */}
        <KanbanColumn
          title="Today Tasks"
          icon={Calendar}
          tasks={todayTasks}
          color="text-blue-600"
          description="Tasks scheduled for today"
        />

        {/* Completed Tasks Column */}
        <KanbanColumn
          title="Completed"
          icon={CheckCircle}
          tasks={completedTasks}
          color="text-green-600"
          description="Finished tasks"
        />

        {/* Missing Tasks Column */}
        <KanbanColumn
          title="Missing"
          icon={AlertTriangle}
          tasks={missingTasks}
          color="text-red-600"
          description="Overdue or missed tasks"
        />
      </div>

      {/* Project Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        <Card className="glass p-3 md:p-4">
          <div className="flex items-center space-x-2">
            <FolderOpen className="w-4 h-4 md:w-5 md:h-5 text-gray-600" />
            <div>
              <p className="text-xs md:text-sm text-muted-foreground">
                Modules
              </p>
              <p className="text-lg md:text-2xl font-bold">
                {project.modules.length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="glass p-3 md:p-4">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 md:w-5 md:h-5 text-blue-600" />
            <div>
              <p className="text-xs md:text-sm text-muted-foreground">Today</p>
              <p className="text-lg md:text-2xl font-bold">
                {todayTasks.length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="glass p-3 md:p-4">
          <div className="flex items-center space-x-2">
            <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-green-600" />
            <div>
              <p className="text-xs md:text-sm text-muted-foreground">
                Completed
              </p>
              <p className="text-lg md:text-2xl font-bold">
                {completedTasks.length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="glass p-3 md:p-4">
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 md:w-5 md:h-5 text-primary" />
            <div>
              <p className="text-xs md:text-sm text-muted-foreground">
                Time Logged
              </p>
              <p className="text-lg md:text-2xl font-bold">
                {formatTime(project.totalTime)}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
