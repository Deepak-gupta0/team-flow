import { useTeamFlow } from "@/context/teamflow-context";
import { Priority, Project, Task } from "@/types/teamflow";
import { usePathname, useSearchParams } from "next/navigation";
import { useRouter } from "next/router";
import { useState } from "react";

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
  const SearchParams = useSearchParams()


  const { projects, tasks, users, globalSearch, toggleProjectStar, showToast } =
    useTeamFlow();

  const activeTab = (SearchParams.get("tab") as ProjectTab) || "board";

  const [priorityFilter, setPriorityFilter] = useState<Priority | "All">("All");
  const [sortsBy, setSortsBy] = useState<"default" | "priority" | "title">("default");

   const project =
    projects.find((p) => p.id === initialProject.id) ?? initialProject; 

  // const projectTasks = tasks.

  return <div>project-workspace-client</div>;
}
