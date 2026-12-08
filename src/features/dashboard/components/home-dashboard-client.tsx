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

  const {currentUser, users, projects, } = useTeamFlow();



  return <div>HomeDashboardClient</div>;
}
