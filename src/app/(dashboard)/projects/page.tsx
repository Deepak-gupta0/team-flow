import ProjectsListClientShimmerEffect from "@/components/shimmer-effect/project-list-client-shimmer-effect";
import { getProjectsServer } from "@/services/auth-service";
import { lazy, Suspense } from "react";

const ProjectsListClient = lazy(
  () => import("@/features/projects/projects-list-client"),
);

export default async function ProjectsPage() {
  const projects = await getProjectsServer();
  return (
    <Suspense fallback={<ProjectsListClientShimmerEffect />}>
      <ProjectsListClient initialProjects={projects} />
    </Suspense>
  );
}
