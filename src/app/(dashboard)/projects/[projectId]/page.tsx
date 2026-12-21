import ProjectBoardShimmerEffect from "@/components/shimmer-effect/project-board-shimmer-effect";
import ProjectWorkspaceClient from "@/features/projects/project-workspace-client";
import { getTasksServer } from "@/services/auth-service";
import { getProjectByIdServer } from "@/services/project-service";
import { notFound } from "next/navigation";
import { Suspense } from "react";

export default async function page({params}: {params: Promise<{projectId: string}>}) {

  const {projectId} = await params;
  console.log(projectId)

  const [project, tasks] = await Promise.all([getProjectByIdServer(projectId),
    getTasksServer(projectId),])

    if(!project){
      notFound();
    }

  return (
   <Suspense fallback={<ProjectBoardShimmerEffect />}>
    <ProjectWorkspaceClient initialProject={project}  initialTasks={tasks}/>
   </Suspense>
  )
}
