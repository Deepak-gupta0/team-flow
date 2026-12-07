import React, { Suspense } from "react";
import { Sidebar } from "./sidebar";

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen w-full gap-4 bg-[#F4F5F8] p-4">
      <Suspense
        fallback={
          <div className="w-60 shrink-0 rounded-3xl border border-[#ECEDF2] bg-white p-3.5 shadow-shell" />
        }
      >
        <Sidebar />
      </Suspense>
      <main className="flex min-w-0 flex-1 flex-col rounded-3xl border border-[#ECEDF2] bg-white p-6 shadow-shell">
        {children}
      </main>

      {/* Global Overlays
      <Suspense fallback={null}>
        <TaskDetailDrawer />
      </Suspense>
      <CreateTaskModal />
      <CreateProjectModal />
      <InviteMemberModal />
      <ToastViewport /> */}
    </div>
  );
}
