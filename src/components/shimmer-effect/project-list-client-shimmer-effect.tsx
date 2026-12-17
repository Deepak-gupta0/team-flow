// ProjectsSkeleton.jsx
// TeamFlow "Projects" page ka shimmer (loading) UI — Tailwind + JSX
// Use: <ProjectsSkeleton /> jab tak projects ki list load ho rahi ho.

const Bar = ({ className = "" }) => (
  <div className={`tf-shimmer rounded-md ${className}`} />
);

const Circle = ({ className = "" }) => (
  <div className={`tf-shimmer rounded-full ${className}`} />
);

const Box = ({ className = "" }) => (
  <div className={`tf-shimmer rounded-xl ${className}`} />
);

/* ---------- Header: title + search / filter / new project ---------- */
const HeaderSkeleton = () => (
  <header className="flex flex-wrap items-center justify-between gap-4">
    <div className="space-y-2">
      <Bar className="h-6 w-28" />
      <Bar className="h-3.5 w-40" />
    </div>

    <div className="flex items-center gap-3">
      <Box className="h-11 w-64 rounded-xl" />
      <Box className="h-11 w-32 rounded-xl" />
      <Box className="h-11 w-36 rounded-xl" />
    </div>
  </header>
);

/* ---------- Project card ---------- */
const ProjectCardSkeleton = ({ nameWidth = "w-36", descWidth = "w-56" }) => (
  <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
    {/* Icon + name + star */}
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Box className="h-11 w-11" />
        <Bar className={`h-[18px] ${nameWidth}`} />
      </div>
      <Bar className="h-5 w-5" />
    </div>

    {/* Description */}
    <Bar className={`mt-6 h-3.5 ${descWidth}`} />

    {/* Status pill */}
    <Box className="mt-5 h-6 w-20 rounded-full" />

    {/* Progress bar + % */}
    <div className="mt-6 flex items-center gap-4">
      <Box className="h-2 flex-1 rounded-full" />
      <Bar className="h-3.5 w-8" />
    </div>

    {/* Avatars + task count */}
    <div className="mt-5 flex items-center justify-between">
      <div className="flex -space-x-2">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="tf-shimmer h-8 w-8 rounded-lg border-2 border-white"
          />
        ))}
      </div>
      <Bar className="h-3.5 w-14" />
    </div>
  </div>
);

/* ---------- "Start something new" card ---------- */
const NewProjectCardSkeleton = () => (
  <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 p-6">
    <Circle className="h-12 w-12" />
    <Bar className="mt-5 h-4 w-40" />
    <Bar className="mt-3 h-3 w-48" />
  </div>
);

export default function ProjectsSkeleton() {
  return (
    <div
      className="min-h-screen flex-1 bg-white p-6"
      aria-busy="true"
      aria-label="Loading projects"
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

      {/* 3-column grid: 5 project cards + "new project" card */}
      <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        <ProjectCardSkeleton nameWidth="w-40" descWidth="w-56" />
        <ProjectCardSkeleton nameWidth="w-32" descWidth="w-52" />
        <ProjectCardSkeleton nameWidth="w-28" descWidth="w-60" />
        <ProjectCardSkeleton nameWidth="w-36" descWidth="w-44" />
        <ProjectCardSkeleton nameWidth="w-28" descWidth="w-52" />
        <NewProjectCardSkeleton />
      </section>
    </div>
  );
}