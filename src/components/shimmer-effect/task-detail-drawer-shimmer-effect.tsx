// TaskDrawerSkeleton.jsx
// TeamFlow task detail drawer ka shimmer (loading) UI — Tailwind + JSX
// Use: <TaskDrawerSkeleton /> jab tak task ki details load ho rahi ho.

const Bar = ({ className = "" }) => (
  <div className={`tf-shimmer rounded-md ${className}`} />
);

const Circle = ({ className = "" }) => (
  <div className={`tf-shimmer rounded-full ${className}`} />
);

const Box = ({ className = "" }) => (
  <div className={`tf-shimmer rounded-xl ${className}`} />
);

/* Label upar, field neeche (Status, Assignee, Priority, Due date) */
const Field = ({ labelWidth = "w-12", children }: {labelWidth: string, children: React.ReactNode}) => (
  <div className="space-y-2">
    <Bar className={`h-3 ${labelWidth}`} />
    {children}
  </div>
);

const SubtaskRowSkeleton = ({ labelWidth = "w-40" }) => (
  <div className="flex items-center gap-3">
    <Circle className="h-5 w-5 shrink-0" />
    <Bar className={`h-3.5 ${labelWidth}`} />
  </div>
);

export default function TaskDetailDrawerShimmerEffect() {
  return (
    <aside
      className="fixed right-0 top-0 flex h-screen w-full max-w-120 scrollbar-none flex-col overflow-hidden bg-white shadow-xl"
      aria-busy="true"
      aria-label="Loading task details"
    >
      {/* Shimmer animation — isi file mein hai, alag config ki zarurat  nahi */}
      <style>{`
        .tf-shimmer {
          background: linear-gradient(
            90deg,
            #eceef4 25%,
            #f8f9fc 50%,
            #eceef4 75%
          );
          background-size: 200% 100%;
          animation: tf-shimmer 1.4s ease-in-out infinite;
        }
        @keyframes tf-shimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .tf-shimmer { animation: none; }
        }
      `}</style>

      {/* Header: task id + bell / link / close */}
      <div className="flex items-center justify-between border-b border-slate-100 px-8 py-5">
        <Box className="h-7 w-16 rounded-full" />
        <div className="flex items-center gap-6">
          <Bar className="h-5 w-5" />
          <Bar className="h-5 w-5" />
          <Bar className="h-5 w-5" />
        </div>
      </div>

      <div className="flex-1 space-y-8 overflow-hidden px-8 py-8">
        {/* Title */}
        <Bar className="h-8 w-3/4" />

        {/* Status / Assignee / Priority / Due date */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-6">
          <Field labelWidth="w-12">
            <Box className="h-10 w-full" />
            <Box className="h-7 w-20 rounded-full" />
          </Field>

          <Field labelWidth="w-16">
            <div className="flex items-center gap-2">
              <Circle className="h-8 w-8 shrink-0 rounded-lg" />
              <Box className="h-10 w-full" />
            </div>
          </Field>

          <Field labelWidth="w-12">
            <div className="flex items-center gap-3">
              <Box className="h-7 w-16 rounded-full" />
              <Box className="h-9 w-24" />
            </div>
          </Field>

          <Field labelWidth="w-16">
            <div className="flex items-center gap-2">
              <Bar className="h-5 w-5" />
              <Bar className="h-4 w-28" />
            </div>
          </Field>
        </div>

        {/* Description */}
        <div className="space-y-3">
          <Bar className="h-4 w-24" />
          <div className="space-y-3 rounded-2xl border border-slate-100 bg-slate-50 p-4">
            <Bar className="h-3.5 w-full" />
            <Bar className="h-3.5 w-11/12" />
            <Bar className="h-3.5 w-2/3" />
          </div>
        </div>

        {/* Subtasks */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Bar className="h-4 w-28" />
            <Bar className="h-4 w-12" />
          </div>
          <Box className="h-1.5 w-full rounded-full" />
          <div className="space-y-4 pt-1">
            <SubtaskRowSkeleton labelWidth="w-44" />
            <SubtaskRowSkeleton labelWidth="w-52" />
            <SubtaskRowSkeleton labelWidth="w-40" />
            <SubtaskRowSkeleton labelWidth="w-56" />
            <SubtaskRowSkeleton labelWidth="w-36" />
          </div>
        </div>

        {/* Attachments */}
        <div className="space-y-3">
          <Bar className="h-4 w-28" />
          <div className="flex gap-3">
            <Box className="h-10 w-32" />
            <Box className="h-10 w-28" />
          </div>
        </div>
      </div>
    </aside>
  );
}