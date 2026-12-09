import { useTeamFlow } from "@/context/teamflow-context";
import { ActivityItem, Project, Task, User } from "@/types/teamflow";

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

  const activeUser = currentUser ?? initialUser;
  const activeProjects = projects.length ? projects : initialProjects;
  const activeTasks = tasks.length ? tasks : initialTasks;
  const activeActivity = activity.length ? activity : initialActivity;
  const dueThisWeekCount = activeTasks.filter(
    (t) =>
      !(t.completed) && (t.dueBucket === "today" || t.dueBucket === "this_week"),
  );
  const overDueCount = activeTasks.filter((t) => t.dueBucket === "overdue").length;
  

  return <div>HomeDashboardClient</div>;
}
