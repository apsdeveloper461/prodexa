"use client";

import React from "react";
import { motion } from "framer-motion";
import { useProject } from "@/contexts/project-context";
import ProjectOverview from "./project-overview";
import KanbanSnapshot from "./kanban-snapshot";
import NotificationsPanel from "./notifications-panel";
import UpcomingDeadlines from "./upcoming-deadlines";
import QuickStats from "./quick-stats";
import { CreateProjectModal } from "@/components/modals/create-project-modal";
import { Button } from "@/components/ui/button";
import { Plus, ArrowRight, TrendingUp, Users, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function DashboardContent() {
  const { projects, timerState } = useProject();

  // Calculate dashboard statistics
  const totalProjects = projects.length;
  const activeProjects = projects.filter((p) => p.status === "active").length;
  const totalTasks = projects.reduce((sum, p) => sum + p.totalTasks, 0);
  const completedTasks = projects.reduce((sum, p) => sum + p.completedTasks, 0);
  const totalTimeLogged = projects.reduce((sum, p) => sum + p.totalTime, 0);

  // Active timer task
  const activeTask = timerState.taskId
    ? projects
        .flatMap((p) => p.modules)
        .flatMap((m) => m.tasks)
        .find((t) => t.id === timerState.taskId)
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

  return (
    <motion.div
      className="space-y-6"
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
    >
      {/* Welcome Section */}
      <motion.div
        className="glass p-6 rounded-2xl border border-border/50"
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0 },
        }}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
              Welcome back! 👋
            </h1>
            <p className="text-muted-foreground mt-2">
              Here's what's happening with your projects today.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="text-left sm:text-right">
              <p className="text-sm text-muted-foreground">Today</p>
              <p className="text-lg font-semibold">
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
            <CreateProjectModal>
              <Button className="glass lift w-full sm:w-auto">
                <Plus className="w-4 h-4 mr-2" />
                Create Project
              </Button>
            </CreateProjectModal>
          </div>
        </div>
      </motion.div>

      {/* Active Timer Display */}
      {timerState.isRunning && activeTask && (
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
        >
          <Card className="glass p-4 border-2 border-primary bg-primary/5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                <div>
                  <h3 className="font-medium">Currently Working On</h3>
                  <p className="text-sm text-muted-foreground">
                    {activeTask.title}
                  </p>
                </div>
              </div>
              <div className="text-left sm:text-right">
                <div className="text-2xl font-mono font-bold text-primary">
                  {formatTimerTime(timerState.elapsedTime)}
                </div>
                <div className="text-xs text-muted-foreground">
                  Estimated: {formatTime(activeTask.estimatedTime)}
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Dashboard Statistics */}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0 },
        }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="glass p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Projects</p>
                <p className="text-2xl font-bold">{totalProjects}</p>
              </div>
            </div>
          </Card>

          <Card className="glass p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Projects</p>
                <p className="text-2xl font-bold">{activeProjects}</p>
              </div>
            </div>
          </Card>

          <Card className="glass p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Task Progress</p>
                <p className="text-2xl font-bold">
                  {completedTasks}/{totalTasks}
                </p>
              </div>
            </div>
          </Card>

          <Card className="glass p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Time Logged</p>
                <p className="text-2xl font-bold">
                  {formatTime(totalTimeLogged)}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </motion.div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Column - Main Content */}
        <div className="xl:col-span-2 space-y-6">
          <ProjectOverview />
          <KanbanSnapshot />
        </div>

        {/* Right Column - Sidebar Widgets */}
        <div className="space-y-6">
          <UpcomingDeadlines />
          <NotificationsPanel />
        </div>
      </div>

      {/* Quick Actions */}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0 },
        }}
      >
        <Card className="glass p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold">Ready to get started?</h3>
              <p className="text-muted-foreground">
                {totalProjects === 0
                  ? "Create your first project to begin tracking your work."
                  : "Continue working on your active projects or start something new."}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              {totalProjects > 0 && (
                <Link href="/kanban">
                  <Button variant="outline" className="w-full sm:w-auto">
                    Open Kanban
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              )}
              <CreateProjectModal>
                <Button className="w-full sm:w-auto">
                  <Plus className="w-4 h-4 mr-2" />
                  New Project
                </Button>
              </CreateProjectModal>
            </div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
