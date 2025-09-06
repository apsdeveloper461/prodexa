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
      <div className="flex items-center justify-center h-96">
        <Card className="glass p-8 text-center">
          <h2 className="text-xl font-semibold mb-2">No Project Selected</h2>
          <p className="text-muted-foreground mb-4">
            Please select a project from the projects page
          </p>
          <Link href="/dashboard/projects">
            <Button>Go to Projects</Button>
          </Link>
        </Card>
      </div>
    );
  }

  const project = projects.find((p) => p.id === projectId);

  if (!project) {
    return (
      <div className="flex items-center justify-center h-96">
        <Card className="glass p-8 text-center">
          <h2 className="text-xl font-semibold mb-2">Project Not Found</h2>
          <p className="text-muted-foreground mb-4">
            The requested project could not be found
          </p>
          <Link href="/dashboard/projects">
            <Button>Back to Projects</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Navigation */}
      <div className="flex items-center space-x-4">
        <Link href="/dashboard/projects">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Projects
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
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading project...</p>
          </div>
        </div>
      }
    >
      <KanbanContent />
    </Suspense>
  );
}
