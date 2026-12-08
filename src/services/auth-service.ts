import { CURRENT_USER_ID, MOCK_PROJECTS, MOCK_TASKS, MOCK_USERS } from "@/data/mock-data";
import { Project, Task, User } from "@/types/teamflow";

export async function getCurrentUserServer(): Promise<User>{
   /*
  // Uncomment when backend auth / cookies are connected:
  return apiClient.get<User>("/auth/me", {
    cache: "no-store",
  });
  */
  return MOCK_USERS.find((user) => user.id === CURRENT_USER_ID) ?? MOCK_USERS[0];
}

export async function getProjectsServer(): Promise<Project[]>{
  return MOCK_PROJECTS;
}

export async function getTasksServer(projectId?: string): Promise<Task[]> {


  return MOCK_TASKS;
}



