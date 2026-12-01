interface RingInterface {
  color: string;
  pct: number;
}

interface TaskInterface {
  completed: number;
  inProgress: number;
  toDo: number;
}

interface DonutProps {
  size?: number;
  stroke?: number;
  percent: number;
  RING: RingInterface[];
}

const calcPercentage = ({ completed, inProgress, toDo }: TaskInterface) => {
  const sum = completed + inProgress + toDo;

  if (sum === 0) {
    return {
      completed: 0,
      inProgress: 0,
      toDo: 0,
    };
  }

  return {
    completed: Math.round((completed * 100) / sum),
    inProgress: Math.round((inProgress * 100) / sum),
    toDo:
      100 -
      Math.round((completed * 100) / sum) -
      Math.round((inProgress * 100) / sum),
  };
};

function Donut({ size = 170, stroke = 26, percent = 0, RING }: DonutProps) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const gap = 1.5;
  let offset = 0;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        role="img"
        aria-label={`Overall progress ${percent}%`}
      >
        {RING.map((seg, i) => {
          const len = (seg.pct / 100) * c;

          const element = (
            <circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={seg.color}
              strokeWidth={stroke}
              strokeDasharray={`${Math.max(len - gap, 0)} ${c}`}
              strokeDashoffset={-offset}
            />
          );

          offset += len;
          return element;
        })}
      </svg>

      <div className="absolute inset-0 flex items-center justify-center text-[32px] font-bold text-slate-900">
        {percent}%
      </div>
    </div>
  );
}

export default function ProjectProgress({
  completed = 0,
  inProgress = 0,
  toDo = 0,
}: TaskInterface) {
  const task = calcPercentage({
    completed,
    inProgress,
    toDo,
  });

  const RING: RingInterface[] = [
    { color: "#1f6feb", pct: task.completed },
    { color: "#22a34a", pct: task.inProgress },
    { color: "#f5922b", pct: task.toDo },
  ];

  const STATS = [
    { label: "Completed", value: completed, color: "#1f6feb" },
    { label: "In Progress", value: inProgress, color: "#22a34a" },
    { label: "To Do", value: toDo, color: "#f5922b" },
  ];

  return (
    <div className="m-2 h-87 w-full max-w-full box-border rounded-[20px] bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.08)]">
      {/* Header */}
      <div className="mb-4.5 flex items-center gap-2.5">
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="12" width="5" height="9" rx="1.5" fill="#1f6feb" />
          <rect x="10" y="7" width="5" height="14" rx="1.5" fill="#1f6feb" />
          <rect x="17" y="3" width="5" height="18" rx="1.5" fill="#1f6feb" />
        </svg>

        <h3 className="m-0 text-xl font-bold text-slate-900">
          Project Progress
        </h3>
      </div>

      {/* Body */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col items-center gap-2">
          <Donut percent={task.completed} RING={RING} size={170} stroke={26} />

          <span className="text-[13px] text-slate-500">Overall Progress</span>
        </div>

        <ul className="m-0 flex-1 list-none p-0">
          {STATS.map((s) => (
            <li
              key={s.label}
              className="mb-3.5 flex items-center gap-2.5 text-base text-slate-800"
            >
              <span
                className="h-3.5 w-3.5 shrink-0 rounded-full"
                style={{ backgroundColor: s.color }}
              />

              <span className="flex-1">{s.label}</span>

              <strong className="font-bold">{s.value}</strong>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
