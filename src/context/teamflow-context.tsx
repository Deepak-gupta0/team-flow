"use client";
import React, { createContext, useCallback, useContext, useState } from "react";
import { InboxNotification, Project, User } from "@/types/teamflow";
import {
  CURRENT_USER_ID,
  MOCK_INBOX_NOTIFICATIONS,
  MOCK_PROJECTS,
  MOCK_USERS,
} from "@/data/mock-data";
import { updateProjectClient } from "@/services/project-service";

interface TeamFlowContextValue {
  name: string;
  currentUser: () => User;
  projects: Project[];
  notifications: InboxNotification[];
  unreadCount: number;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
  openInviteModal: (projectId?: string) => void;
  users: User[];
  setUsers: (userId: string) => void;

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
  const [notifications, setNotifications] = useState<InboxNotification[] | []>(
    MOCK_INBOX_NOTIFICATIONS,
  );
  const unreadCount = notifications.filter((n) => n.unread).length;
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [createProjectModalOpen, setCreateProjectModalOpen] =
    useState<boolean>(false);
  const [inviteProjectId, setInviteProjectId] = useState<string | null>(null);
  const [inviteModalOpen, setInviteModalOpen] = useState(false);

  const toggleProjectStar = useCallback(
    async (projectId: string) => {
      const target = projects.find((p) => p.id === projectId);
      if (!target) return;
      const nextStar = !target.starred;
      setProjects((projectList) =>
        projectList.map((p) =>
          p.id === projectId ? { ...p, starred: nextStar } : p,
        ),
      );
      await updateProjectClient(projectId, { starred: nextStar });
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

  const currentUser = useCallback(() => {
    return users.find((u) => u.id === CURRENT_USER_ID) ?? users[0];
  }, [CURRENT_USER_ID]);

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
        setUsers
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
