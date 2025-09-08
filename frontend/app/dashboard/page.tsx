"use client";

import React from "react";
import { motion } from "framer-motion";
import DashboardHeader from "@/components/dashboard/dashboard-header";
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";
import DashboardContent from "@/components/dashboard/dashboard-content";
import FloatingTimer from "@/components/dashboard/floating-timer";
import AnimatedBackground from "@/components/ui/animated-background";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Animated background elements */}
      <AnimatedBackground />

      {/* Dashboard Layout */}
      <div className="flex h-screen">
        {/* Sidebar */}
        <DashboardSidebar />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <DashboardHeader />

          {/* Dashboard Content */}
          <motion.main
            className="flex-1 overflow-auto p-6 space-y-6"
            initial="hidden"
            animate="visible"
            variants={fadeIn}
          >
            <DashboardContent />
          </motion.main>
        </div>
      </div>

      {/* Floating Timer Widget */}
      <FloatingTimer />
    </div>
  );
}
