// SidebarSkeleton.jsx
// TeamFlow sidebar ka shimmer (loading) UI — Tailwind + JSX
// Use: <SidebarSkeleton /> jab tak sidebar ka data load ho raha ho.

const Bar = ({ className = "" }) => (
  <div className={`tf-shimmer rounded-md ${className}`} />
);

const NavRowSkeleton = ({ active = false, badge = false, labelWidth = "w-20" }) => (
  <div
    className={`flex items-center gap-3 rounded-xl px-3 py-3 ${
      active ? "bg-indigo-50" : ""
    }`}
  >
    <Bar className="h-5 w-5 shrink-0" />
    <Bar className={`h-3.5 ${labelWidth}`} />
    {badge && <div className="tf-shimmer ml-auto h-6 w-6 rounded-full" />}
  </div>
);

const ProjectRowSkeleton = ({ labelWidth = "w-32" }) => (
  <div className="flex items-center gap-3 px-3 py-3">
    <div className="tf-shimmer h-2.5 w-2.5 shrink-0 rounded-full" />
    <Bar className={`h-3.5 ${labelWidth}`} />
    <Bar className="ml-auto h-4 w-4 shrink-0" />
  </div>
);

export default function SidebarShimmerEffect() {
  return (
    <aside
      className="w-60 shrink-0 rounded-3xl border border-[#ECEDF2] bg-white p-3.5 shadow-shell" 
      aria-busy="true"
      aria-label="Loading sidebar"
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

      {/* Logo + collapse button */}
      <div className="mb-6 flex items-center gap-3 px-1">
        <div className="tf-shimmer h-11 w-11 shrink-0 rounded-xl" />
        <Bar className="h-5 w-24" />
        <Bar className="ml-auto h-6 w-6" />
      </div>

      {/* Main nav */}
      <nav className="space-y-1">
        <NavRowSkeleton active labelWidth="w-12" />
        <NavRowSkeleton labelWidth="w-20" />
        <NavRowSkeleton badge labelWidth="w-14" />
        <NavRowSkeleton labelWidth="w-24" />
      </nav>

      {/* Projects section */}
      <div className="mt-8">
        <div className="mb-2 flex items-center justify-between px-3">
          <Bar className="h-3 w-16" />
          <Bar className="h-4 w-4" />
        </div>

        <div>
          <ProjectRowSkeleton labelWidth="w-32" />
          <ProjectRowSkeleton labelWidth="w-28" />
          <ProjectRowSkeleton labelWidth="w-24" />
          <ProjectRowSkeleton labelWidth="w-28" />
          <ProjectRowSkeleton labelWidth="w-24" />
        </div>
      </div>
    </aside>
  );
}