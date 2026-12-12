import { Task, TaskComment } from "@/types/teamflow";

export async function updateTaskClient(
  taskId: string,
  patch: Partial<Task>,
): Promise<Partial<Task>> {
  return { id: taskId, ...patch };
}

export async function addTaskCommentClient(
  taskId: string,
  authorId: string,
  content: string,
): Promise<TaskComment> {
  return {
    id: `cmt-${Date.now()}`,
    authorId,
    content,
    createdAtLabel: "Just now",
  };
}
