"use client";

import React from "react";
import { motion } from "framer-motion";
import { useProject } from "@/contexts/project-context";
import { CreateProjectModal } from "@/components/modals/create-project-modal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Plus,
  Briefcase,
  User,
  Calendar,
  Clock,
  CheckCircle,
  AlertTriangle,
  FolderOpen,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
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

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function DashboardContent() {
  const { projects } = useProject();

  // Calculate overall statistics
  const totalProjects = projects.length;
  const activeProjects = projects.filter((p) => p.status === "active").length;
  const clientProjects = projects.filter((p) => p.type === "client").length;
  const personalProjects = projects.filter((p) => p.type === "personal").length;

  // Calculate task statistics across all projects
  const allTasks = projects.flatMap((p) => p.modules.flatMap((m) => m.tasks));
  const todayTasks = allTasks.filter((t) => t.status === "today").length;
  const completedTasks = allTasks.filter(
    (t) => t.status === "completed"
  ).length;
  const overdueTasks = allTasks.filter((t) => t.status === "missing").length;

  // Calculate total time logged
  const totalTimeLogged = projects.reduce((sum, p) => sum + p.totalTime, 0);

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400";
      case "completed":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400";
      case "on-hold":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400";
    }
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return "bg-green-500";
    if (progress >= 60) return "bg-blue-500";
    if (progress >= 40) return "bg-yellow-500";
    return "bg-red-500";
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
        className="glass p-4 md:p-6 rounded-2xl border border-border/50"
        variants={fadeIn}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
              Welcome back! 👋
            </h1>
            <p className="text-muted-foreground mt-2">
              Here's your project overview and what needs attention today.
            </p>
          </div>
          <div className="text-left md:text-right">
            <p className="text-sm text-muted-foreground">Today</p>
            <p className="text-lg font-semibold">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "short",
                day: "numeric",
              })}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Project Flow Overview */}
      <motion.div variants={fadeIn}>
        <Card className="glass border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Project Flow Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="text-center p-3 rounded-lg bg-muted/50">
                <Briefcase className="w-6 h-6 mx-auto mb-2 text-primary" />
                <p className="text-2xl font-bold">{totalProjects}</p>
                <p className="text-sm text-muted-foreground">Total Projects</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-muted/50">
                <FolderOpen className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                <p className="text-2xl font-bold">
                  {projects.reduce((sum, p) => sum + p.modules.length, 0)}
                </p>
                <p className="text-sm text-muted-foreground">Total Modules</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-muted/50">
                <CheckCircle className="w-6 h-6 mx-auto mb-2 text-green-600" />
                <p className="text-2xl font-bold">{allTasks.length}</p>
                <p className="text-sm text-muted-foreground">Total Tasks</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-muted/50">
                <Clock className="w-6 h-6 mx-auto mb-2 text-purple-600" />
                <p className="text-2xl font-bold">
                  {formatTime(totalTimeLogged)}
                </p>
                <p className="text-sm text-muted-foreground">Time Logged</p>
              </div>
            </div>

            {/* Project Flow Steps */}
            <div className="flex flex-col md:flex-row items-center gap-4 p-4 bg-muted/30 rounded-lg">
              <div className="flex items-center gap-2 text-sm">
                <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                  1
                </span>
                Create Project
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground hidden md:block" />
              <div className="flex items-center gap-2 text-sm">
                <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                  2
                </span>
                Add Modules
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground hidden md:block" />
              <div className="flex items-center gap-2 text-sm">
                <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                  3
                </span>
                Create Tasks
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground hidden md:block" />
              <div className="flex items-center gap-2 text-sm">
                <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                  4
                </span>
                Use Kanban Board
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Quick Stats */}
      <motion.div variants={fadeIn}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="glass p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-muted-foreground">Active Projects</p>
                <p className="text-xl md:text-2xl font-bold">
                  {activeProjects}
                </p>
              </div>
            </div>
          </Card>

          <Card className="glass p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-muted-foreground">Today's Tasks</p>
                <p className="text-xl md:text-2xl font-bold">{todayTasks}</p>
              </div>
            </div>
          </Card>

          <Card className="glass p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-muted-foreground">Overdue</p>
                <p className="text-xl md:text-2xl font-bold">{overdueTasks}</p>
              </div>
            </div>
          </Card>

          <Card className="glass p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-purple-600" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-xl md:text-2xl font-bold">
                  {completedTasks}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </motion.div>

      {/* Recent Projects & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Projects */}
        <motion.div className="lg:col-span-2" variants={fadeIn}>
          <Card className="glass border-border/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Recent Projects</CardTitle>
              <Link href="/dashboard/projects">
                <Button variant="outline" size="sm">
                  View All
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-4">
              {projects.length === 0 ? (
                <div className="text-center py-8">
                  <Briefcase className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <h3 className="text-lg font-semibold mb-2">
                    No projects yet
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Create your first project to get started
                  </p>
                  <CreateProjectModal>
                    <Button>
                      <Plus className="w-4 h-4 mr-2" />
                      Create Project
                    </Button>
                  </CreateProjectModal>
                </div>
              ) : (
                projects.slice(0, 3).map((project, index) => (
                  <motion.div
                    key={project.id}
                    className="p-4 rounded-lg border border-border/30 hover:border-primary/30 transition-all duration-300"
                    whileHover={{ scale: 1.01, y: -2 }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: project.color }}
                          />
                          <h3 className="font-semibold text-foreground">
                            {project.name}
                          </h3>
                          {project.type === "client" ? (
                            <Briefcase className="w-4 h-4 text-muted-foreground" />
                          ) : (
                            <User className="w-4 h-4 text-muted-foreground" />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {project.type === "client" && project.clientName
                            ? project.clientName
                            : project.description}
                        </p>
                      </div>
                      <Badge className={getStatusColor(project.status)}>
                        {project.status}
                      </Badge>
                    </div>

                    <div className="space-y-3">
                      {/* Progress Bar */}
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-muted-foreground">
                            Progress
                          </span>
                          <span className="font-medium">
                            {project.progress}%
                          </span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2">
                          <motion.div
                            className={`h-2 rounded-full ${getProgressColor(
                              project.progress
                            )}`}
                            initial={{ width: 0 }}
                            animate={{ width: `${project.progress}%` }}
                            transition={{ duration: 1, delay: index * 0.2 }}
                          />
                        </div>
                      </div>

                      {/* Project Stats */}
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div className="flex items-center space-x-2">
                          <FolderOpen className="h-4 w-4 text-muted-foreground" />
                          <span>{project.modules.length} modules</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-muted-foreground" />
                          <span>
                            {project.completedTasks}/{project.totalTasks} tasks
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>{formatTime(project.totalTime)}</span>
                        </div>
                      </div>

                      {/* View Project Button */}
                      <div className="pt-2">
                        <Link href={`/kanban?project=${project.id}`}>
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full"
                          >
                            Open Kanban Board
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions & Project Types */}
        <motion.div className="space-y-6" variants={fadeIn}>
          {/* Quick Actions */}
          <Card className="glass border-border/50">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <CreateProjectModal>
                <Button className="w-full justify-start" variant="outline">
                  <Plus className="w-4 h-4 mr-2" />
                  Create New Project
                </Button>
              </CreateProjectModal>
              <Link href="/dashboard/projects">
                <Button className="w-full justify-start" variant="outline">
                  <Briefcase className="w-4 h-4 mr-2" />
                  View All Projects
                </Button>
              </Link>
              {projects.length > 0 && (
                <Link href={`/kanban?project=${projects[0].id}`}>
                  <Button className="w-full justify-start" variant="outline">
                    <FolderOpen className="w-4 h-4 mr-2" />
                    Open Recent Kanban
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>

          {/* Project Types Distribution */}
          <Card className="glass border-border/50">
            <CardHeader>
              <CardTitle>Project Distribution</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Briefcase className="w-4 h-4 text-blue-600" />
                  <span className="text-sm">Client Projects</span>
                </div>
                <span className="font-semibold">{clientProjects}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4 text-green-600" />
                  <span className="text-sm">Personal Projects</span>
                </div>
                <span className="font-semibold">{personalProjects}</span>
              </div>
              {totalProjects > 0 && (
                <div className="pt-2">
                  <div className="flex space-x-1 h-2 bg-secondary rounded">
                    <div
                      className="bg-blue-600 rounded-l"
                      style={{
                        width: `${(clientProjects / totalProjects) * 100}%`,
                      }}
                    />
                    <div
                      className="bg-green-600 rounded-r"
                      style={{
                        width: `${(personalProjects / totalProjects) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
