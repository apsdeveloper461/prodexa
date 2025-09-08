"use client";

import { useState } from "react";
import { Task } from "@/lib/types";
import { useProject } from "@/contexts/project-context";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Play,
  Pause,
  Square,
  Clock,
  Calendar,
  MoreVertical,
  ArrowRight,
  CheckCircle,
  AlertTriangle,
  RotateCcw,
  Timer,
  Edit,
  Trash2,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface TaskCardProps {
  task: Task;
  showMoveActions?: boolean;
}

export function TaskCard({ task, showMoveActions = true }: TaskCardProps) {
  const {
    timerState,
    startTimer,
    stopTimer,
    moveTaskToToday,
    moveTaskToCompleted,
    moveTaskToMissing,
    moveTaskToBacklog,
    deleteTask,
    updateTask,
  } = useProject();

  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const isTimerActive = timerState.taskId === task.id;
  const isOvertime = task.actualTime > task.estimatedTime;
  const estimatedTimeSeconds = task.estimatedTime * 60;
  const actualTimeSeconds = task.actualTime * 60;
  const currentTimeSeconds =
    actualTimeSeconds + (isTimerActive ? timerState.elapsedTime : 0);
  const isOverCurrentTime = currentTimeSeconds > estimatedTimeSeconds;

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

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "destructive";
      case "medium":
        return "default";
      case "low":
        return "secondary";
      default:
        return "default";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-green-600";
      case "today":
        return "text-blue-600";
      case "missing":
        return "text-red-600";
      case "backlog":
        return "text-gray-600";
      default:
        return "text-gray-600";
    }
  };

  const handleTimerToggle = () => {
    if (isTimerActive) {
      stopTimer();
    } else {
      startTimer(task.id);
    }
  };

  const handleSaveEdit = () => {
    if (editTitle.trim() && editTitle !== task.title) {
      updateTask(task.id, { title: editTitle.trim() });
    }
    setIsEditing(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSaveEdit();
    } else if (e.key === "Escape") {
      setEditTitle(task.title);
      setIsEditing(false);
    }
  };

  const getMoveActions = () => {
    const actions = [];

    if (task.status !== "today") {
      actions.push({
        label: "Move to Today",
        icon: ArrowRight,
        action: () => moveTaskToToday(task.id),
      });
    }

    if (task.status !== "completed") {
      actions.push({
        label: "Mark Completed",
        icon: CheckCircle,
        action: () => moveTaskToCompleted(task.id),
      });
    }

    if (task.status !== "missing" && task.status !== "completed") {
      actions.push({
        label: "Move to Missing",
        icon: AlertTriangle,
        action: () => moveTaskToMissing(task.id),
      });
    }

    if (task.status !== "backlog") {
      actions.push({
        label: "Move to Backlog",
        icon: RotateCcw,
        action: () => moveTaskToBacklog(task.id),
      });
    }

    return actions;
  };

  return (
    <Card
      className={`p-3 md:p-4 transition-all duration-200 hover:shadow-md ${
        task.isActive ? "ring-2 ring-primary" : ""
      } ${isOverCurrentTime ? "ring-2 ring-red-500" : ""}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 space-y-2 min-w-0">
          {/* Title and Status */}
          <div className="flex items-start flex-wrap gap-2">
            {isEditing ? (
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onBlur={handleSaveEdit}
                onKeyDown={handleKeyPress}
                className="flex-1 bg-transparent border-b border-primary focus:outline-none font-medium text-sm md:text-base min-w-0"
                autoFocus
              />
            ) : (
              <h4
                className={`font-medium text-sm md:text-base flex-1 min-w-0 ${
                  task.status === "completed"
                    ? "line-through text-muted-foreground"
                    : ""
                }`}
              >
                {task.title}
              </h4>
            )}

            <Badge
              variant={getPriorityColor(task.priority)}
              className="text-xs flex-shrink-0"
            >
              {task.priority}
            </Badge>
          </div>

          {/* Description */}
          {task.description && (
            <p className="text-xs md:text-sm text-muted-foreground line-clamp-2">
              {task.description}
            </p>
          )}

          {/* Time Information */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs md:text-sm">
            <div className="flex items-center space-x-1">
              <Clock className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
              <span
                className={`${
                  isOvertime ? "text-red-500 font-medium" : ""
                } whitespace-nowrap`}
              >
                {formatTime(task.actualTime)}/{formatTime(task.estimatedTime)}
              </span>
            </div>

            {task.scheduledDate && (
              <div className="flex items-center space-x-1 text-muted-foreground">
                <Calendar className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
                <span className="whitespace-nowrap">
                  {new Date(task.scheduledDate).toLocaleDateString()}
                </span>
              </div>
            )}

            {isTimerActive && (
              <div
                className={`flex items-center space-x-1 font-mono font-medium ${
                  isOverCurrentTime ? "text-red-500" : "text-blue-600"
                }`}
              >
                <Timer className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0 animate-pulse" />
                <span className="whitespace-nowrap">
                  {formatTimerTime(timerState.elapsedTime)}
                </span>
              </div>
            )}
          </div>

          {/* Status indicator */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
            <span
              className={`text-xs font-medium ${getStatusColor(
                task.status
              )} whitespace-nowrap`}
            >
              {task.status.toUpperCase()}
            </span>
            {task.status === "completed" && task.completedAt && (
              <span className="text-xs text-muted-foreground">
                Completed {new Date(task.completedAt).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-end sm:items-center gap-1 sm:gap-2 flex-shrink-0">
          {/* Timer Controls */}
          {task.status === "today" && (
            <Button
              variant={isTimerActive ? "destructive" : "default"}
              size="sm"
              onClick={handleTimerToggle}
              className="w-8 h-8 md:w-10 md:h-10"
            >
              {isTimerActive ? (
                <Square className="w-3 h-3 md:w-4 md:h-4" />
              ) : (
                <Play className="w-3 h-3 md:w-4 md:h-4" />
              )}
            </Button>
          )}

          {/* More actions */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="w-8 h-8 md:w-10 md:h-10"
              >
                <MoreVertical className="w-3 h-3 md:w-4 md:h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="glass">
              <DropdownMenuItem onClick={() => setIsEditing(true)}>
                <Edit className="w-4 h-4 mr-2" />
                Edit Task
              </DropdownMenuItem>

              {showMoveActions && (
                <>
                  <DropdownMenuSeparator />
                  {getMoveActions().map((action, index) => (
                    <DropdownMenuItem key={index} onClick={action.action}>
                      <action.icon className="w-4 h-4 mr-2" />
                      {action.label}
                    </DropdownMenuItem>
                  ))}
                </>
              )}

              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => deleteTask(task.id)}
                className="text-destructive"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Task
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </Card>
  );
}
