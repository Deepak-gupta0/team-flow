import HomeDashBoardClientShimmerEffrect from "@/components/shimmer-effect/home-dashboard-client-shimmer-effect";
import HomeDashboardClient from "@/features/dashboard/components/home-dashboard-client";
import {
  getCurrentUserServer,
  getProjectsServer,
  getTasksServer,
} from "@/services/auth-service";
import { getRecentActivityServer } from "@/services/notification-service";
import React, { Suspense } from "react";

export default async function page() {
  const [user, projects, tasks, activity] = await Promise.all([
    getCurrentUserServer(),
    getProjectsServer(),
    getTasksServer(),
    getRecentActivityServer(),
  ]);

  return (
    <Suspense fallback={<HomeDashBoardClientShimmerEffrect />}>
      <HomeDashboardClient
        initialActivity={activity}
        initialProjects={projects}
        initialTasks={tasks}
        initialUser={user}
      />
    </Suspense>
  );
}
