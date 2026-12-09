import { Task } from "@/types/teamflow";

export async function updateTaskClient(taskId: string, patch: Partial<Task>): Promise<Partial<Task>> {
  return {id: taskId, ...patch}
}