import WorkspaceHeaderActions from "@/components/layout/topbar";
import { AvatarStack } from "@/components/ui/avatar";
import { ProjectIconBadge } from "@/components/ui/project-icon";
import { useTeamFlow } from "@/context/teamflow-context";
import { Priority, Project, Task, User } from "@/types/teamflow";
import { ArrowUpDown, Filter, Layers, SlidersHorizontal, Star } from "lucide-react";
import { usePathname, useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

type ProjectTab =
  | "overview"
  | "list"
  | "board"
  | "timeline"
  | "calendar"
  | "members"
  | "settings";

const TABS: Array<{ id: ProjectTab; label: string }> = [
  { id: "overview", label: "OverView" },
  { id: "list", label: "List" },
  { id: "board", label: "Board" },
  { id: "timeline", label: "TimeLine" },
  { id: "calendar", label: "Calendar" },
  { id: "members", label: "Member" },
  { id: "settings", label: "Settings" },
];

export default function ProjectWorkspaceClient({
  initialProject,
  initialTasks,
}: {
  initialProject: Project;
  initialTasks: Task[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const { projects, tasks, users, globalSearch, toggleProjectStar, showToast } =
    useTeamFlow();

  const activeTab = (searchParams.get("tab") as ProjectTab) || "board";

  const [priorityFilter, setPriorityFilter] = useState<Priority | "All">("All");
  const [sortsBy, setSortsBy] = useState<"default" | "priority" | "title">(
    "default",
  );

  const project =
    projects.find((p) => p.id === initialProject.id) ?? initialProject;

  const projectTasks = useMemo(() => {
    const source = tasks.length ? tasks : initialTasks;
    const filtered = tasks
      .filter((t) => t.projectId === project.id)
      .filter((t) =>
        globalSearch
          ? t.title.toLowerCase().includes(globalSearch.toLowerCase()) ||
            t.key.toLowerCase().includes(globalSearch.toLowerCase())
          : true,
      )
      .filter((t) =>
        priorityFilter === "All" ? true : t.priority === priorityFilter,
      );

    if (sortsBy === "title") {
      return [...filtered].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortsBy === "priority") {
      const rank: Record<Priority, number> = { Low: 0, Medium: 1, High: 2 };
      return [...filtered].sort((a, b) => rank[b.priority] - rank[a.priority]);
    }
    return filtered;
  }, [tasks, initialTasks, globalSearch, priorityFilter, project.id]);

  const memberUsers = project.members
    .map((m) => users.find((u) => u.id === m.userId))
    .filter(Boolean) as User[];

  const switchTab = (tab: ProjectTab) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", tab);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };


  return <div className="space-y-5">
      {/* Project Header matching 06ProjectBoard.png & 07ProjectListView.png */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <ProjectIconBadge icon={project.icon} color={project.color} />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-[20px] font-semibold tracking-tight text-[#111827]">
                {project.name}
              </h1>
              <span className="h-2 w-2 rounded-full bg-[#10B981]" />
              <button
                type="button"
                onClick={() => toggleProjectStar(project.id)}
                aria-label="Star project"
                className="text-[#8A8FA3] transition hover:text-[#F59E0B]"
              >
                <Star
                  className={`h-4 w-4 ${
                    project.starred ? "fill-[#F59E0B] text-[#F59E0B]" : ""
                  }`}
                />
              </button>
              <div className="ml-2 hidden sm:block">
                <AvatarStack users={memberUsers} max={4} extraCount={3} />
              </div>
            </div>
            <p className="text-[12px] text-[#8A8FA3]">
               {project.updatedAt}
            </p>
          </div>
        </div>

        <WorkspaceHeaderActions projectId={project.id} />
      </header>

      {/* Navigation Tabs */}
      <nav className="flex items-center gap-6 overflow-x-auto border-b border-[#ECEDF2]">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => switchTab(tab.id)}
              className={`relative pb-3 text-[13px] font-medium whitespace-nowrap transition ${
                isActive
                  ? "text-[#5B4DF0]"
                  : "text-[#6B7280] hover:text-[#111827]"
              }`}
            >
              {tab.label}
              {isActive && (
                <span className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-[#5B4DF0]" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Toolbar for Board & List tabs */}
      {(activeTab === "board" || activeTab === "list") && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex items-center">
              <Filter className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#8A8FA3]" />
              <select
                value={priorityFilter}
                onChange={(e) =>
                  setPriorityFilter(e.target.value as "All" | Priority)
                }
                aria-label="Filter by priority"
                className="h-8 rounded-xl border border-[#ECEDF2] bg-white pr-3 pl-8 text-[12px] font-medium text-[#111827] focus:border-[#5B4DF0] focus:outline-none"
              >
                <option value="All">Filter</option>
                <option value="High">High Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="Low">Low Priority</option>
              </select>
            </div>

            <div className="relative flex items-center">
              <ArrowUpDown className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#8A8FA3]" />
              <select
                value={sortsBy}
                onChange={(e) =>
                  setSortsBy(
                    e.target.value as "default" | "priority" | "title"
                  )
                }
                aria-label="Sort tasks"
                className="h-8 rounded-xl border border-[#ECEDF2] bg-white pr-3 pl-8 text-[12px] font-medium text-[#111827] focus:border-[#5B4DF0] focus:outline-none"
              >
                <option value="default">Sort</option>
                <option value="priority">Priority</option>
                <option value="title">Title (A-Z)</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => showToast("Grouped by Status")}
              className="inline-flex h-8 items-center gap-1.5 rounded-xl border border-[#ECEDF2] bg-white px-3 text-[12px] font-medium text-[#111827] transition hover:bg-[#FAFBFD]"
            >
              <Layers className="h-3.5 w-3.5 text-[#8A8FA3]" />
              Group by
            </button>

            <button
              type="button"
              onClick={() => showToast("Board fields customized")}
              className="inline-flex h-8 items-center gap-1.5 rounded-xl border border-[#ECEDF2] bg-white px-3 text-[12px] font-medium text-[#111827] transition hover:bg-[#FAFBFD]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#8A8FA3]" />
              Customize
            </button>
          </div>

          <span className="text-[12px] text-[#8A8FA3]">
            {project.taskCount} tasks • {project.progress}% complete
          </span>
        </div>
      )}

      {/* Active View */}
     
    </div>
}
