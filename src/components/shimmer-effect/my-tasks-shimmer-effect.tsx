const shimmerCss = `
  .tf-shimmer {
    background: linear-gradient(90deg, #ececf2 25%, #f7f7fa 50%, #ececf2 75%);
    background-size: 200% 100%;
    animation: tf-shimmer 1.4s linear infinite;
  }
  @keyframes tf-shimmer {
    from { background-position: 200% 0; }
    to   { background-position: -200% 0; }
  }
  @media (prefers-reduced-motion: reduce) {
    .tf-shimmer { animation: none; background: #ececf2; }
  }
`;

const Bar = ({ className = "" }) => <div className={`tf-shimmer rounded ${className}`} />;
const Circle = ({ className = "" }) => <div className={`tf-shimmer rounded-full shrink-0 ${className}`} />;
const Box = ({ className = "" }) => <div className={`tf-shimmer rounded-xl ${className}`} />;

const SECTIONS = [
  {
    label: "w-11",
    rows: [
      { title: "w-56", meta: "w-44", pill: "w-14" },
      { title: "w-52", meta: "w-40", pill: "w-20" },
      { title: "w-36", meta: "w-32", pill: "w-14" },
    ],
  },
  {
    label: "w-20",
    rows: [
      { title: "w-48", meta: "w-36", pill: "w-14" },
      { title: "w-40", meta: "w-32", pill: "w-20" },
    ],
  },
  {
    label: "w-10",
    rows: [
      { title: "w-44", meta: "w-32", pill: "w-14" },
      { title: "w-28", meta: "w-32", pill: "w-14" },
    ],
  },
];

const TaskRow = ({ title, meta, pill }: { title: string, meta: string, pill: string }) => (
  <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white px-4 py-3.5">
    <Circle className="h-4 w-4" />
    <div className="min-w-0 flex-1 space-y-2">
      <Bar className={`h-3.5 max-w-full ${title}`} />
      <Bar className={`h-3 max-w-full ${meta}`} />
    </div>
    <Circle className={`h-6 ${pill}`} />
  </div>
);

export default function MyTaskShimmerEffect() {
  return (
    <div className="min-h-screen bg-[#f4f5f9]" aria-busy="true" aria-label="Loading tasks">
      <style>{shimmerCss}</style>

      {/* Header + tabs */}
      <header className="border-b border-gray-200 bg-white px-6 pt-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2.5">
            <Bar className="h-5 w-24" />
            <Bar className="h-3 w-32" />
          </div>
          <div className="flex gap-2">
            <Box className="h-10 w-20" />
            <Box className="h-10 w-24" />
          </div>
        </div>
        <div className="mt-6 flex gap-2">
          {["w-4", "w-10", "w-14", "w-[74px]"].map((w, i) => (
            <div key={i}>
              <Bar className={`h-3.5 ${w}`} />
              <div className={`mt-3 h-0.5 ${i === 0 ? "tf-shimmer" : ""}`} />
            </div>
          ))}
        </div>
      </header>

      {/* Task sections */}
      <main className="px-6 py-4">
        {SECTIONS.map((section, i) => (
          <section key={i} className="mb-4">
            <div className="mb-3 flex items-center gap-2">
              <Bar className={`h-4 ${section.label}`} />
              <Circle className="h-4 w-6" />
            </div>
            <div className="space-y-2">
              {section.rows.map((row, j) => (
                <TaskRow key={j} {...row} />
              ))}
            </div>
          </section>
        ))}

        {/* Completed card */}
        <div className="space-y-3 rounded-2xl border border-gray-100 bg-white p-4">
          <Bar className="h-4 w-20" />
          <Bar className="h-3.5 w-56" />
        </div>
      </main>
    </div>
  );
}
