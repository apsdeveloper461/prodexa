export interface Project {
  id: string;
  name: string;
  description?: string;
  type: "personal" | "client";
  clientName?: string;
  clientEmail?: string;
  color: string;
  progress: number;
  totalTime: number; // in minutes
  totalTasks: number;
  completedTasks: number;
  dueDate?: Date;
  status: "active" | "completed" | "on-hold";
  priority: "low" | "medium" | "high";
  modules: Module[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Module {
  id: string;
  projectId: string;
  name: string;
  description?: string;
  totalTime: number; // in minutes
  tasks: Task[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Task {
  id: string;
  moduleId: string;
  projectId: string;
  title: string;
  description?: string;
  estimatedTime: number; // in minutes
  actualTime: number; // in minutes
  status: "backlog" | "today" | "completed" | "missing";
  priority: "low" | "medium" | "high";
  scheduledDate?: Date;
  completedAt?: Date;
  isActive: boolean; // currently being worked on
  startTime?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: string;
}

export interface TimerState {
  isRunning: boolean;
  taskId: string | null;
  startTime: Date | null;
  elapsedTime: number; // in seconds
}
