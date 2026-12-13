type TagTone = 'current' | 'partial' | 'paid';

const TONE_CLASSES: Record<TagTone, string> = {
  current: 'bg-emerald-100 text-emerald-700',
  partial: 'bg-red-100 text-red-700',
  paid: 'bg-emerald-100 text-emerald-700',
};

type TagProps = {
  tone?: TagTone;
  children: React.ReactNode;
};

export function Tag({ tone = 'current', children }: TagProps) {
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-semibold ${TONE_CLASSES[tone]}`}>
      {children}
    </span>
  );
}
