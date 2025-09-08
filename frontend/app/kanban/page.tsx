"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useProject } from "@/contexts/project-context";
import { KanbanBoard } from "@/components/kanban/kanban-board";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

function KanbanContent() {
  const searchParams = useSearchParams();
  const projectId = searchParams.get("project");
  const { projects } = useProject();

  if (!projectId) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="glass p-6 md:p-8 text-center max-w-md mx-4">
          <h2 className="text-lg md:text-xl font-semibold mb-2">
            No Project Selected
          </h2>
          <p className="text-sm md:text-base text-muted-foreground mb-4">
            Please select a project from the projects page
          </p>
          <Link href="/dashboard/projects">
            <Button className="w-full sm:w-auto">Go to Projects</Button>
          </Link>
        </Card>
      </div>
    );
  }

  const project = projects.find((p) => p.id === projectId);

  if (!project) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="glass p-6 md:p-8 text-center max-w-md mx-4">
          <h2 className="text-lg md:text-xl font-semibold mb-2">
            Project Not Found
          </h2>
          <p className="text-sm md:text-base text-muted-foreground mb-4">
            The requested project could not be found
          </p>
          <Link href="/dashboard/projects">
            <Button className="w-full sm:w-auto">Back to Projects</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Navigation */}
      <div className="flex items-center space-x-4">
        <Link href="/dashboard/projects">
          <Button variant="ghost" size="sm" className="text-xs md:text-sm">
            <ArrowLeft className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
            <span className="hidden sm:inline">Back to Projects</span>
            <span className="sm:hidden">Back</span>
          </Button>
        </Link>
      </div>

      {/* Kanban Board */}
      <KanbanBoard projectId={projectId} />
    </div>
  );
}

export default function KanbanPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center p-4">
            <div className="animate-spin rounded-full h-6 w-6 md:h-8 md:w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-sm md:text-base text-muted-foreground">
              Loading project...
            </p>
          </div>
        </div>
      }
    >
      <KanbanContent />
    </Suspense>
  );
}
