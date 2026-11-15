type ProgressBarProps = {
  percent: number;
  tone?: 'emerald' | 'rose';
};

export function ProgressBar({ percent, tone = 'emerald' }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, percent));
  const fillClass = {
    emerald: 'h-2 rounded-full bg-emerald-700',
    rose: 'h-2 rounded-full bg-rose-600',
  };

  return (
    <div className="h-2 w-full rounded-full bg-slate-200">
      <div
        className={fillClass[tone]}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
