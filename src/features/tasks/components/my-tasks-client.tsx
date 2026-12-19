"use client"
import { PriorityBadge } from "@/components/ui/badges";
import { useTeamFlow } from "@/context/teamflow-context";
import { EmptyState } from "@/features/projects/utility-states";
import { useTaskDrawer } from "@/hooks/use-task-drawer";
import { Priority, Task } from "@/types/teamflow";
import { Check, ChevronDown, ChevronRight, Filter, Plus } from "lucide-react";
import { useMemo, useState } from "react";

type MyTasksTab = "all" | "today" | "overdue" | "completed";

export function MyTasksClient({ initialTasks }: { initialTasks: Task[] }) {
  const {
    tasks,
    currentUser,
    projects,
    openCreateTaskModal,
    toggleTaskCompleted,
  } = useTeamFlow();
  const { openTask } = useTaskDrawer();

  const [tab, setTab] = useState<MyTasksTab>("all");
  const [priorityFilter, setPriorityFilter] = useState<"All" | Priority>("All");
  const [collapsedGroups, setCollapsedGroups] = useState<
    Record<string, boolean>
  >({});

  const myTasks = useMemo(() => {
    const source = tasks.length > 0 ? tasks : initialTasks;

    return source
      .filter((t) => t.assigneeId === currentUser.id)
      .filter((t) =>
        priorityFilter === "All" ? true : t.priority === priorityFilter,
      );
  }, [tasks, currentUser.id, priorityFilter, initialTasks]);

  const openList = tasks.filter((t) => !t.completed);
  const dueTodayCount = openList.filter((t) => t.dueBucket === "today").length;

  const filteredByTab = useMemo(() => {
    // tabs -> all, today, overdue, completed ;
    if (tab === "today") return openList.filter((t) => t.dueBucket === "today");
    if (tab === "overdue")
      return openList.filter((t) => t.dueBucket === "overdue");
    if (tab === "completed") return openList.filter((t) => t.completed);
    return myTasks;
  }, [tab, openList, myTasks]);

  const groups = [
    {
      id: "today",
      label: "Today",
      items: filteredByTab.filter(
        (t) => !t.completed && t.dueBucket === "today",
      ),
    },
    {
      id: "this_week",
      label: "This week",
      items: filteredByTab.filter(
        (t) =>
          !t.completed &&
          (t.dueBucket === "this_week" || t.dueBucket === "overdue"),
      ),
    },
    {
      id: "later",
      label: "Later",
      items: filteredByTab.filter(
        (t) => !t.completed && t.dueBucket === "later",
      ),
    },
    {
      id: "completed",
      label: "Completed",
      items: filteredByTab.filter((t) => t.completed),
    },
  ].filter((g) => g.items.length > 0);

  return (
    <div className="space-y-6">
      {/* Header matching 10MyTasks.png */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[20px] font-semibold tracking-tight text-[#111827]">
            My Tasks
          </h1>
          <p className="mt-0.5 text-[12px] text-[#8A8FA3]">
            {openList.length} open • {dueTodayCount} due today
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="relative flex items-center">
            <Filter className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#8A8FA3]" />
            <select
              value={priorityFilter}
              onChange={(e) =>
                setPriorityFilter(e.target.value as "All" | Priority)
              }
              aria-label="Filter tasks"
              className="h-9 rounded-xl border border-[#ECEDF2] bg-white pr-3 pl-8 text-[13px] font-medium text-[#111827] focus:border-[#5B4DF0] focus:outline-none"
            >
              <option value="All">Filter</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <button
            type="button"
            onClick={() => openCreateTaskModal()}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#5B4DF0] px-4 text-[13px] font-medium text-white transition hover:bg-[#4A3CE0]"
          >
            <Plus className="h-4 w-4" />
            New task
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex items-center gap-5 border-b border-[#ECEDF2]">
        {(
          [
            ["all", "All"],
            ["today", "Today"],
            ["overdue", "Overdue"],
            ["completed", "Completed"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`relative pb-2.5 text-[13px] font-medium transition ${
              tab === id
                ? "text-[#5B4DF0]"
                : "text-[#8A8FA3] hover:text-[#111827]"
            }`}
          >
            {label}
            {tab === id && (
              <span className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-[#5B4DF0]" />
            )}
          </button>
        ))}
      </div>

      {/* Grouped lists */}
      {groups.length === 0 ? (
        <EmptyState
          icon="tasks"
          title="No tasks here"
          description="All caught up! Add a task or enjoy the calm."
          actionLabel="Add task"
          onAction={() => openCreateTaskModal()}
        />
      ) : (
        <div className="space-y-6">
          {groups.map((group) => {
            const collapsed = collapsedGroups[group.id];
            const isCompletedGroup = group.id === "completed";

            return (
              <section key={group.id} className="space-y-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setCollapsedGroups((prev) => ({
                      ...prev,
                      [group.id]: !prev[group.id],
                    }))
                  }
                  className="flex items-center gap-2 text-[13px] font-semibold text-[#111827]"
                >
                  {collapsed ? (
                    <ChevronRight className="h-3.5 w-3.5 text-[#8A8FA3]" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5 text-[#8A8FA3]" />
                  )}
                  <span>{group.label}</span>
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F4F5F8] px-1.5 text-[11px] font-medium text-[#8A8FA3]">
                    {group.items.length}
                  </span>
                </button>

                {!collapsed && (
                  <div className="space-y-2">
                    {group.items.map((task) => {
                      const proj = projects.find(
                        (p) => p.id === task.projectId,
                      );
                      return (
                        <div
                          key={task.id}
                          onClick={() => openTask(task.id)}
                          className={`flex cursor-pointer items-center justify-between rounded-xl border border-[#ECEDF2] px-4 py-3 transition hover:border-[#D5D8E6] hover:bg-[#FAFBFD] ${
                            isCompletedGroup
                              ? "bg-[#FAFBFD] opacity-75"
                              : "bg-white"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleTaskCompleted(task.id);
                              }}
                              aria-label={`Toggle ${task.title}`}
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition ${
                                task.completed
                                  ? "border-[#5B4DF0] bg-[#5B4DF0] text-white"
                                  : "border-[#D1D5DB] bg-white hover:border-[#5B4DF0]"
                              }`}
                            >
                              {task.completed && (
                                <Check className="h-2.5 w-2.5" />
                              )}
                            </button>
                            <div>
                              <p
                                className={`text-[13px] font-medium ${
                                  task.completed
                                    ? "text-[#8A8FA3] line-through"
                                    : "text-[#111827]"
                                }`}
                              >
                                {task.title}
                              </p>
                              <p className="text-[11px] text-[#8A8FA3]">
                                {proj?.name ?? "Workspace"} • {task.dueDate}
                              </p>
                            </div>
                          </div>

                          {!task.completed && (
                            <PriorityBadge priority={task.priority} />
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
