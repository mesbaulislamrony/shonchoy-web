type TagTone = 'active' | 'partial' | 'paid';

const TONE_CLASSES: Record<TagTone, string> = {
  active: 'inline-flex items-center rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700',
  partial: 'inline-flex items-center rounded-full bg-red-100 px-2 py-1 text-xs font-semibold text-red-700',
  paid: 'inline-flex items-center rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700',
};

type TagProps = {
  tone?: TagTone;
  children: React.ReactNode;
};

export function Tag({ tone = 'active', children }: TagProps) {
  return (
    <span className={TONE_CLASSES[tone]}>
      {children}
    </span>
  );
}
