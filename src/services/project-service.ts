import { MOCK_PROJECTS } from "@/data/mock-data";
import {
  Project,
  ProjectCategory,
  ProjectMember,
  ProjectRole,
  ProjectVisibility,
} from "@/types/teamflow";
export interface CreateProjectInput {
  name: string;
  key: string;
  description: string;
  userRole: ProjectMember;
  color: string;
  icon: Project["icon"];
  memberEmails?: string[];
  teamLeadEmails?: string[];
  category?: ProjectCategory;
  startDate?: string;
  dueDate?: string;
  visibility?: ProjectVisibility;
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
  // yaha par data format theek theek krke bhejna hai.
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

  const projectMembers: ProjectMember[] = input.memberEmails?.map((email) => ({
    userId: email,
    role: "Member",
  })) ?? [];
  const projectLeads: ProjectMember[] = input.teamLeadEmails?.map((email) => ({
    userId: email,
    role: "Lead",
  })) ?? [];

  const members = [...projectMembers, ...projectLeads, {...input.userRole}];
  

  return {
    id: `proj-${Date.now()}`,
    name: input.name,
    key: generatedKey,
    description: input.description || "New team workspace project.",
    color: input.color,
    icon: input.icon,
    members,
    starred: false,
    progress: 0,
    taskCount: 0,
    visibility: input.visibility ?? "private",
    category: input.category ?? "Software & Eng",
    startDate: input.startDate,
    dueDate: input.dueDate,
    health: "On Track",
    updatedAt: "DTU 00.874/DJDHD",
    createdAt: "DTU 00.874/DJDHD",
  };
}

export async function getProjectByIdServer(
  projectId: string
): Promise<Project | null> {
  /*
  // Uncomment when backend API is connected:
  try {
    return await apiClient.get<Project>(`/projects/${projectId}`, {
      next: { revalidate: 30, tags: [`project-${projectId}`] },
    });
  } catch {
    return null;
  }
  */

  return MOCK_PROJECTS.find((p) => p.id === projectId) ?? null;
}