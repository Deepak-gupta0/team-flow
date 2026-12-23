import { Priority, Task, TaskComment, TaskStatus } from "@/types/teamflow";

export interface CreateTaskInput {
  projectId: string;
  title: string;
  description?: string;
  assigneeId: string;
  priority: Priority;
  status: TaskStatus;
  dueDate?: string;
}

/**
 * CLIENT MUTATION: Optimistically creates a new task from the modal or `+ Add Task`.
 */
export async function createTaskClient(
  input: CreateTaskInput,
  projectKey: string
): Promise<Task> {
  /*
  // Uncomment when backend API is connected:
  return apiClient.post<Task>("/tasks", input);
  */

  const randomNum = Math.floor(150 + Math.random() * 800);
  return {
    id: `task-${Date.now()}`,
    key: `${projectKey}-${randomNum}`,
    projectId: input.projectId,
    title: input.title,
    description:
      input.description ||
      "Add context, acceptance criteria, or Figma links here.",
    status: input.status,
    priority: input.priority,
    assigneeId: input.assigneeId,
    dueDate: input.dueDate || "Nov 14",
    dueDateIso: "2026-11-14",
    dueBucket: "this_week",
    createdAtLabel: "Just now",
    completed: input.status === "Done",
    subtasks: [],
    // attachments: [],
    comments: [],
  };
}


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
