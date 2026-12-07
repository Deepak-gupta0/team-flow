import { Project } from "@/types/teamflow";

export async function updateProjectClient(
  projectId: string,
  patch: Partial<Project>,
): Promise<Partial<Project> & { id: string }> {
  return { id: projectId, ...patch };
}
