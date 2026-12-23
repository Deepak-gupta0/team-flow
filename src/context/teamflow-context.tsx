"use client";
import React, { createContext, useCallback, useContext, useState } from "react";
import {
  ActivityItem,
  InboxNotification,
  Project,
  Task,
  TaskStatus,
  User,
} from "@/types/teamflow";
import {
  CURRENT_USER_ID,
  MOCK_ACTIVITY,
  MOCK_INBOX_NOTIFICATIONS,
  MOCK_PROJECTS,
  MOCK_TASKS,
  MOCK_USERS,
} from "@/data/mock-data";
import {
  createProjectClient,
  CreateProjectInput,
  updateProjectClient,
} from "@/services/project-service";
import {
  addTaskCommentClient,
  createTaskClient,
  CreateTaskInput,
  updateTaskClient,
} from "@/services/task-service";

interface ToastMessage {
  id: string;
  message: string;
}

interface TeamFlowContextValue {
  name: string;
  users: User[];
  currentUser: User;
  projects: Project[];
  tasks: Task[];
  activity: ActivityItem[];
  notifications: InboxNotification[];
  globalSearch: string;
  setGlobalSearch: (q: string) => void;
  unreadCount: number;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
  openInviteModal: (projectId?: string) => void;
  getUserById: (id: string) => User;

  //Toast
  toast: ToastMessage | null;
  showToast: (message: string) => void;

  // TASKS
  toggleTaskCompleted: (taskId: string) => void;
  openCreateTaskModal: (projectId?: string, status?: TaskStatus) => void;
  updateTaskUi: (taskId: string, patch: Partial<Task>) => Promise<void>;
  toggleSubtask: (taskId: string, subTaskId: string) => void;
  addComment: (taskId: string, content: string) => Promise<void>;
  setCreateTaskModalOpen: (open: boolean) => void;
  createTaskModalOpen: boolean;
  closeCreateTaskModal: () => void;
  createTaskDefaultStatus: TaskStatus;
  createTask: (input: CreateTaskInput) => Promise<Task>;

  //projects functions
  createTaskDefaultProjectId: string | null;

  //PROJECTS SERVER CALL.
  createProject: (input: CreateProjectInput) => Promise<Project>;

  // Modals (UI state)
  createProjectModalOpen: boolean;
  setCreateProjectModalOpen: (open: boolean) => void;

  toggleProjectStar: (projectId: string) => Promise<void>;
}

const TeamFlowContext = createContext<TeamFlowContextValue | null>(null);

export function TeamFlowProvider({ children }: { children: React.ReactNode }) {
  const name = "Deepak";
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [activity, setActivity] = useState<ActivityItem[]>(MOCK_ACTIVITY);
  const [globalSearch, setGlobalSearch] = useState<string>("");
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [notifications, setNotifications] = useState<InboxNotification[] | []>(
    MOCK_INBOX_NOTIFICATIONS,
  );
  //Task
  const [createTaskModalOpen, setCreateTaskModalOpen] =
    useState<boolean>(false);
  const [createTaskDefaultProjectId, setCreateTaskDefaultProjectId] = useState<
    string | null
  >(null);
  const [createTaskDefaultStatus, setCreateTaskDefaultStatus] =
    useState<TaskStatus>("To Do");

  const unreadCount = notifications.filter((n) => n.unread).length;
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [createProjectModalOpen, setCreateProjectModalOpen] =
    useState<boolean>(false);
  const [inviteProjectId, setInviteProjectId] = useState<string | null>(null);
  const [inviteModalOpen, setInviteModalOpen] = useState(false);

  const showToast = useCallback(
    (message: string) => {
      const id = String(Date.now());
      setToast({ id, message });
      setTimeout(() => {
        setToast((prev) => (prev?.id === id ? null : prev));
      }, 3000);
    },
    [toast],
  );

  const createProject = useCallback(
    async (input: CreateProjectInput) => {
      const created = await createProjectClient(input);
      setProjects((prev) => [...prev, created]);
      showToast(`Project "${created.name}" created`);
      return created;
    },
    [showToast],
  );

  const toggleProjectStar = useCallback(
    async (projectId: string) => {
      const project = projects.find((p) => p.id === projectId);
      if (!project) return;
      const nextStarred = !project?.starred;
      setProjects((prev) =>
        prev.map((p) =>
          p.id === projectId ? { ...p, starred: nextStarred } : p,
        ),
      );
      await updateProjectClient(projectId, { starred: nextStarred });
    },
    [projects],
  );

  const openInviteModal = useCallback(
    (projectId?: string) => {
      setInviteProjectId(projectId ?? projects[0]?.id ?? null);
      setInviteModalOpen(true);
    },
    [projects],
  );

  const currentUser = users.find((u) => u.id === CURRENT_USER_ID) ?? users[0];
  const getUserById = useCallback((id: string) => {
    const user = users.find((u) => u.id === id) ?? users[0];
    return user;
  }, []);

  //TASKS FUNCTIONS METHODS.
   const createTask = useCallback(
    async (input: CreateTaskInput) => {
      const proj = projects.find((p) => p.id === input.projectId);
      const created = await createTaskClient(input, proj?.key ?? "TF");
      setTasks((prev) => [created, ...prev]);
      setProjects((prev) =>
        prev.map((p) =>
          p.id === input.projectId
            ? {
                ...p,
                taskCount: p.taskCount + 1,
                updatedAtLabel: "Updated just now",
              }
            : p,
        ),
      );
      setActivity((prev) => [
        {
          id: `act-${Date.now()}`,
          type: "assigned",
          title: `${currentUser.name.split(" ")[0]} created “${created.title}”`,
          timeAgo: "Just now",
          taskId: created.id,
        },
        ...prev,
      ]);
      showToast("Task created");
      return created;
    },
    [currentUser.name, projects, showToast],
  );

  const updateTaskUi = useCallback(
    async (taskId: string, patch: Partial<Task>) => {
      setTasks((prev) =>
        prev.map((t) => {
          if (t.id !== taskId) return t;
          const nextStatus = patch.status ?? t.status;
          const completed =
            patch.completed !== undefined
              ? patch.completed
              : nextStatus === "Done"
                ? true
                : t.status === "Done"
                  ? false
                  : t.completed;
          return { ...t, ...patch, completed };
        }),
      );
      await updateTaskClient(taskId, patch);
    },
    [],
  );
  const toggleTaskCompleted = useCallback(
    async (taskId: string) => {
      const task = tasks.find((t) => t.id === taskId);
      if (!task) return;
      const updatedComplete = !task.completed;
      const updatedStatus: TaskStatus = updatedComplete ? "Done" : "To Do"; // need to be fixed;
      await updateTaskUi(task.id, {
        completed: updatedComplete,
        status: updatedStatus,
      });
      showToast(updatedComplete ? "Task marked as Done" : "Task reopened");
    },
    [showToast, tasks, updateTaskUi],
  );
  const openCreateTaskModal = useCallback(
    (projectId?: string, status: TaskStatus = "To Do") => {
      setCreateTaskDefaultProjectId(projectId ?? projects[0]?.id ?? null);
      setCreateTaskDefaultStatus(status);
      setCreateTaskModalOpen(true);
    },
    [projects],
  );
  const addComment = useCallback(
    async (taskId: string, content: string) => {
      if (!content.trim()) return;
      const newComment = await addTaskCommentClient(
        taskId,
        currentUser.id,
        content.trim(),
      );

      setTasks((prev) =>
        prev.map((t) =>
          t.id === taskId ? { ...t, comments: [...t.comments, newComment] } : t,
        ),
      );
      showToast("Comment added");
    },
    [currentUser.id, showToast],
  );
  const closeCreateTaskModal = useCallback(() => {
    setCreateTaskModalOpen(false);
  }, []);

  const toggleSubtask = useCallback(
    async (taskId: string, subTaskId: string) => {
      setTasks((prev) =>
        prev.map((task) => {
          if (task.id !== taskId) return task;
          return {
            ...task,
            subtasks: task.subtasks.map((s) =>
              s.id === subTaskId ? { ...s, completed: !s.completed } : s,
            ),
          };
        }),
      );
      await updateTaskClient(taskId, {});
    },
    [],
  );

  return (
    <TeamFlowContext.Provider
      value={{
        name,
        notifications,
        projects,
        unreadCount,
        sidebarCollapsed,
        setSidebarCollapsed,
        createProjectModalOpen,
        setCreateProjectModalOpen,
        toggleProjectStar,
        openInviteModal,
        currentUser,
        users,
        activity,
        tasks,
        globalSearch,
        setGlobalSearch,
        toggleTaskCompleted,
        showToast,
        toast,
        openCreateTaskModal,
        getUserById,
        updateTaskUi,
        toggleSubtask,
        addComment,
        createProject,
        createTaskModalOpen,
        setCreateTaskModalOpen,
        closeCreateTaskModal,
        createTaskDefaultProjectId,
        createTaskDefaultStatus,
        createTask,
        
      }}
    >
      {children}
    </TeamFlowContext.Provider>
  );
}

export function useTeamFlow() {
  const ctx = useContext(TeamFlowContext);
  if (!ctx) {
    throw new Error("useTeamFlow must be used inside TeamFlowProvider");
  }

  return ctx;
}
