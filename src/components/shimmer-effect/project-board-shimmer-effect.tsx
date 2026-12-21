const css = `
.tf-shimmer {
  background: linear-gradient(90deg, #e9eaf0 25%, #f6f7fa 50%, #e9eaf0 75%);
  background-size: 200% 100%;
  animation: tf-shimmer 1.4s linear infinite;
}
@keyframes tf-shimmer {
  from { background-position: 200% 0; }
  to { background-position: -200% 0; }
}
@media (prefers-reduced-motion: reduce) {
  .tf-shimmer { animation: none; }
}
`;

const Bar = ({ w, h = 12, className = "" }: {w?: string | number, h?: number, className?: string}) => (
  <div className={`tf-shimmer rounded-full ${className}`} style={{ width: w, height: h }} />
);
const Circle = ({ s = 24, className = "" }:{s?: number | string, className?: string}) => (
  <div className={`tf-shimmer rounded-full shrink-0 ${className}`} style={{ width: s, height: s }} />
);
const Box = ({ w, h, className = "" }: {w?: number, h?: number, className?: string}) => (
  <div className={`tf-shimmer shrink-0 ${className}`} style={{ width: w, height: h }} />
);

const Card = ({ title }: {title: string}) => (
  <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
    <div className="flex gap-2">
      <Bar w={58} h={24} />
      <Bar w={74} h={24} />
    </div>
    <Bar w={title} h={14} className="mt-4" />
    <div className="mt-5 flex items-center justify-between">
      <div className="flex gap-3">
        <Bar w={44} />
        <Bar w={26} />
        <Bar w={34} />
      </div>
      <Box w={25} h={25} />
    </div>
  </div>
);

const AddButton = () => (
  <div className="flex h-12 items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white">
    <Bar w={80} className="" h={12}/>
  </div>
);

const Column = ({ name, children }: {name?: string | number, children?: React.ReactNode}) => (
  <div className="flex min-w-60 flex-1 flex-col gap-3">
    <div className="mb-1 flex items-center gap-2">
      <Circle s={8} />
      <Bar w={name} h={14} className="" />
      <Bar w={24} h={16} className=""/>
      <Box w={14} h={14} className="ml-auto rounded"/>
    </div>
    {children}
  </div>
);

export default function ProjectBoardShimmerEffect() {
  return (
    <div className="min-h-screen bg-white" aria-busy="true" aria-label="Loading board">
      <style>{css}</style>

      <header className="border-b border-gray-200 px-6 pt-4">
        <div className="flex flex-wrap items-center gap-4">
          <Box w={41} h={41} className="rounded-xl" />
          <div className="space-y-2">
            <Bar w={190} h={20} className=""/>
            <Bar w={150} h={11} className=""/>
          </div>
          <div className="ml-8 flex items-center">
            {[0, 1, 2, 3].map((i) => (
              <Box key={i} w={22} h={29} className="border-r border-white" />
            ))}
            <Circle s={28} />
          </div>
          <div className="ml-auto flex items-center gap-3">
            <Box w={224} h={39} className="rounded-xl" />
            <Box w={69} h={39} className="rounded-xl" />
            <Box w={37} h={37} className="rounded-xl" />
            <Box w={37} h={37} className=""/>
          </div>
        </div>
        <nav className="mt-6 flex gap-6 overflow-x-auto pb-4">
          {[64, 26, 40, 58, 62, 64, 56].map((w, i) => (
            <Bar key={i} w={w} h={13} className="shrink-0" />
          ))}
        </nav>
      </header>

      <main className="mt-3 bg-gray-100 px-6 pb-8 pt-4">
        <div className="flex flex-wrap items-center gap-2">
          {[81, 76, 111, 119].map((w) => (
            <Box key={w} w={w} h={35} className="rounded-xl" />
          ))}
          <Bar w={146} className="ml-auto" />
        </div>

        <div className="mt-5 flex items-start gap-4 overflow-x-auto pb-2">
          <Column name={40}>
            <Card title="72%" />
            <Card title="66%" />
            <AddButton />
          </Column>
          <Column name={82}>
            <Card title="60%" />
            <div className="flex h-22.5 items-center justify-center rounded-xl border-2 border-dashed border-gray-300">
              <Bar w={66} />
            </div>
            <Card title="70%" />
            <AddButton />
          </Column>
          <Column name={68}>
            <Card title="58%" />
            <Card title="62%" />
            <AddButton />
          </Column>
          <Column name={38}>
            <div className="opacity-60">
              <Card title="46%" />
            </div>
            <Card title="54%" />
            <AddButton />
          </Column>
        </div>
      </main>
    </div>
  );
}