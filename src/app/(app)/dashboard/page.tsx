import DashBoardProjectItems from "@/components/DashBoardProjectItems";
import DueTasks from "@/components/DueTasks";
import ProjectProgress from "@/components/ProjectProgress";
import TaskBox from "@/components/TaskBox";

interface ProjectDataInterface {
  id: string;
  name: string;
  collegueImg: string[];
  status: "On Track" | "At Risk" | "Off Track";
  collegeCount: number;
  progress: number;
  tasksCount: number;
}

const page = () => {
  const projectData = [
    {
      id: "hfduygf",
      name: "User Authentication System",
      collegueImg: [
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=60",
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=60",
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=60",
      ],
      status: "On Track",
      collegeCount: 5,
      progress: 75,
      tasksCount: 24,
    },
    {
      id: "hfduygfiir",
      name: "E-Commerce Dashboard",
      collegueImg: [
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=60",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=60",
        "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&q=60",
      ],
      status: "At Risk",
      collegeCount: 4,
      progress: 45,
      tasksCount: 18,
    },
    {
      id: "hfdugfgfygf",
      name: "Social Media Platform",
      collegueImg: [
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=60",
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&q=60",
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=60",
      ],
      status: "Off Track",
      collegeCount: 6,
      progress: 25,
      tasksCount: 32,
    },
  ] satisfies ProjectDataInterface[];

  return (
    <div className="flex flex-col">
      {/* ROW 1 OF DASHBOARD PAGE */}
      <div className="rowNo-1">
        <TaskBox
          totalActiveTasks={24}
          totalCompletedTasks={148}
          totalPendingTasks={12}
          totalProjects={3}
        />
      </div>
      {/* ROW 2 OF DASHBOARD PAGE */}

      <div className="rowNo-2 flex gap-2">
        <div>
          <DueTasks />
        </div>
        <div className="flex-1 ">
          <ProjectProgress completed={20} inProgress={7} toDo={11} />
        </div>
      </div>

      {/* ROW 1 OF DASHBOARD PAGE */}

      <div className="flex flex-col gap-2">
        <div className="text-black text-lg font-bold">Recent projects</div>
        <DashBoardProjectItems projectArrayData={projectData} />
      </div>
    </div>
  );
};

export default page;
