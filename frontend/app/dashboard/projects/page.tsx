"use client";

import { useProject } from "@/contexts/project-context";
import { CreateProjectModal } from "@/components/modals/create-project-modal";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Calendar,
  Clock,
  Users,
  MoreVertical,
  Briefcase,
  User,
  Play,
  Edit,
  Trash2,
  Plus,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";

export default function ProjectsPage() {
  const { projects, deleteProject } = useProject();

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "destructive";
      case "medium":
        return "default";
      case "low":
        return "secondary";
      default:
        return "default";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "text-green-600";
      case "completed":
        return "text-blue-600";
      case "on-hold":
        return "text-yellow-600";
      default:
        return "text-gray-600";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Projects</h1>
          <p className="text-sm md:text-base text-muted-foreground">
            Manage all your projects in one place
          </p>
        </div>

        <CreateProjectModal>
          <Button className="glass lift w-full sm:w-auto">
            <Plus className="w-4 h-4 mr-2" />
            Create Project
          </Button>
        </CreateProjectModal>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <Card className="glass p-3 md:p-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Briefcase className="w-4 h-4 md:w-5 md:h-5 text-primary" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs md:text-sm text-muted-foreground truncate">
                Total Projects
              </p>
              <p className="text-lg md:text-2xl font-bold">{projects.length}</p>
            </div>
          </div>
        </Card>

        <Card className="glass p-3 md:p-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
              <Play className="w-4 h-4 md:w-5 md:h-5 text-green-600" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs md:text-sm text-muted-foreground truncate">
                Active
              </p>
              <p className="text-lg md:text-2xl font-bold">
                {projects.filter((p) => p.status === "active").length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="glass p-3 md:p-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
              <Users className="w-4 h-4 md:w-5 md:h-5 text-blue-600" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs md:text-sm text-muted-foreground truncate">
                Clients
              </p>
              <p className="text-lg md:text-2xl font-bold">
                {projects.filter((p) => p.type === "client").length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="glass p-3 md:p-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
              <Clock className="w-4 h-4 md:w-5 md:h-5 text-purple-600" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs md:text-sm text-muted-foreground truncate">
                Total Time
              </p>
              <p className="text-lg md:text-2xl font-bold">
                {formatTime(projects.reduce((sum, p) => sum + p.totalTime, 0))}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Projects Grid */}
      {projects.length === 0 ? (
        <Card className="glass p-8 md:p-12">
          <div className="text-center">
            <Briefcase className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-lg md:text-xl font-semibold mb-2">
              No projects yet
            </h3>
            <p className="text-sm md:text-base text-muted-foreground mb-4 max-w-md mx-auto">
              Create your first project to get started with task management
            </p>
            <CreateProjectModal>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Create Your First Project
              </Button>
            </CreateProjectModal>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="glass hover:shadow-lg transition-all duration-200 lift"
            >
              <div className="p-4 md:p-6">
                {/* Project Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3 min-w-0 flex-1">
                    <div
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: project.color }}
                    />
                    <div className="flex items-center space-x-2 min-w-0">
                      {project.type === "client" ? (
                        <Briefcase className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      ) : (
                        <User className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      )}
                      <span className="text-xs text-muted-foreground truncate">
                        {project.type === "client"
                          ? "Client Project"
                          : "Personal"}
                      </span>
                    </div>
                  </div>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="flex-shrink-0"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/kanban?project=${project.id}`}>
                          <Play className="w-4 h-4 mr-2" />
                          Open Board
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Project
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onClick={() => deleteProject(project.id)}
                        className="text-destructive"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                {/* Project Title & Description */}
                <div className="mb-4">
                  <h3 className="font-semibold text-base md:text-lg mb-1 line-clamp-1">
                    {project.name}
                  </h3>
                  {project.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {project.description}
                    </p>
                  )}
                </div>

                {/* Client Info */}
                {project.type === "client" && project.clientName && (
                  <div className="mb-4 p-2 md:p-3 bg-muted/50 rounded-lg">
                    <p className="text-xs text-muted-foreground">Client</p>
                    <p className="text-sm font-medium truncate">
                      {project.clientName}
                    </p>
                  </div>
                )}

                {/* Progress */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">
                      Progress
                    </span>
                    <span className="text-sm font-medium">
                      {project.progress}%
                    </span>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center">
                    <p className="text-lg font-semibold">
                      {project.completedTasks}
                    </p>
                    <p className="text-xs text-muted-foreground">Completed</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-semibold">
                      {project.totalTasks}
                    </p>
                    <p className="text-xs text-muted-foreground">Total Tasks</p>
                  </div>
                </div>

                {/* Meta Information */}
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                  <div className="flex items-center space-x-2">
                    <Badge
                      variant={getPriorityColor(project.priority)}
                      className="text-xs"
                    >
                      {project.priority}
                    </Badge>
                    <span className={getStatusColor(project.status)}>
                      {project.status}
                    </span>
                  </div>

                  {project.dueDate && (
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3 flex-shrink-0" />
                      <span className="truncate">
                        {new Date(project.dueDate).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                </div>

                {/* Action Button */}
                <div className="pt-4 border-t border-border">
                  <Link href={`/kanban?project=${project.id}`}>
                    <Button className="w-full" variant="outline" size="sm">
                      <Play className="w-4 h-4 mr-2" />
                      Open Kanban Board
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
