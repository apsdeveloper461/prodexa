"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Play,
  Pause,
  Square,
  Clock,
  Calendar,
  BarChart3,
  ExternalLink,
} from "lucide-react";

export default function TimeTrackingWidget() {
  const [isTracking, setIsTracking] = useState(false);
  const [currentTime, setCurrentTime] = useState("00:00:00");
  const [selectedProject, setSelectedProject] = useState("");

  // Simulate timer (in a real app, this would be managed by a global state)
  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTracking) {
      interval = setInterval(() => {
        // This is a simplified timer simulation
        // In reality, you'd track actual elapsed time
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTracking]);

  const projects = [
    "E-commerce Website Redesign",
    "Mobile App UI/UX",
    "Brand Identity Package",
    "Portfolio Website",
  ];

  const weeklyStats = [
    { day: "Mon", hours: 8.5 },
    { day: "Tue", hours: 7.2 },
    { day: "Wed", hours: 6.8 },
    { day: "Thu", hours: 8.0 },
    { day: "Fri", hours: 5.5 },
    { day: "Sat", hours: 3.0 },
    { day: "Sun", hours: 2.0 },
  ];

  const toggleTimer = () => {
    setIsTracking(!isTracking);
  };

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
              <Clock className="h-5 w-5 mr-2 text-primary" />
              Time Tracking
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Track time across projects
            </p>
          </div>
          <Button variant="outline" size="sm">
            <BarChart3 className="h-4 w-4 mr-2" />
            Reports
            <ExternalLink className="h-4 w-4 ml-2" />
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Current Timer */}
          <div className="glass-strong p-4 rounded-xl text-center">
            <div className="text-3xl font-mono font-bold mb-2">
              {currentTime}
            </div>
            <div className="flex flex-col space-y-3">
              <Select
                value={selectedProject}
                onValueChange={setSelectedProject}
              >
                <SelectTrigger className="bg-background/50">
                  <SelectValue placeholder="Select project..." />
                </SelectTrigger>
                <SelectContent className="glass">
                  {projects.map((project) => (
                    <SelectItem key={project} value={project}>
                      {project}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="flex space-x-2">
                <motion.div className="flex-1" whileTap={{ scale: 0.95 }}>
                  <Button
                    onClick={toggleTimer}
                    className={`w-full ${
                      isTracking
                        ? "bg-red-500 hover:bg-red-600"
                        : "bg-green-500 hover:bg-green-600"
                    }`}
                    disabled={!selectedProject}
                  >
                    {isTracking ? (
                      <>
                        <Pause className="h-4 w-4 mr-2" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 mr-2" />
                        Start
                      </>
                    )}
                  </Button>
                </motion.div>
                <motion.div whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => {
                      setIsTracking(false);
                      setCurrentTime("00:00:00");
                    }}
                  >
                    <Square className="h-4 w-4" />
                  </Button>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Today's Summary */}
          <div>
            <h3 className="font-semibold mb-3 flex items-center">
              <Calendar className="h-4 w-4 mr-2 text-primary" />
              Today's Summary
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center p-2 rounded-lg bg-background/50">
                <span className="text-sm">Total Time</span>
                <Badge className="bg-primary/20 text-primary">6h 30m</Badge>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-background/50">
                <span className="text-sm">Billable Hours</span>
                <Badge className="bg-green-500/20 text-green-600">5h 45m</Badge>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-background/50">
                <span className="text-sm">Projects Worked</span>
                <Badge variant="secondary">3</Badge>
              </div>
            </div>
          </div>

          {/* Weekly Chart */}
          <div>
            <h3 className="font-semibold mb-3">This Week</h3>
            <div className="flex justify-between items-end space-x-1 h-20">
              {weeklyStats.map((day, index) => (
                <motion.div
                  key={day.day}
                  className="flex flex-col items-center flex-1"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  transition={{ delay: index * 0.1 }}
                >
                  <motion.div
                    className="bg-primary/60 rounded-t-sm w-full mb-1"
                    initial={{ height: 0 }}
                    animate={{ height: `${(day.hours / 10) * 100}%` }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    style={{ minHeight: "4px" }}
                  />
                  <span className="text-xs text-muted-foreground">
                    {day.day}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
