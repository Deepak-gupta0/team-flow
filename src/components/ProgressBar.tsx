interface ProgressBarProps {
  progress: number;
  color?: string;
}

const ProgressBar = ({ progress, color = "#3B82F6" }: ProgressBarProps) => {
  return (
    <div className="w-full h-2 overflow-hidden rounded-full">
      <div
        className="h-full rounded-full transition-all duration-300"
        style={{
          width: `${Math.min(100, Math.max(0, progress))}%`,
          backgroundColor: color,
        }}
      />
    </div>
  );
};

export default ProgressBar;
