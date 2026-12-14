import { Project, ProjectCategory, ProjectVisibility } from "@/types/teamflow";
export interface CreateProjectInput {
  name: string;
  key?: string;
  description: string;
  color: string;
  icon: Project["icon"];
  visibility?: ProjectVisibility;
  category?: ProjectCategory;
  leadId?: string;
  startDate?: string;
  dueDate?: string;
  memberEmails?: string[];
}

export async function updateProjectClient(
  projectId: string,
  patch: Partial<Project>,
): Promise<Partial<Project> & { id: string }> {
  return { id: projectId, ...patch };
}

export async function createProjectClient(
  input: CreateProjectInput,
): Promise<Project> {
  /*
  // Uncomment when backend API is connected:
  return apiClient.post<Project>("/projects", input);
  */

  const generatedKey =
    input.key?.trim().toUpperCase() ||
    input.name
      .split(/\s+/)
      .map((word) => word[0])
      .join("")
      .slice(0, 4)
      .toUpperCase() ||
    "PRJ";

  return {
    id: `proj-${Date.now()}`,
    key: generatedKey,
    name: input.name,
    description: input.description || "New team workspace project.",
    workspace: "Acme Inc",
    updatedAtLabel: "Updated just now",
    color: input.color,
    icon: input.icon,
    health: "On Track",
    starred: false,
    progress: 0,
    taskCount: 0,
    visibility: input.visibility ?? "private",
    category: input.category ?? "Software & Eng",
    leadId: input.leadId ?? "user-deep",
    startDate: input.startDate,
    dueDate: input.dueDate,
    members: [{ userId: input.leadId ?? "user-deep", role: "Owner" }],
  };
}
