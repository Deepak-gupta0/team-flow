import { Priority, ProjectHealth, TaskStatus } from "@/types/teamflow";

const PRIORITY_STYLES: Record<Priority, string> = {
  Low: "bg-[#E0F2FE] text-[#0284C7]",
  Medium: "bg-[#FFE9D2] text-[#D97706]",
  High: "bg-[#EEEAFF] text-[#5B4DF0]",
};

const PRIORITY_DOTS: Record<Priority, string> = {
  Low: "bg-[#0284C7]",
  Medium: "bg-[#D97706]",
  High: "bg-[#5B4DF0]",
};

export function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${PRIORITY_STYLES[priority]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${PRIORITY_DOTS[priority]}`} />
      {priority}
    </span>
  );
}

const STATUS_STYLES: Record<TaskStatus, string> = {
  "To Do": "bg-[#F3F4F6] text-[#4B5563]",
  "In Progress": "bg-[#EEEAFF] text-[#5B4DF0]",
  "In Review": "bg-[#FFE9D2] text-[#D97706]",
  Done: "bg-[#D9F2E6] text-[#15803D]",
};

const STATUS_DOTS: Record<TaskStatus, string> = {
  "To Do": "bg-[#6B7280]",
  "In Progress": "bg-[#5B4DF0]",
  "In Review": "bg-[#D97706]",
  Done: "bg-[#15803D]",
};

export function StatusBadge({ status }: { status: TaskStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${STATUS_STYLES[status]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${STATUS_DOTS[status]}`} />
      {status}
    </span>
  );
}

const HEALTH_STYLES: Record<ProjectHealth, string> = {
  "On Track": "bg-[#D9F2E6] text-[#15803D]",
  "At Risk": "bg-[#FEF3C7] text-[#B45309]",
  "Off Track": "bg-[#FFE1E8] text-[#E11D48]",
};

const HEALTH_DOTS: Record<ProjectHealth, string> = {
  "On Track": "bg-[#15803D]",
  "At Risk": "bg-[#D97706]",
  "Off Track": "bg-[#E11D48]",
};

export function HealthBadge({ health }: { health: ProjectHealth }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${HEALTH_STYLES[health]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${HEALTH_DOTS[health]}`} />
      {health}
    </span>
  );
}
