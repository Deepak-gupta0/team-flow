import { Circle } from "lucide-react";
import ProgressBar from "./ProgressBar";
import aiGirl from "@/svg/ai-generated-7894413_1280.webp";
import AvatarStack from "./AvatarStack";

interface ProjectDataInterface {
  id: string;
  name: string;
  collegueImg: string[];
  status: "On Track" | "At Risk" | "Off Track";
  collegeCount: number;
  progress: number;
  tasksCount: number;
}

interface DashBoardProjectItemsProps {
  projectArrayData: ProjectDataInterface[];
}

const DashBoardProjectItems = (
  DashboardProjObj: DashBoardProjectItemsProps,
) => {
  const imageList = [aiGirl, aiGirl, aiGirl, aiGirl, aiGirl, aiGirl, aiGirl];
  const { projectArrayData } = DashboardProjObj;

  return (
    <div className="project-list flex w-full justify-between">
      {projectArrayData?.map((el, i) => (
        <div key={el.id} className="project border shadow-md rounded-xl p-3 w-95 flex flex-col gap-3.5 bg-white">
          <div className="flex justify-between">
            <div className="flex items-center gap-1">
              <Circle size={15} fill="#822bfb" stroke="none" />
              <h4 className="text-lg text-black font-bold">{el.name}</h4>
            </div>
            <button className="px-3 py-1 rounded-xl bg-[#70f56b]/40 flex items-center gap-1.5">
              <Circle size={10} fill="#27ad70" stroke="none" />
              <p className="text-[#27ad70]">{el.status}</p>
            </button>
          </div>

          <div className="progess-barr-profile">
            <ProgressBar progress={el.progress} color="#822bfb" />
          </div>

          <div className="flex justify-between">
            <div className="profiles">
              <div className="flex items-center">
                <AvatarStack images={el.collegueImg}/>
              </div>
            </div>
            <button className="tasks-count text-sm text-gray-700 ">
              {el.tasksCount}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashBoardProjectItems;
