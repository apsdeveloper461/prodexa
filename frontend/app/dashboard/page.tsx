"use client";

import React from "react";
import { motion } from "framer-motion";
import DashboardContent from "@/components/dashboard/dashboard-content";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function DashboardPage() {
  return (
    <motion.div initial="hidden" animate="visible" variants={fadeIn}>
      <DashboardContent />
    </motion.div>
  );
}
