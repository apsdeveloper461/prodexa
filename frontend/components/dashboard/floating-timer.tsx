"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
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
  Timer,
  X,
  Minimize2,
  Maximize2,
  Clock,
  RotateCcw,
} from "lucide-react";

export default function FloatingTimer() {
  const [isMinimized, setIsMinimized] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isTracking, setIsTracking] = useState(false);
  const [currentTime, setCurrentTime] = useState("00:00:00");
  const [selectedProject, setSelectedProject] = useState("");
  const [position, setPosition] = useState({ x: 20, y: 100 });
  const [isDragging, setIsDragging] = useState(false);

  const projects = [
    "E-commerce Website Redesign",
    "Mobile App UI/UX",
    "Brand Identity Package",
    "Portfolio Website",
  ];

  const toggleTimer = () => {
    setIsTracking(!isTracking);
  };

  const resetTimer = () => {
    setIsTracking(false);
    setCurrentTime("00:00:00");
  };

  const toggleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const closeTimer = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed z-50"
        style={{ right: position.x, bottom: position.y }}
        initial={{ opacity: 0, scale: 0.8, y: 100 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8, y: 100 }}
        transition={{ duration: 0.3 }}
        drag
        dragMomentum={false}
        onDragStart={() => setIsDragging(true)}
        onDragEnd={(event, info) => {
          setIsDragging(false);
          // Update position based on drag
          setPosition((prev) => ({
            x: Math.max(20, prev.x - info.offset.x),
            y: Math.max(20, prev.y - info.offset.y),
          }));
        }}
      >
        <Card
          className={`glass border-border/50 cursor-move transition-all duration-300 ${
            isDragging ? "scale-105 shadow-2xl" : ""
          } ${isMinimized ? "w-48" : "w-80"}`}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-3 border-b border-border/30">
            <div className="flex items-center space-x-2">
              <Timer className="h-4 w-4 text-primary" />
              <span className="font-medium text-sm">Timer</span>
              {isTracking && (
                <Badge className="bg-green-500/20 text-green-600 animate-pulse">
                  Running
                </Badge>
              )}
            </div>
            <div className="flex items-center space-x-1">
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={toggleMinimize}
                >
                  {isMinimized ? (
                    <Maximize2 className="h-3 w-3" />
                  ) : (
                    <Minimize2 className="h-3 w-3" />
                  )}
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={closeTimer}
                >
                  <X className="h-3 w-3" />
                </Button>
              </motion.div>
            </div>
          </div>

          <CardContent className="p-4">
            <AnimatePresence mode="wait">
              {isMinimized ? (
                /* Minimized View */
                <motion.div
                  key="minimized"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="text-center"
                >
                  <div className="text-2xl font-mono font-bold mb-2">
                    {currentTime}
                  </div>
                  <div className="flex justify-center space-x-2">
                    <motion.div whileTap={{ scale: 0.95 }}>
                      <Button
                        size="sm"
                        onClick={toggleTimer}
                        className={
                          isTracking
                            ? "bg-red-500 hover:bg-red-600"
                            : "bg-green-500 hover:bg-green-600"
                        }
                        disabled={!selectedProject}
                      >
                        {isTracking ? (
                          <Pause className="h-4 w-4" />
                        ) : (
                          <Play className="h-4 w-4" />
                        )}
                      </Button>
                    </motion.div>
                    <motion.div whileTap={{ scale: 0.95 }}>
                      <Button variant="outline" size="sm" onClick={resetTimer}>
                        <Square className="h-4 w-4" />
                      </Button>
                    </motion.div>
                  </div>
                </motion.div>
              ) : (
                /* Expanded View */
                <motion.div
                  key="expanded"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-4"
                >
                  {/* Timer Display */}
                  <div className="text-center">
                    <div className="text-3xl font-mono font-bold mb-2">
                      {currentTime}
                    </div>
                    <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>Active Session</span>
                    </div>
                  </div>

                  {/* Project Selection */}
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

                  {/* Control Buttons */}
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
                        onClick={resetTimer}
                      >
                        <RotateCcw className="h-4 w-4" />
                      </Button>
                    </motion.div>
                  </div>

                  {/* Quick Stats */}
                  {selectedProject && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="glass-strong p-3 rounded-lg"
                    >
                      <div className="text-xs text-muted-foreground mb-2">
                        Today's Progress
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Total Time:</span>
                        <span className="font-medium">2h 30m</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>This Session:</span>
                        <span className="font-medium">{currentTime}</span>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
}
