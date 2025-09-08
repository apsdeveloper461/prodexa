"use client";

import React from "react";
import { motion } from "framer-motion";
import ProjectOverview from "./project-overview";
import KanbanSnapshot from "./kanban-snapshot";
import TimeTrackingWidget from "./time-tracking-widget";
import NotificationsPanel from "./notifications-panel";
import UpcomingDeadlines from "./upcoming-deadlines";
import QuickStats from "./quick-stats";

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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
              Welcome back, John! 👋
            </h1>
            <p className="text-muted-foreground mt-2">
              Here's what's happening with your projects today.
            </p>
          </div>
          <div className="text-right">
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
        </div>
      </motion.div>

      {/* Quick Stats */}
      <QuickStats />

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <ProjectOverview />
          <KanbanSnapshot />
        </div>

        {/* Right Column - Sidebar Widgets */}
        <div className="space-y-6">
          <TimeTrackingWidget />
          <UpcomingDeadlines />
          <NotificationsPanel />
        </div>
      </div>
    </motion.div>
  );
}
