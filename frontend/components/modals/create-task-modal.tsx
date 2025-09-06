"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon, Plus } from "lucide-react";
import { useProject } from "@/contexts/project-context";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface CreateTaskModalProps {
  moduleId: string;
  projectId: string;
  children?: React.ReactNode;
}

const priorityOptions = [
  { value: "low", label: "Low", color: "text-green-600" },
  { value: "medium", label: "Medium", color: "text-yellow-600" },
  { value: "high", label: "High", color: "text-red-600" },
];

export function CreateTaskModal({
  moduleId,
  projectId,
  children,
}: CreateTaskModalProps) {
  const { createTask } = useProject();
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    estimatedTime: 60, // Default 1 hour in minutes
    priority: "medium" as "low" | "medium" | "high",
    status: "backlog" as "backlog" | "today",
    scheduledDate: undefined as Date | undefined,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) return;

    createTask(moduleId, {
      moduleId,
      projectId,
      title: formData.title,
      description: formData.description || undefined,
      estimatedTime: formData.estimatedTime,
      priority: formData.priority,
      status: formData.status,
      scheduledDate: formData.scheduledDate,
    });

    // Reset form
    setFormData({
      title: "",
      description: "",
      estimatedTime: 60,
      priority: "medium",
      status: "backlog",
      scheduledDate: undefined,
    });

    setOpen(false);
  };

  const handleTimeChange = (value: string) => {
    const minutes = parseInt(value) || 0;
    setFormData((prev) => ({ ...prev, estimatedTime: minutes }));
  };

  const formatTimeInput = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0 && mins > 0) {
      return `${hours}.${mins.toString().padStart(2, "0")}`;
    } else if (hours > 0) {
      return hours.toString();
    } else {
      return (mins / 60).toFixed(2);
    }
  };

  const parseTimeInput = (input: string): number => {
    const num = parseFloat(input);
    if (isNaN(num)) return 60;

    // If input has decimal, treat as hours (e.g., 1.5 = 1.5 hours = 90 minutes)
    // If input is whole number <= 12, treat as hours
    // If input is whole number > 12, treat as minutes
    if (input.includes(".") || num <= 12) {
      return Math.round(num * 60);
    } else {
      return Math.round(num);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children || (
          <Button size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Task
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="glass max-w-md">
        <DialogHeader>
          <DialogTitle>Create New Task</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <Label htmlFor="title">Task Title *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, title: e.target.value }))
              }
              placeholder="Enter task title"
              required
            />
          </div>

          {/* Description */}
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  description: e.target.value,
                }))
              }
              placeholder="Brief description of the task"
              rows={2}
            />
          </div>

          {/* Estimated Time */}
          <div>
            <Label htmlFor="estimatedTime">Estimated Time (hours)</Label>
            <Input
              id="estimatedTime"
              type="number"
              step="0.25"
              min="0.25"
              value={formatTimeInput(formData.estimatedTime)}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  estimatedTime: parseTimeInput(e.target.value),
                }))
              }
              placeholder="1.5"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Current: {Math.floor(formData.estimatedTime / 60)}h{" "}
              {formData.estimatedTime % 60}m
            </p>
          </div>

          {/* Priority and Status */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="priority">Priority</Label>
              <Select
                value={formData.priority}
                onValueChange={(value: "low" | "medium" | "high") =>
                  setFormData((prev) => ({ ...prev, priority: value }))
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {priorityOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      <span className={option.color}>{option.label}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value: "backlog" | "today") => {
                  setFormData((prev) => ({
                    ...prev,
                    status: value,
                    scheduledDate: value === "today" ? new Date() : undefined,
                  }));
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="backlog">Backlog</SelectItem>
                  <SelectItem value="today">Today</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Scheduled Date (if status is today) */}
          {formData.status === "today" && (
            <div>
              <Label>Scheduled Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !formData.scheduledDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.scheduledDate
                      ? format(formData.scheduledDate, "PPP")
                      : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={formData.scheduledDate}
                    onSelect={(date) =>
                      setFormData((prev) => ({ ...prev, scheduledDate: date }))
                    }
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={!formData.title.trim()}>
              Create Task
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
