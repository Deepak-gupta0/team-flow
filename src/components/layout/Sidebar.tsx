import React from "react";
import { useTeamFlow } from "@/context/teamflow-context";
import { usePathname } from "next/navigation";
import { Link } from "lucide-react";
import {
  CheckCircle2,
  FolderKanban,
  Home,
  Inbox,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Star,
  Zap,
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const {
    projects,
    unreadCount,
    sidebarCollapsed,
    setSidebarCollapsed,
    toggleProjectStar,
    setCreateProjectModalOpen,
    openInviteModal,
  } = useTeamFlow();

  const visibleProjects = projects.filter((p) => !p.archived).slice(0, 6);

  return (
    <aside
      className={`flex shrink-0 flex-col justify-between rounded-3xl border border-[#ECEDF2] bg-white p-3.5 shadow-shell transition-all duration-200 ${
        sidebarCollapsed ? "w-18.5" : "w-60"
      }`}
    >
      <div className="space-y-5">
        {/* Brand header */}
        <div className="flex items-center justify-between px-1 pt-0.5">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#5B4DF0] text-white shadow-xs">
              <Zap className="h-4 w-4 fill-current" />
            </span>
            {!sidebarCollapsed && (
              <span className="text-[15px] font-semibold tracking-tight text-[#111827]">
                TeamFlow
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-[#8A8FA3] transition hover:bg-[#F4F5F8] hover:text-[#111827]"
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Primary navigation */}
        <nav className="space-y-1">
          <SidebarLink
            href="/"
            label="Home"
            icon={<Home className="h-4 w-4" />}
            active={pathname === "/"}
            collapsed={sidebarCollapsed}
          />
          <SidebarLink
            href="/my-tasks"
            label="My Tasks"
            icon={<CheckCircle2 className="h-4 w-4" />}
            active={pathname.startsWith("/my-tasks")}
            collapsed={sidebarCollapsed}
          />
          <SidebarLink
            href="/inbox"
            label="Inbox"
            icon={<Inbox className="h-4 w-4" />}
            active={pathname.startsWith("/inbox")}
            collapsed={sidebarCollapsed}
            badge={unreadCount > 0 ? unreadCount : undefined}
          />
          <SidebarLink
            href="/projects"
            label="All Projects"
            icon={<FolderKanban className="h-4 w-4" />}
            active={pathname === "/projects"}
            collapsed={sidebarCollapsed}
          />
        </nav>

        {/* Projects list */}
        <div className="space-y-2">
          {!sidebarCollapsed && (
            <div className="flex items-center justify-between px-2">
              <Link
                href="/projects"
                className="text-[11px] font-semibold tracking-wider text-[#8A8FA3] uppercase hover:text-[#111827]"
              >
                Projects
              </Link>
              <button
                type="button"
                onClick={() => setCreateProjectModalOpen(true)}
                title="Create project"
                className="flex h-5 w-5 items-center justify-center rounded-md text-[#8A8FA3] transition hover:bg-[#F4F5F8] hover:text-[#111827]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          <div className="space-y-0.5">
            {visibleProjects.map((project) => {
              const active = pathname.startsWith(`/projects/${project.id}`);
              return (
                <div
                  key={project.id}
                  className={`group flex items-center justify-between rounded-xl px-2.5 py-2 text-[13px] transition ${
                    active
                      ? "bg-[#EEEAFF] font-medium text-[#5B4DF0]"
                      : "text-[#374151] hover:bg-[#F4F5F8]"
                  }`}
                >
                  <Link
                    href={`/projects/${project.id}`}
                    className="flex min-w-0 flex-1 items-center gap-2.5"
                  >
                    <span
                      style={{ backgroundColor: project.color }}
                      className="h-2 w-2 shrink-0 rounded-full"
                    />
                    {!sidebarCollapsed && (
                      <span className="truncate">{project.name}</span>
                    )}
                  </Link>
                  {!sidebarCollapsed && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        toggleProjectStar(project.id);
                      }}
                      aria-label={`Star ${project.name}`}
                      className={`ml-1 shrink-0 transition ${
                        project.starred
                          ? "text-[#F59E0B]"
                          : "text-[#C5C9D6] opacity-70 hover:text-[#8A8FA3] group-hover:opacity-100"
                      }`}
                    >
                      <Star
                        className={`h-3.5 w-3.5 ${
                          project.starred ? "fill-[#F59E0B]" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom invite card + status */}
      <div className="mt-6 space-y-3">
        {!sidebarCollapsed && (
          <div className="rounded-2xl border border-[#ECEDF2] bg-[#FAFBFD] p-3.5">
            <p className="text-[12px] font-semibold text-[#111827]">
              Invite teammates
            </p>
            <p className="mt-0.5 text-[11px] text-[#8A8FA3]">
              Collaborate in real time.
            </p>
            <button
              type="button"
              onClick={() => openInviteModal()}
              className="mt-3 w-full rounded-xl border border-[#ECEDF2] bg-white py-1.5 text-[12px] font-semibold text-[#5B4DF0] shadow-xs transition hover:bg-[#EEEAFF]"
            >
              Invite
            </button>
          </div>
        )}

        <div className="flex items-center gap-2 px-2 py-1">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#10B981]" />
          {!sidebarCollapsed && (
            <span className="text-[11px] text-[#8A8FA3]">
              All systems operational
            </span>
          )}
        </div>
      </div>
    </aside>
  );
}




function SidebarLink({
  href,
  label,
  icon,
  active,
  collapsed,
  badge,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
  active: boolean;
  collapsed: boolean;
  badge?: number;
}) {
  return (
    <Link
      href={href}
      title={collapsed ? label : undefined}
      className={`flex items-center justify-between rounded-xl px-2.5 py-2 text-[13px] transition ${
        active
          ? "bg-[#EEEAFF] font-medium text-[#5B4DF0]"
          : "text-[#374151] hover:bg-[#F4F5F8]"
      }`}
    >
      <span className="flex items-center gap-2.5">
        {icon}
        {!collapsed && <span>{label}</span>}
      </span>
      {!collapsed && badge !== undefined && (
        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E11D48] px-1.5 text-[11px] font-semibold text-white">
          {badge}
        </span>
      )}
    </Link>
  );
}
