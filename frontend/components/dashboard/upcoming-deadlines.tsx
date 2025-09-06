"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Clock,
  AlertTriangle,
  CheckCircle,
  ExternalLink,
  Flag,
} from "lucide-react";

const upcomingTasks = [
  {
    id: 1,
    title: "Client presentation prep",
    project: "E-commerce Website",
    dueDate: "2024-09-06",
    dueTime: "14:00",
    priority: "high",
    isOverdue: false,
  },
  {
    id: 2,
    title: "Design review meeting",
    project: "Mobile App UI/UX",
    dueDate: "2024-09-07",
    dueTime: "10:30",
    priority: "medium",
    isOverdue: false,
  },
  {
    id: 3,
    title: "Logo variations delivery",
    project: "Brand Identity",
    dueDate: "2024-09-05",
    dueTime: "17:00",
    priority: "high",
    isOverdue: true,
  },
  {
    id: 4,
    title: "Content writing",
    project: "Portfolio Website",
    dueDate: "2024-09-08",
    dueTime: "12:00",
    priority: "low",
    isOverdue: false,
  },
  {
    id: 5,
    title: "Final testing phase",
    project: "E-commerce Website",
    dueDate: "2024-09-09",
    dueTime: "16:00",
    priority: "medium",
    isOverdue: false,
  },
];

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "high":
      return "text-red-500";
    case "medium":
      return "text-yellow-500";
    case "low":
      return "text-green-500";
    default:
      return "text-gray-500";
  }
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  if (date.toDateString() === today.toDateString()) {
    return "Today";
  } else if (date.toDateString() === tomorrow.toDateString()) {
    return "Tomorrow";
  } else {
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }
};

export default function UpcomingDeadlines() {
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
            <CardTitle className="text-lg flex items-center">
              <Calendar className="h-5 w-5 mr-2 text-primary" />
              Upcoming Deadlines
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Tasks due in the next 7 days
            </p>
          </div>
          <Button variant="outline" size="sm">
            View Calendar
            <ExternalLink className="h-4 w-4 ml-2" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {upcomingTasks.map((task, index) => (
              <motion.div
                key={task.id}
                className={`glass-strong p-3 rounded-lg border transition-all duration-300 ${
                  task.isOverdue
                    ? "border-red-500/50 bg-red-500/5"
                    : "border-border/30 hover:border-primary/30"
                }`}
                whileHover={{ scale: 1.01, x: 4 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium text-sm">{task.title}</h4>
                      {task.isOverdue && (
                        <AlertTriangle className="h-3 w-3 text-red-500" />
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">
                      {task.project}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3 text-xs">
                        <span className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3" />
                          <span
                            className={
                              task.isOverdue
                                ? "text-red-500"
                                : "text-muted-foreground"
                            }
                          >
                            {formatDate(task.dueDate)}
                          </span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Clock className="h-3 w-3" />
                          <span className="text-muted-foreground">
                            {task.dueTime}
                          </span>
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Flag
                          className={`h-3 w-3 ${getPriorityColor(
                            task.priority
                          )}`}
                        />
                        <Button variant="ghost" size="icon" className="h-6 w-6">
                          <CheckCircle className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Summary */}
          <div className="mt-4 pt-4 border-t border-border/50">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2 rounded-lg bg-background/50">
                <div className="text-lg font-bold text-red-500">1</div>
                <div className="text-xs text-muted-foreground">Overdue</div>
              </div>
              <div className="p-2 rounded-lg bg-background/50">
                <div className="text-lg font-bold text-yellow-500">2</div>
                <div className="text-xs text-muted-foreground">Today</div>
              </div>
              <div className="p-2 rounded-lg bg-background/50">
                <div className="text-lg font-bold text-blue-500">2</div>
                <div className="text-xs text-muted-foreground">This Week</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
