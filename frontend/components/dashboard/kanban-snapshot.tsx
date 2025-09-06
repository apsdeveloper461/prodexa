"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Plus, Calendar, Clock, Flag } from "lucide-react";
import Link from "next/link";

const kanbanColumns = [
  {
    id: "backlog",
    title: "Backlog",
    count: 8,
    color: "bg-gray-500/20 text-gray-700 dark:text-gray-400",
  },
  {
    id: "this-week",
    title: "This Week",
    count: 5,
    color: "bg-blue-500/20 text-blue-700 dark:text-blue-400",
  },
  {
    id: "today",
    title: "Today",
    count: 3,
    color: "bg-purple-500/20 text-purple-700 dark:text-purple-400",
  },
  {
    id: "done",
    title: "Done",
    count: 12,
    color: "bg-green-500/20 text-green-700 dark:text-green-400",
  },
  {
    id: "missing",
    title: "Missing",
    count: 2,
    color: "bg-red-500/20 text-red-700 dark:text-red-400",
  },
];

const recentTasks = [
  {
    id: 1,
    title: "Design homepage wireframes",
    project: "E-commerce Website",
    priority: "high",
    dueDate: "2024-09-08",
    column: "today",
  },
  {
    id: 2,
    title: "Review client feedback",
    project: "Mobile App UI/UX",
    priority: "medium",
    dueDate: "2024-09-07",
    column: "this-week",
  },
  {
    id: 3,
    title: "Finalize brand colors",
    project: "Brand Identity",
    priority: "high",
    dueDate: "2024-09-06",
    column: "done",
  },
  {
    id: 4,
    title: "Create responsive layouts",
    project: "Portfolio Website",
    priority: "low",
    dueDate: "2024-09-10",
    column: "backlog",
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

export default function KanbanSnapshot() {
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
            <CardTitle className="text-xl">Kanban Board Snapshot</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Quick overview of your task distribution
            </p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Task
            </Button>
            <Link href="/kanban">
              <Button variant="outline" size="sm">
                View Board
                <ExternalLink className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Column Overview */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {kanbanColumns.map((column, index) => (
              <motion.div
                key={column.id}
                className="glass-strong p-4 rounded-xl border border-border/30 text-center"
                whileHover={{ scale: 1.02, y: -2 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <h3 className="font-medium text-sm mb-2">{column.title}</h3>
                <div className="text-2xl font-bold mb-2">{column.count}</div>
                <Badge className={column.color}>
                  {column.count === 1 ? "task" : "tasks"}
                </Badge>
              </motion.div>
            ))}
          </div>

          {/* Recent Tasks */}
          <div>
            <h3 className="font-semibold mb-4 flex items-center">
              <Clock className="h-4 w-4 mr-2 text-primary" />
              Recent Activity
            </h3>
            <div className="space-y-3">
              {recentTasks.map((task, index) => (
                <motion.div
                  key={task.id}
                  className="glass-strong p-3 rounded-lg border border-border/30 hover:border-primary/30 transition-all duration-300"
                  whileHover={{ scale: 1.01, x: 4 }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-sm mb-1">{task.title}</h4>
                      <p className="text-xs text-muted-foreground">
                        {task.project}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Flag
                        className={`h-3 w-3 ${getPriorityColor(task.priority)}`}
                      />
                      <Badge variant="outline" className="text-xs">
                        {task.column}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {new Date(task.dueDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
