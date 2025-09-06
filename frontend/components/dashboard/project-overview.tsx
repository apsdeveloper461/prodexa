"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import {
  MoreHorizontal,
  ExternalLink,
  Calendar,
  Clock,
  Users,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";

const projects = [
  {
    id: 1,
    name: "E-commerce Website Redesign",
    client: "TechCorp Inc.",
    progress: 75,
    dueDate: "2024-09-15",
    status: "on-track",
    timeSpent: "32h",
    budget: "$5,000",
    tasksCompleted: 12,
    totalTasks: 16,
  },
  {
    id: 2,
    name: "Mobile App UI/UX",
    client: "StartupXYZ",
    progress: 45,
    dueDate: "2024-09-30",
    status: "behind",
    timeSpent: "18h",
    budget: "$3,500",
    tasksCompleted: 8,
    totalTasks: 18,
  },
  {
    id: 3,
    name: "Brand Identity Package",
    client: "Creative Agency",
    progress: 90,
    dueDate: "2024-09-10",
    status: "ahead",
    timeSpent: "25h",
    budget: "$2,800",
    tasksCompleted: 14,
    totalTasks: 15,
  },
  {
    id: 4,
    name: "Portfolio Website",
    client: "Personal",
    progress: 20,
    dueDate: "2024-10-15",
    status: "on-track",
    timeSpent: "8h",
    budget: "$1,200",
    tasksCompleted: 3,
    totalTasks: 12,
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "ahead":
      return "bg-green-500/20 text-green-700 dark:text-green-400";
    case "on-track":
      return "bg-blue-500/20 text-blue-700 dark:text-blue-400";
    case "behind":
      return "bg-red-500/20 text-red-700 dark:text-red-400";
    default:
      return "bg-gray-500/20 text-gray-700 dark:text-gray-400";
  }
};

const getProgressColor = (progress: number) => {
  if (progress >= 80) return "bg-green-500";
  if (progress >= 50) return "bg-blue-500";
  if (progress >= 25) return "bg-yellow-500";
  return "bg-red-500";
};

export default function ProjectOverview() {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
      }}
    >
      <Card className="glass border-border/50">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-xl">Project Overview</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Track progress across all your active projects
            </p>
          </div>
          <Link href="/dashboard/projects">
            <Button variant="outline" size="sm">
              View All
              <ExternalLink className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent className="space-y-4">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="glass-strong p-4 rounded-xl border border-border/30 hover:border-primary/30 transition-all duration-300"
              whileHover={{ scale: 1.01, y: -2 }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-1">
                    {project.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {project.client}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className={getStatusColor(project.status)}>
                    {project.status}
                  </Badge>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                {/* Progress Bar */}
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium">{project.progress}%</span>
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
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">
                      Due: {new Date(project.dueDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">
                      {project.timeSpent}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">
                      {project.tasksCompleted}/{project.totalTasks} tasks
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">
                      {project.budget}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </CardContent>
      </Card>
    </motion.div>
  );
}
