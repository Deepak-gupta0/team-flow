// DashboardSkeleton.jsx
// TeamFlow dashboard ka shimmer (loading) UI — Tailwind + JSX
// Use: <DashboardSkeleton /> jab tak dashboard ka data load ho raha ho.

const Bar = ({ className = "" }) => (
  <div className={`tf-shimmer rounded-md ${className}`} />
);

const Circle = ({ className = "" }) => (
  <div className={`tf-shimmer rounded-full ${className}`} />
);

const Box = ({ className = "" }) => (
  <div className={`tf-shimmer rounded-xl ${className}`} />
);

const Card = ({ className = "", children }: {className: string, children: React.ReactNode}) => (
  <div
    className={`rounded-2xl border border-slate-100 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.05)] ${className}`}
  >
    {children}
  </div>
);

/* ---------- Header ---------- */
const HeaderSkeleton = () => (
  <header className="flex items-center justify-between bg-white px-6 py-4">
    <div className="flex items-center gap-4">
      <Box className="h-10 w-10" />
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <Bar className="h-5 w-44" />
          <Circle className="h-2.5 w-2.5" />
          <Bar className="h-4 w-4" />
        </div>
        <Bar className="h-3 w-40" />
      </div>
      {/* Avatar stack */}
      <div className="ml-2 flex -space-x-2">
        {[0, 1, 2, 3].map((i) => (
          <Circle key={i} className="h-8 w-8 border-2 border-white" />
        ))}
        <Circle className="h-8 w-8 border-2 border-white" />
      </div>
    </div>

    <div className="flex items-center gap-3">
      <Box className="hidden h-10 w-56 rounded-full sm:block" />
      <Box className="h-10 w-20 rounded-full" />
      <Box className="h-10 w-10 rounded-xl" />
      <Box className="h-10 w-10 rounded-md" />
    </div>
  </header>
);

/* ---------- Stat cards ---------- */
const StatCardSkeleton = () => (
  <Card className="p-4">
    <div className="flex items-center justify-between">
      <Box className="h-9 w-9" />
      <Bar className="h-3 w-5" />
    </div>
    <Bar className="mt-5 h-7 w-14" />
    <Bar className="mt-3 h-3.5 w-24" />
    <Bar className="mt-2 h-3 w-20" />
  </Card>
);

/* ---------- Tasks due soon ---------- */
const TaskRowSkeleton = ({ titleWidth = "w-48", metaWidth = "w-40" }) => (
  <div className="flex items-center gap-4 rounded-xl border border-slate-100 px-4 py-3">
    <Circle className="h-4 w-4 shrink-0" />
    <div className="space-y-2">
      <Bar className={`h-3.5 ${titleWidth}`} />
      <Bar className={`h-3 ${metaWidth}`} />
    </div>
    <Box className="ml-auto h-6 w-16 rounded-full" />
  </div>
);

/* ---------- Recent activity ---------- */
const ActivityRowSkeleton = ({ titleWidth = "w-44" }) => (
  <div className="flex items-center gap-3">
    <Circle className="h-9 w-9 shrink-0" />
    <div className="space-y-2">
      <Bar className={`h-3.5 ${titleWidth}`} />
      <Bar className="h-3 w-14" />
    </div>
  </div>
);

/* ---------- Recent projects ---------- */
const ProjectCardSkeleton = ({ nameWidth = "w-28" }) => (
  <Card className="p-4">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Circle className="h-3 w-3" />
        <Bar className={`h-4 ${nameWidth}`} />
      </div>
      <Box className="h-6 w-20 rounded-full" />
    </div>
    <Box className="mt-4 h-1.5 w-full rounded-full" />
    <div className="mt-4 flex items-center justify-between">
      <div className="flex -space-x-2">
        {[0, 1, 2, 3].map((i) => (
          <Circle key={i} className="h-7 w-7 border-2 border-white" />
        ))}
      </div>
      <Bar className="h-3 w-14" />
    </div>
  </Card>
);

export default function HomeDashBoardClientShimmerEffrect() {
  return (
    <div
      className="min-h-screen flex-1 bg-slate-50"
      aria-busy="true"
      aria-label="Loading dashboard"
    >
      {/* Shimmer animation — isi file mein hai, alag config ki zarurat nahi */}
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

      <HeaderSkeleton />

      <main className="space-y-5 p-6">
        {/* Stat cards */}
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <StatCardSkeleton key={i} />
          ))}
        </section>

        {/* Tasks + Activity */}
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <Card className="p-5 lg:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <Bar className="h-4 w-36" />
              <Bar className="h-4 w-14" />
            </div>
            <div className="space-y-3">
              <TaskRowSkeleton titleWidth="w-48" metaWidth="w-40" />
              <TaskRowSkeleton titleWidth="w-32" metaWidth="w-44" />
              <TaskRowSkeleton titleWidth="w-44" metaWidth="w-36" />
              <TaskRowSkeleton titleWidth="w-40" metaWidth="w-40" />
            </div>
          </Card>

          <Card className="p-5">
            <Bar className="mb-5 h-4 w-32" />
            <div className="space-y-5">
              <ActivityRowSkeleton titleWidth="w-44" />
              <ActivityRowSkeleton titleWidth="w-48" />
              <ActivityRowSkeleton titleWidth="w-36" />
              <ActivityRowSkeleton titleWidth="w-40" />
            </div>
          </Card>
        </section>

        {/* Recent projects */}
        <section>
          <Bar className="mb-3 h-4 w-32" />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <ProjectCardSkeleton nameWidth="w-32" />
            <ProjectCardSkeleton nameWidth="w-28" />
            <ProjectCardSkeleton nameWidth="w-24" />
          </div>
        </section>
      </main>
    </div>
  );
}