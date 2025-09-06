"use client";

import DashboardHeader from "@/components/dashboard/dashboard-header";
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";
import FloatingTimer from "@/components/dashboard/floating-timer";
import AnimatedBackground from "@/components/ui/animated-background";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Animated background elements */}
      <AnimatedBackground />

      {/* Dashboard Layout */}
      <div className="flex h-screen">
        {/* Sidebar */}
        <DashboardSidebar />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Header */}
          <DashboardHeader />

          {/* Page Content */}
          <main className="flex-1 overflow-auto">
            {/* Mobile padding for menu button */}
            <div className="lg:hidden h-16 w-full" />

            {/* Content with responsive padding */}
            <div className="p-4 md:p-6 space-y-6">{children}</div>
          </main>
        </div>
      </div>

      {/* Floating Timer Widget */}
      <FloatingTimer />
    </div>
  );
}
