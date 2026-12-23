import React, { Suspense } from "react";
import { Sidebar } from "./sidebar";
import TaskDetailDrawer from "@/features/tasks/components/task-detail-drawer";
import { ToastViewport } from "../ui/toast";
import SidebarShimmerEffect from "../shimmer-effect/sidebar-shimmer-effect";
import TaskDetailDrawerShimmerEffect from "../shimmer-effect/task-detail-drawer-shimmer-effect";
import { CreateProjectModal } from "@/features/projects/create-project-modal";
import { CreateTaskModal } from "@/features/tasks/components/create-task-modal";

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen w-full gap-4 bg-[#F4F5F8] p-4">
      <Suspense fallback={<SidebarShimmerEffect />}>
        <Sidebar />
      </Suspense>
      <main className="flex min-w-0 flex-1 flex-col rounded-3xl border border-[#ECEDF2] bg-white p-6 shadow-shell">
        {children}
      </main>

       {/* Global Overlays */}
      <Suspense fallback={<TaskDetailDrawerShimmerEffect />}>
        <TaskDetailDrawer />
      </Suspense> 
      <CreateTaskModal />
      <CreateProjectModal />
      {/* <InviteMemberModal /> */}
      <ToastViewport /> 
    </div>
  );
}
