"use client";
import WorkspaceHeaderActions from "@/components/layout/topbar";
import { AvatarStack } from "@/components/ui/avatar";
import { HealthBadge, PriorityBadge } from "@/components/ui/badges";
import { useTeamFlow } from "@/context/teamflow-context";
import { useTaskDrawer } from "@/hooks/use-task-drawer";
import { ActivityItem, Project, Task, User } from "@/types/teamflow";
import {
  AlertTriangle,
  CalendarDays,
  Check,
  CheckCircle2,
  CircleCheck,
  CircleDot,
  LayoutGrid,
  MessageSquare,
  MoreHorizontal,
  Paperclip,
  Star,
  UserPlus,
} from "lucide-react";
import Link from "next/link";

interface HomeDashboardClientProps {
  initialUser: User;
  initialProjects: Project[];
  initialTasks: Task[];
  initialActivity: ActivityItem[];
}

export default function HomeDashboardClient({
  initialActivity,
  initialProjects,
  initialTasks,
  initialUser,
}: HomeDashboardClientProps) {
  const {
    currentUser,
    users,
    projects,
    tasks,
    activity,
    globalSearch,
    toggleTaskCompleted,
    toggleProjectStar,
  } = useTeamFlow();

  const { openTask } = useTaskDrawer();

  const activeUser = currentUser ?? initialUser;
  const firstName = activeUser.name.split(" ")?.[0];
  const activeProjects = projects.length ? projects : initialProjects;
  const activeTasks = tasks.length ? tasks : initialTasks;
  const activeActivity = activity.length ? activity : initialActivity;
  const dueThisWeekCount = activeTasks.filter(
    (t) =>
      !t.completed && (t.dueBucket === "today" || t.dueBucket === "this_week"),
  ).length;
  const overDueCount = activeTasks.filter(
    (t) => t.dueBucket === "overdue",
  ).length;
  const openTasksCount = activeTasks.filter((t) => !t.completed).length;
  const completedCount = activeTasks.filter((t) => t.completed).length;

  const filteredDueSoon = activeTasks
    .filter((t) => !t.completed)
    .filter((t) =>
      globalSearch
        ? t.title.toLowerCase().includes(globalSearch.toLowerCase())
        : true,
    )
    .slice(0, 4);

  const recentProjects = activeProjects.filter((p) => !p.archived).slice(0, 3);
  const primaryProject = activeProjects[0];

  return (
    <div className="space-y-6">
      {/* Top workspace greeting bar matching 03HomeDashboard.png */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEEAFF] text-[#5B4DF0]">
            <LayoutGrid className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-[20px] font-semibold tracking-tight text-[#111827]">
                Good morning, {firstName}
              </h1>
              <span className="h-2 w-2 rounded-full bg-[#10B981]" />
              {primaryProject && (
                <button
                  type="button"
                  onClick={() => toggleProjectStar(primaryProject.id)}
                  aria-label="Star workspace"
                  className="text-[#8A8FA3] transition hover:text-[#F59E0B]"
                >
                  <Star
                    className={`h-4 w-4 ${
                      primaryProject.starred
                        ? "fill-[#F59E0B] text-[#F59E0B]"
                        : ""
                    }`}
                  />
                </button>
              )}
              <div className="ml-2 hidden sm:block">
                <AvatarStack users={users} max={4} extraCount={3} />
              </div>
            </div>
            <p className="text-[12px] text-[#8A8FA3]">
              Acme Inc • Updated 2h ago
            </p>
          </div>
        </div>

        <WorkspaceHeaderActions />
      </header>

      {/* 4 KPI Summary Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={<CircleDot className="h-4 w-4 text-[#5B4DF0]" />}
          iconBg="bg-[#EEEAFF]"
          value={20 + openTasksCount}
          label="Open tasks"
          sublabel="+4 this week"
        />
        <StatCard
          icon={<CalendarDays className="h-4 w-4 text-[#D97706]" />}
          iconBg="bg-[#FFE9D2]"
          value={5 + dueThisWeekCount}
          label="Due this week"
          sublabel={`${overDueCount + 2} overdue`}
        />
        <StatCard
          icon={<CheckCircle2 className="h-4 w-4 text-[#15803D]" />}
          iconBg="bg-[#D9F2E6]"
          value={146 + completedCount}
          label="Completed"
          sublabel="+12% vs last wk"
        />
        <StatCard
          icon={<AlertTriangle className="h-4 w-4 text-[#E11D48]" />}
          iconBg="bg-[#FFE1E8]"
          value={overDueCount + 2}
          label="Overdue"
          sublabel="Needs attention"
        />
      </section>

      {/* Middle 2-column grid: My tasks due soon + Recent activity */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-[#ECEDF2] bg-white p-5 shadow-card lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-[15px] font-semibold text-[#111827]">
              My tasks due soon
            </h2>
            <Link
              href="/my-tasks"
              className="text-[12px] font-medium text-[#5B4DF0] hover:underline"
            >
              View all
            </Link>
          </div>

          <div className="space-y-2.5">
            {filteredDueSoon.map((task) => {
              const proj = activeProjects.find((p) => p.id === task.projectId);
              return (
                <div
                  key={task.id}
                  onClick={() => openTask(task.id)}
                  className="flex cursor-pointer items-center justify-between rounded-xl border border-[#ECEDF2] px-4 py-3 transition hover:border-[#D5D8E6] hover:bg-[#FAFBFD]"
                >
                  <div className="flex items-center gap-3">
                    <CircleCheck
                      fill={task.completed ? "#308154" : "#fff"}
                      color={task.completed ? "#fffff" : "#a5a9ae"}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleTaskCompleted(task.id);
                      }}
                      aria-label={`Toggle ${task.title}`}
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full transitia5a9aeon `}
                    >
                      {task.completed && <Check className="h-2.5 w-2.5" />}
                    </CircleCheck>
                    <div>
                      <p className="text-[13px] font-medium text-[#111827]">
                        {task.title}
                      </p>
                      <p className="text-[11px] text-[#8A8FA3]">
                        {task.dueDate} • {proj?.name ?? "Workspace"}
                      </p>
                    </div>
                  </div>
                  <PriorityBadge priority={task.priority} />
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-[#ECEDF2] bg-white p-5 shadow-card">
          <h2 className="mb-4 text-[15px] font-semibold text-[#111827]">
            Recent activity
          </h2>

          <div className="space-y-4">
            {activeActivity.slice(0, 5).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => item.taskId && openTask(item.taskId)}
                className="flex w-full items-start justify-between gap-3 text-left transition hover:opacity-80"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F4F5F8] text-[#4B5563]">
                    {item.type === "assigned" ? (
                      <UserPlus className="h-3.5 w-3.5" />
                    ) : item.type === "comment" ? (
                      <MessageSquare className="h-3.5 w-3.5" />
                    ) : item.type === "status" ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <Paperclip className="h-3.5 w-3.5" />
                    )}
                  </span>
                  <div>
                    <p className="text-[13px] font-medium text-[#111827]">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-[#8A8FA3]">{item.timeAgo}</p>
                  </div>
                </div>
                {item.unread && (
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5B4DF0]" />
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Recent projects */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-[14px] font-semibold text-[#111827]">
            Recent projects
          </h2>
          <Link
            href="/projects"
            className="text-[12px] font-medium text-[#5B4DF0] hover:underline"
          >
            All projects
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {recentProjects.map((project) => {
            const memberUsers = project.members
              .map((m) => users.find((u) => u.id === m.userId))
              .filter(Boolean) as User[];
            return (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="block rounded-2xl border border-[#ECEDF2] bg-white p-4 shadow-card transition hover:border-[#D5D8E6]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      style={{ backgroundColor: project.color }}
                      className="h-2.5 w-2.5 rounded-full"
                    />
                    <span className="text-[14px] font-semibold text-[#111827]">
                      {project.name}
                    </span>
                  </div>
                  <HealthBadge health={project.health} />
                </div>

                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#ECEDF2]">
                  <div
                    style={{
                      width: `${project.progress}%`,
                      backgroundColor: project.color,
                    }}
                    className="h-full rounded-full"
                  />
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <AvatarStack users={memberUsers} max={3} extraCount={5} />
                  <span className="text-[12px] text-[#8A8FA3]">
                    {project.taskCount} tasks
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function StatCard({
  icon,
  iconBg,
  value,
  label,
  sublabel,
}: {
  icon: React.ReactNode;
  iconBg: string;
  value: number;
  label: string;
  sublabel: string;
}) {
  return (
    <div className="rounded-2xl border border-[#ECEDF2] bg-white p-4 shadow-card">
      <div className="flex items-center justify-between">
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-xl ${iconBg}`}
        >
          {icon}
        </span>
        <MoreHorizontal className="h-4 w-4 text-[#8A8FA3]" />
      </div>
      <p className="mt-4 text-[26px] leading-none font-bold tracking-tight text-[#111827]">
        {value}
      </p>
      <p className="mt-1.5 text-[13px] font-medium text-[#111827]">{label}</p>
      <p className="mt-0.5 text-[11px] text-[#8A8FA3]">{sublabel}</p>
    </div>
  );
}
