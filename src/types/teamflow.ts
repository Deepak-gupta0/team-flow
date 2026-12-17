export type TaskStatus = "To Do" | "In Progress" | "In Review" | "Done";
export type Priority = "Low" | "Medium" | "High";
export type ProjectHealth = "On Track" | "At Risk" | "Off Track";
export type ProjectVisibility = "private" | "public";

export type ProjectRole = "Owner" | "Lead" | "Member";
export type ProjectCategory =
  | "Software & Eng"
  | "Design System"
  | "Marketing Q4"
  | "Operations"
  | "Others";
export interface User {
  id: string;
  name: string;
  email: string;
  roleTitle: string;
  initials: string;
  avatarBg: string;
  avatarText: string;
  timezone: string;
}

export interface Project {
  id: string;
  key: string;
  name: string;
  description: string;
  // workspace: string;
  color: string;
  icon: "grid" | "smartphone" | "megaphone" | "palette" | "server" | "rocket";
  health: ProjectHealth;
  starred: boolean;
  progress: number;
  taskCount: number;
  visibility: ProjectVisibility;
  category?: ProjectCategory;
  startDate?: string;
  dueDate?: string;
  archived?: boolean;
  members: ProjectMember[];
  createdAt: string;
  updatedAt: string;
}

export interface ProjectMember {
  userId: string;
  role: ProjectRole;
}

export interface InboxNotification {
  id: string;
  // type: NotificationType;
  actorId: string;
  title: string;
  subtitle: string;
  timeAgo: string;
  unread: boolean;
  taskId?: string;
  projectId?: string;
}

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}
export interface TaskComment {
  id: string;
  authorId: string;
  content: string;
  createdAtLabel: string;
}
export interface Task {
  id: string;
  key: string;
  projectId: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  assigneeId: string;
  dueDate: string; // Display string e.g. "Nov 8"
  dueDateIso: string; // ISO e.g. "2026-11-08"
  dueBucket: "today" | "this_week" | "later" | "overdue";
  createdAtLabel: string;
  subtasks: Subtask[];
  comments: TaskComment[];
  // attachments: TaskAttachment[];
  completed: boolean;
}

export interface ActivityItem {
  id: string;
  type: "assigned" | "comment" | "status" | "file";
  title: string;
  timeAgo: string;
  unread?: boolean;
  taskId?: string;
}
