export interface Project {
  id: string;
  key: string;
  name: string;
  description: string;
  workspace: string;
  updatedAtLabel: string;
  color: string;
  icon: "grid" | "smartphone" | "megaphone" | "palette" | "server" | "rocket";
  // health: ProjectHealth;
  starred: boolean;
  progress: number;
  taskCount: number;
  // visibility: ProjectVisibility;
  // category: ProjectCategory;
  leadId: string;
  startDate?: string;
  dueDate?: string;
  archived?: boolean;
  // members: ProjectMember[];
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

