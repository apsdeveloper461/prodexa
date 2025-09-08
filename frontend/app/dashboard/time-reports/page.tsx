"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  BarChart3,
  Clock,
  Download,
  Calendar,
  TrendingUp,
  DollarSign,
  Timer,
} from "lucide-react";
import DashboardHeader from "@/components/dashboard/dashboard-header";
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";
import AnimatedBackground from "@/components/ui/animated-background";

const timeEntries = [
  {
    id: 1,
    project: "E-commerce Website Redesign",
    task: "Homepage design",
    date: "2024-09-06",
    startTime: "09:00",
    endTime: "12:30",
    duration: "3h 30m",
    billable: true,
    rate: "$75/hr",
    amount: "$262.50",
  },
  {
    id: 2,
    project: "Mobile App UI/UX",
    task: "User flow wireframes",
    date: "2024-09-06",
    startTime: "14:00",
    endTime: "17:00",
    duration: "3h 00m",
    billable: true,
    rate: "$80/hr",
    amount: "$240.00",
  },
  {
    id: 3,
    project: "Brand Identity Package",
    task: "Logo concepts",
    date: "2024-09-05",
    startTime: "10:00",
    endTime: "13:30",
    duration: "3h 30m",
    billable: true,
    rate: "$70/hr",
    amount: "$245.00",
  },
  {
    id: 4,
    project: "Portfolio Website",
    task: "Content writing",
    date: "2024-09-05",
    startTime: "15:00",
    endTime: "16:30",
    duration: "1h 30m",
    billable: false,
    rate: "$0/hr",
    amount: "$0.00",
  },
];

const weeklyStats = [
  { day: "Mon", hours: 8.5, billable: 7.5 },
  { day: "Tue", hours: 7.2, billable: 6.8 },
  { day: "Wed", hours: 6.8, billable: 6.0 },
  { day: "Thu", hours: 8.0, billable: 7.5 },
  { day: "Fri", hours: 5.5, billable: 5.0 },
  { day: "Sat", hours: 3.0, billable: 2.5 },
  { day: "Sun", hours: 2.0, billable: 0.0 },
];

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function TimeReportsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <AnimatedBackground />

      <div className="flex h-screen">
        <DashboardSidebar />

        <div className="flex-1 flex flex-col">
          <DashboardHeader />

          <motion.main
            className="flex-1 overflow-auto p-6 space-y-6"
            initial="hidden"
            animate="visible"
            variants={fadeIn}
          >
            {/* Page Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
                  Time Reports
                </h1>
                <p className="text-muted-foreground mt-2">
                  Track and analyze your time across projects
                </p>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline">
                  <Calendar className="h-4 w-4 mr-2" />
                  This Week
                </Button>
                <Button className="bg-primary hover:bg-primary/90">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>

            {/* Time Stats */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-4 gap-4"
              variants={staggerContainer}
            >
              {[
                {
                  title: "Total Hours",
                  value: "41.0h",
                  subtitle: "This week",
                  icon: Clock,
                  color: "text-blue-500",
                  bgColor: "bg-blue-500/10",
                },
                {
                  title: "Billable Hours",
                  value: "35.3h",
                  subtitle: "86% of total",
                  icon: Timer,
                  color: "text-green-500",
                  bgColor: "bg-green-500/10",
                },
                {
                  title: "Revenue Generated",
                  value: "$2,647.50",
                  subtitle: "This week",
                  icon: DollarSign,
                  color: "text-yellow-500",
                  bgColor: "bg-yellow-500/10",
                },
                {
                  title: "Average Rate",
                  value: "$75/hr",
                  subtitle: "Across projects",
                  icon: TrendingUp,
                  color: "text-purple-500",
                  bgColor: "bg-purple-500/10",
                },
              ].map((stat, index) => (
                <motion.div
                  key={stat.title}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  whileHover={{ scale: 1.02, y: -2 }}
                >
                  <Card className="glass border-border/50 hover:border-primary/30 transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                          <stat.icon className={`h-5 w-5 ${stat.color}`} />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">
                            {stat.title}
                          </p>
                          <p className="text-2xl font-bold">{stat.value}</p>
                          <p className="text-xs text-muted-foreground">
                            {stat.subtitle}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Time Entries List */}
              <div className="lg:col-span-2">
                <Card className="glass border-border/50">
                  <CardHeader>
                    <CardTitle className="text-xl">
                      Recent Time Entries
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      Your latest recorded time sessions
                    </p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {timeEntries.map((entry, index) => (
                        <motion.div
                          key={entry.id}
                          className="glass-strong p-4 rounded-lg border border-border/30 hover:border-primary/30 transition-all duration-300"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ scale: 1.01, x: 4 }}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-medium">{entry.task}</h3>
                            <div className="flex items-center space-x-2">
                              <Badge
                                className={
                                  entry.billable
                                    ? "bg-green-500/20 text-green-600"
                                    : "bg-gray-500/20 text-gray-600"
                                }
                              >
                                {entry.billable ? "Billable" : "Non-billable"}
                              </Badge>
                              <span className="font-bold text-primary">
                                {entry.amount}
                              </span>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            {entry.project}
                          </p>
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>{entry.date}</span>
                            <span>
                              {entry.startTime} - {entry.endTime} (
                              {entry.duration})
                            </span>
                            <span>{entry.rate}</span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Weekly Chart */}
              <div className="space-y-6">
                <Card className="glass border-border/50">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center">
                      <BarChart3 className="h-5 w-5 mr-2 text-primary" />
                      Weekly Overview
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Chart */}
                      <div className="flex justify-between items-end space-x-2 h-32">
                        {weeklyStats.map((day, index) => (
                          <div
                            key={day.day}
                            className="flex flex-col items-center flex-1"
                          >
                            <div className="relative w-full h-24 flex flex-col justify-end">
                              <motion.div
                                className="bg-primary/30 rounded-t-sm w-full"
                                initial={{ height: 0 }}
                                animate={{
                                  height: `${(day.hours / 10) * 100}%`,
                                }}
                                transition={{
                                  delay: index * 0.1,
                                  duration: 0.5,
                                }}
                              />
                              <motion.div
                                className="bg-primary rounded-t-sm w-full"
                                initial={{ height: 0 }}
                                animate={{
                                  height: `${(day.billable / 10) * 100}%`,
                                }}
                                transition={{
                                  delay: index * 0.1 + 0.2,
                                  duration: 0.5,
                                }}
                              />
                            </div>
                            <span className="text-xs text-muted-foreground mt-2">
                              {day.day}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Legend */}
                      <div className="flex justify-center space-x-4 text-xs">
                        <div className="flex items-center space-x-1">
                          <div className="w-3 h-3 bg-primary rounded" />
                          <span>Billable</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <div className="w-3 h-3 bg-primary/30 rounded" />
                          <span>Total</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card className="glass border-border/50">
                  <CardHeader>
                    <CardTitle className="text-lg">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button variant="outline" className="w-full justify-start">
                      <Timer className="h-4 w-4 mr-2" />
                      Start Timer
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Clock className="h-4 w-4 mr-2" />
                      Add Manual Entry
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Download className="h-4 w-4 mr-2" />
                      Export Timesheet
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      View Analytics
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.main>
        </div>
      </div>
    </div>
  );
}
