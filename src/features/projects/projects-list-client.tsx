"use client"
import { AvatarStack } from "@/components/ui/avatar";
import { HealthBadge } from "@/components/ui/badges";
import { useTeamFlow } from "@/context/teamflow-context";
import { Project, ProjectHealth, User } from "@/types/teamflow";
import { Filter, Plus, Search, Star } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { EmptyState } from "./utility-states";
import { ProjectIconBadge } from "@/components/ui/project-icon";

export default function ProjectsListClient({
  initialProjects,
}: {
  initialProjects: Project[];
}) {
  const {
    projects,
    users,
    toggleProjectStar,
    setCreateProjectModalOpen,
  } = useTeamFlow();

  const [query, setQuery] = useState("");
  const [healthFilter, setHealthFilter] = useState<"All" | ProjectHealth>(
    "All",
  );

  const activeProjects = (
    projects.length > 0 ? projects : initialProjects
  ).filter((p) => !p.archived);

  const filteredProjects = useMemo(() => {
    return activeProjects.filter((p) => {
      const matchesQuery =
        !query.trim() ||
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase());
      const matchesHealth =
        healthFilter === "All" || p.health === healthFilter;
      return matchesQuery && matchesHealth;
    });
  }, [activeProjects, healthFilter, query]);

  const starredCount = activeProjects.filter((p) => p.starred).length;


  return (
    <div className="space-y-6">
      {/* Header matching 04ProjectsList.png */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[20px] font-semibold tracking-tight text-[#111827]">
            Projects
          </h1>
          <p className="mt-0.5 text-[12px] text-[#8A8FA3]">
            {activeProjects.length} projects • {starredCount} starred
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#8A8FA3]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects..."
              className="h-9 w-52 rounded-xl border border-[#ECEDF2] bg-[#FAFBFD] pr-3 pl-8 text-[13px] text-[#111827] placeholder:text-[#8A8FA3] focus:border-[#5B4DF0] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="relative flex items-center">
            <Filter className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#8A8FA3]" />
            <select
              value={healthFilter}
              onChange={(e) =>
                setHealthFilter(e.target.value as "All" | ProjectHealth)
              }
              aria-label="Filter projects by status"
              className="h-9 rounded-xl border border-[#ECEDF2] bg-white pr-3 pl-8 text-[13px] font-medium text-[#111827] focus:border-[#5B4DF0] focus:outline-none"
            >
              <option value="All">Filter</option>
              <option value="On Track">On Track</option>
              <option value="At Risk">At Risk</option>
              <option value="Off Track">Off Track</option>
            </select>
          </div>

          <Link
            href="/projects/new"
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#5B4DF0] px-4 text-[13px] font-medium text-white transition hover:bg-[#4A3CE0]"
          >
            <Plus className="h-4 w-4" />
            New project
          </Link>
        </div>
      </header>

      {filteredProjects.length === 0 ? (
        <EmptyState
          icon="projects"
          title="No projects yet"
          description="Create your first project to start organizing work."
          actionLabel="New project"
          onAction={() => setCreateProjectModalOpen(true)}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => {
            const memberUsers = project.members
              .map((m) => users.find((u) => u.id === m.userId))
              .filter(Boolean) as User[];

            return (
              <div
                key={project.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#ECEDF2] bg-white p-5 shadow-card transition hover:border-[#D5D8E6]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/projects/${project.id}`}
                      className="flex items-center gap-3"
                    >
                      <ProjectIconBadge
                        icon={project.icon}
                        color={project.color}
                      />
                      <span className="text-[15px] font-semibold text-[#111827] group-hover:text-[#5B4DF0]">
                        {project.name}
                      </span>
                    </Link>

                    <button
                      type="button"
                      onClick={() => toggleProjectStar(project.id)}
                      aria-label={`Star ${project.name}`}
                      className="text-[#C5C9D6] transition hover:text-[#F59E0B]"
                    >
                      <Star
                        className={`h-4 w-4 ${
                          project.starred ? "fill-[#F59E0B] text-[#F59E0B]" : ""
                        }`}
                      />
                    </button>
                  </div>

                  <p className="mt-3 text-[13px] leading-relaxed text-[#6B7280]">
                    {project.description}
                  </p>

                  <div className="mt-3">
                    <HealthBadge health={project.health} />
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#ECEDF2]">
                      <div
                        style={{
                          width: `${project.progress}%`,
                          backgroundColor: project.color,
                        }}
                        className="h-full rounded-full"
                      />
                    </div>
                    <span className="text-[12px] font-medium text-[#111827]">
                      {project.progress}%
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <AvatarStack users={memberUsers} max={3} extraCount={4} />
                    <span className="text-[12px] text-[#8A8FA3]">
                      {project.taskCount} tasks
                    </span>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Dashed Start something new card */}
          <Link
            href="/projects/new"
            className="flex min-h-52.5 flex-col items-center justify-center rounded-2xl border border-dashed border-[#D6D9E6] bg-[#FAFBFD] p-6 text-center transition hover:border-[#5B4DF0] hover:bg-[#F5F4FF]"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EEEAFF] text-[#5B4DF0]">
              <Plus className="h-5 w-5" />
            </span>
            <p className="mt-3 text-[14px] font-semibold text-[#111827]">
              Start something new
            </p>
            <p className="mt-1 text-[12px] text-[#8A8FA3]">
              Create a project to organize tasks.
            </p>
          </Link>
        </div>
      )}
    </div>
  );
}
