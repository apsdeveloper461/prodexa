"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Project, Module, Task, TimerState } from "@/lib/types";

interface ProjectContextType {
  projects: Project[];
  selectedProject: Project | null;
  timerState: TimerState;
  createProject: (
    project: Omit<
      Project,
      | "id"
      | "createdAt"
      | "updatedAt"
      | "modules"
      | "progress"
      | "totalTime"
      | "totalTasks"
      | "completedTasks"
    >
  ) => void;
  selectProject: (projectId: string) => void;
  updateProject: (projectId: string, updates: Partial<Project>) => void;
  deleteProject: (projectId: string) => void;
  createModule: (
    projectId: string,
    module: Omit<
      Module,
      "id" | "createdAt" | "updatedAt" | "totalTime" | "tasks"
    >
  ) => void;
  updateModule: (moduleId: string, updates: Partial<Module>) => void;
  deleteModule: (moduleId: string) => void;
  createTask: (
    moduleId: string,
    task: Omit<
      Task,
      "id" | "createdAt" | "updatedAt" | "actualTime" | "isActive"
    >
  ) => void;
  updateTask: (taskId: string, updates: Partial<Task>) => void;
  deleteTask: (taskId: string) => void;
  moveTaskToToday: (taskId: string) => void;
  moveTaskToCompleted: (taskId: string) => void;
  moveTaskToMissing: (taskId: string) => void;
  moveTaskToBacklog: (taskId: string) => void;
  startTimer: (taskId: string) => void;
  stopTimer: () => void;
  scheduleTask: (taskId: string, date: Date) => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const useProject = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error("useProject must be used within a ProjectProvider");
  }
  return context;
};

// Dummy data
const initialProjects: Project[] = [
  {
    id: "1",
    name: "E-commerce Platform",
    description: "Building a modern e-commerce platform with React and Node.js",
    type: "client",
    clientName: "TechCorp Inc.",
    clientEmail: "contact@techcorp.com",
    color: "#3b82f6",
    progress: 65,
    totalTime: 2400, // 40 hours
    totalTasks: 15,
    completedTasks: 8,
    dueDate: new Date("2025-09-30"),
    status: "active",
    priority: "high",
    modules: [
      {
        id: "m1",
        projectId: "1",
        name: "Authentication System",
        description: "User login, registration, and password management",
        totalTime: 480, // 8 hours
        tasks: [
          {
            id: "t1",
            moduleId: "m1",
            projectId: "1",
            title: "Design login page",
            description: "Create responsive login form with validation",
            estimatedTime: 120,
            actualTime: 0,
            status: "backlog",
            priority: "high",
            isActive: false,
            createdAt: new Date("2025-09-01"),
            updatedAt: new Date("2025-09-01"),
          },
          {
            id: "t2",
            moduleId: "m1",
            projectId: "1",
            title: "Implement JWT authentication",
            description: "Setup JWT tokens for secure authentication",
            estimatedTime: 180,
            actualTime: 0,
            status: "today",
            priority: "high",
            scheduledDate: new Date(),
            isActive: false,
            createdAt: new Date("2025-09-02"),
            updatedAt: new Date("2025-09-02"),
          },
          {
            id: "t3",
            moduleId: "m1",
            projectId: "1",
            title: "Password reset functionality",
            description: "Email-based password reset system",
            estimatedTime: 90,
            actualTime: 85,
            status: "completed",
            priority: "medium",
            completedAt: new Date("2025-09-05"),
            isActive: false,
            createdAt: new Date("2025-09-03"),
            updatedAt: new Date("2025-09-05"),
          },
        ],
        createdAt: new Date("2025-09-01"),
        updatedAt: new Date("2025-09-05"),
      },
      {
        id: "m2",
        projectId: "1",
        name: "Product Management",
        description: "Product catalog, inventory, and pricing",
        totalTime: 720, // 12 hours
        tasks: [
          {
            id: "t4",
            moduleId: "m2",
            projectId: "1",
            title: "Product listing page",
            description: "Display products with filters and search",
            estimatedTime: 240,
            actualTime: 0,
            status: "backlog",
            priority: "medium",
            isActive: false,
            createdAt: new Date("2025-09-04"),
            updatedAt: new Date("2025-09-04"),
          },
          {
            id: "t5",
            moduleId: "m2",
            projectId: "1",
            title: "Shopping cart functionality",
            description: "Add to cart, remove items, calculate totals",
            estimatedTime: 180,
            actualTime: 0,
            status: "missing",
            priority: "high",
            scheduledDate: new Date("2025-09-05"),
            isActive: false,
            createdAt: new Date("2025-09-04"),
            updatedAt: new Date("2025-09-05"),
          },
        ],
        createdAt: new Date("2025-09-04"),
        updatedAt: new Date("2025-09-04"),
      },
    ],
    createdAt: new Date("2025-09-01"),
    updatedAt: new Date("2025-09-05"),
  },
  {
    id: "2",
    name: "Personal Portfolio",
    description: "My personal portfolio website",
    type: "personal",
    color: "#10b981",
    progress: 30,
    totalTime: 600, // 10 hours
    totalTasks: 8,
    completedTasks: 2,
    dueDate: new Date("2025-10-15"),
    status: "active",
    priority: "medium",
    modules: [
      {
        id: "m3",
        projectId: "2",
        name: "Homepage Design",
        description: "Create an attractive homepage with hero section",
        totalTime: 300, // 5 hours
        tasks: [
          {
            id: "t6",
            moduleId: "m3",
            projectId: "2",
            title: "Hero section design",
            description: "Create hero section with animations",
            estimatedTime: 120,
            actualTime: 0,
            status: "backlog",
            priority: "high",
            isActive: false,
            createdAt: new Date("2025-09-03"),
            updatedAt: new Date("2025-09-03"),
          },
          {
            id: "t7",
            moduleId: "m3",
            projectId: "2",
            title: "About section",
            description: "Personal information and skills showcase",
            estimatedTime: 90,
            actualTime: 95,
            status: "completed",
            priority: "medium",
            completedAt: new Date("2025-09-04"),
            isActive: false,
            createdAt: new Date("2025-09-03"),
            updatedAt: new Date("2025-09-04"),
          },
        ],
        createdAt: new Date("2025-09-03"),
        updatedAt: new Date("2025-09-04"),
      },
    ],
    createdAt: new Date("2025-09-03"),
    updatedAt: new Date("2025-09-04"),
  },
];

export const ProjectProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [timerState, setTimerState] = useState<TimerState>({
    isRunning: false,
    taskId: null,
    startTime: null,
    elapsedTime: 0,
  });

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (timerState.isRunning && timerState.startTime) {
      interval = setInterval(() => {
        const now = new Date();
        const elapsed = Math.floor(
          (now.getTime() - timerState.startTime!.getTime()) / 1000
        );
        setTimerState((prev) => ({ ...prev, elapsedTime: elapsed }));
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerState.isRunning, timerState.startTime]);

  // Auto-move overdue tasks to missing
  useEffect(() => {
    const now = new Date();
    now.setHours(23, 59, 59, 999); // End of today

    setProjects((prev) =>
      prev.map((project) => ({
        ...project,
        modules: project.modules.map((module) => ({
          ...module,
          tasks: module.tasks.map((task) => {
            if (
              task.status === "today" &&
              task.scheduledDate &&
              task.scheduledDate < now
            ) {
              return { ...task, status: "missing" as const };
            }
            return task;
          }),
        })),
      }))
    );
  }, []);

  const generateId = () => Math.random().toString(36).substr(2, 9);

  const calculateProjectStats = (project: Project) => {
    const allTasks = project.modules.flatMap((m) => m.tasks);
    const completedTasks = allTasks.filter(
      (t) => t.status === "completed"
    ).length;
    const totalTime = project.modules.reduce(
      (sum, module) =>
        sum +
        module.tasks.reduce(
          (moduleSum, task) => moduleSum + task.actualTime,
          0
        ),
      0
    );
    const progress =
      allTasks.length > 0
        ? Math.round((completedTasks / allTasks.length) * 100)
        : 0;

    return {
      totalTasks: allTasks.length,
      completedTasks,
      totalTime,
      progress,
    };
  };

  const updateProjectStats = (projectId: string) => {
    setProjects((prev) =>
      prev.map((project) => {
        if (project.id === projectId) {
          const stats = calculateProjectStats(project);
          return { ...project, ...stats };
        }
        return project;
      })
    );
  };

  const createProject = (
    projectData: Omit<
      Project,
      | "id"
      | "createdAt"
      | "updatedAt"
      | "modules"
      | "progress"
      | "totalTime"
      | "totalTasks"
      | "completedTasks"
    >
  ) => {
    const newProject: Project = {
      ...projectData,
      id: generateId(),
      modules: [],
      progress: 0,
      totalTime: 0,
      totalTasks: 0,
      completedTasks: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setProjects((prev) => [...prev, newProject]);
  };

  const selectProject = (projectId: string) => {
    const project = projects.find((p) => p.id === projectId);
    setSelectedProject(project || null);
  };

  const updateProject = (projectId: string, updates: Partial<Project>) => {
    setProjects((prev) =>
      prev.map((project) =>
        project.id === projectId
          ? { ...project, ...updates, updatedAt: new Date() }
          : project
      )
    );
  };

  const deleteProject = (projectId: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== projectId));
    if (selectedProject?.id === projectId) {
      setSelectedProject(null);
    }
  };

  const createModule = (
    projectId: string,
    moduleData: Omit<
      Module,
      "id" | "createdAt" | "updatedAt" | "totalTime" | "tasks"
    >
  ) => {
    const newModule: Module = {
      ...moduleData,
      id: generateId(),
      tasks: [],
      totalTime: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setProjects((prev) =>
      prev.map((project) =>
        project.id === projectId
          ? {
              ...project,
              modules: [...project.modules, newModule],
              updatedAt: new Date(),
            }
          : project
      )
    );
  };

  const updateModule = (moduleId: string, updates: Partial<Module>) => {
    setProjects((prev) =>
      prev.map((project) => ({
        ...project,
        modules: project.modules.map((module) =>
          module.id === moduleId
            ? { ...module, ...updates, updatedAt: new Date() }
            : module
        ),
      }))
    );
  };

  const deleteModule = (moduleId: string) => {
    setProjects((prev) =>
      prev.map((project) => ({
        ...project,
        modules: project.modules.filter((m) => m.id !== moduleId),
      }))
    );
  };

  const createTask = (
    moduleId: string,
    taskData: Omit<
      Task,
      "id" | "createdAt" | "updatedAt" | "actualTime" | "isActive"
    >
  ) => {
    const newTask: Task = {
      ...taskData,
      id: generateId(),
      actualTime: 0,
      isActive: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setProjects((prev) =>
      prev.map((project) => ({
        ...project,
        modules: project.modules.map((module) =>
          module.id === moduleId
            ? {
                ...module,
                tasks: [...module.tasks, newTask],
                updatedAt: new Date(),
              }
            : module
        ),
      }))
    );

    // Update project stats
    const projectId = taskData.projectId;
    setTimeout(() => updateProjectStats(projectId), 0);
  };

  const updateTask = (taskId: string, updates: Partial<Task>) => {
    setProjects((prev) =>
      prev.map((project) => ({
        ...project,
        modules: project.modules.map((module) => ({
          ...module,
          tasks: module.tasks.map((task) =>
            task.id === taskId
              ? { ...task, ...updates, updatedAt: new Date() }
              : task
          ),
        })),
      }))
    );

    // Update project stats
    const task = projects
      .flatMap((p) => p.modules)
      .flatMap((m) => m.tasks)
      .find((t) => t.id === taskId);
    if (task) {
      setTimeout(() => updateProjectStats(task.projectId), 0);
    }
  };

  const deleteTask = (taskId: string) => {
    const task = projects
      .flatMap((p) => p.modules)
      .flatMap((m) => m.tasks)
      .find((t) => t.id === taskId);

    setProjects((prev) =>
      prev.map((project) => ({
        ...project,
        modules: project.modules.map((module) => ({
          ...module,
          tasks: module.tasks.filter((t) => t.id !== taskId),
        })),
      }))
    );

    // Update project stats
    if (task) {
      setTimeout(() => updateProjectStats(task.projectId), 0);
    }
  };

  const moveTaskToToday = (taskId: string) => {
    updateTask(taskId, { status: "today", scheduledDate: new Date() });
  };

  const moveTaskToCompleted = (taskId: string) => {
    updateTask(taskId, {
      status: "completed",
      completedAt: new Date(),
      isActive: false,
    });

    // Stop timer if this task is active
    if (timerState.taskId === taskId) {
      stopTimer();
    }
  };

  const moveTaskToMissing = (taskId: string) => {
    updateTask(taskId, { status: "missing", isActive: false });

    // Stop timer if this task is active
    if (timerState.taskId === taskId) {
      stopTimer();
    }
  };

  const moveTaskToBacklog = (taskId: string) => {
    updateTask(taskId, {
      status: "backlog",
      scheduledDate: undefined,
      isActive: false,
    });

    // Stop timer if this task is active
    if (timerState.taskId === taskId) {
      stopTimer();
    }
  };

  const startTimer = (taskId: string) => {
    // Stop any existing timer
    if (timerState.isRunning) {
      stopTimer();
    }

    setTimerState({
      isRunning: true,
      taskId,
      startTime: new Date(),
      elapsedTime: 0,
    });

    updateTask(taskId, { isActive: true, startTime: new Date() });
  };

  const stopTimer = () => {
    if (timerState.taskId && timerState.elapsedTime > 0) {
      const additionalMinutes = Math.ceil(timerState.elapsedTime / 60);

      // Update task with actual time
      const task = projects
        .flatMap((p) => p.modules)
        .flatMap((m) => m.tasks)
        .find((t) => t.id === timerState.taskId);
      if (task) {
        updateTask(timerState.taskId, {
          actualTime: task.actualTime + additionalMinutes,
          isActive: false,
        });
      }
    }

    setTimerState({
      isRunning: false,
      taskId: null,
      startTime: null,
      elapsedTime: 0,
    });
  };

  const scheduleTask = (taskId: string, date: Date) => {
    updateTask(taskId, {
      scheduledDate: date,
      status: "today", // Move to today when scheduled
    });
  };

  const value: ProjectContextType = {
    projects,
    selectedProject,
    timerState,
    createProject,
    selectProject,
    updateProject,
    deleteProject,
    createModule,
    updateModule,
    deleteModule,
    createTask,
    updateTask,
    deleteTask,
    moveTaskToToday,
    moveTaskToCompleted,
    moveTaskToMissing,
    moveTaskToBacklog,
    startTimer,
    stopTimer,
    scheduleTask,
  };

  return (
    <ProjectContext.Provider value={value}>{children}</ProjectContext.Provider>
  );
};
