type ProgressBarProps = {
  percent: number;
  color?: string;
  height?: number;
};

/** Progress bar showing `percent` (0-100). */
export function ProgressBar({
  percent,
  color = "#0b8a45",
  height = 8,
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, percent));

  return (
    <div className="h-0.5 w-full overflow-hidden rounded-full bg-[#e3ece6]">
      <div
        className="h-full rounded-full transition-all duration-300"
        style={{ width: `${clamped}%`, backgroundColor: color, height: `${height}px` }}
      />
    </div>
  );
}