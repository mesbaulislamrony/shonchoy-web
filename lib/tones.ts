export const TONES = {
  emerald: 'bg-emerald-100 text-emerald-700',
  orange: 'bg-orange-100 text-orange-700',
  sky: 'bg-sky-100 text-sky-700',
  violet: 'bg-violet-100 text-violet-700',
  red: 'bg-red-100 text-red-700',
  teal: 'bg-teal-100 text-teal-700',
  pink: 'bg-pink-100 text-pink-700',
  slate: 'bg-slate-200 text-slate-600',
} as const;

export type Tone = keyof typeof TONES;

export const AVATAR_TONES: Record<Tone, string> = {
  emerald: 'flex size-12 items-center justify-center rounded-full text-base font-bold bg-emerald-100 text-emerald-700',
  orange: 'flex size-12 items-center justify-center rounded-full text-base font-bold bg-orange-100 text-orange-700',
  sky: 'flex size-12 items-center justify-center rounded-full text-base font-bold bg-sky-100 text-sky-700',
  violet: 'flex size-12 items-center justify-center rounded-full text-base font-bold bg-violet-100 text-violet-700',
  red: 'flex size-12 items-center justify-center rounded-full text-base font-bold bg-red-100 text-red-700',
  teal: 'flex size-12 items-center justify-center rounded-full text-base font-bold bg-teal-100 text-teal-700',
  pink: 'flex size-12 items-center justify-center rounded-full text-base font-bold bg-pink-100 text-pink-700',
  slate: 'flex size-12 items-center justify-center rounded-full text-base font-bold bg-slate-200 text-slate-600',
};

export const LETTER_ICON_TONES: Record<Tone, string> = {
  emerald: 'flex size-10 items-center justify-center rounded-xl text-base font-bold bg-emerald-100 text-emerald-700',
  orange: 'flex size-10 items-center justify-center rounded-xl text-base font-bold bg-orange-100 text-orange-700',
  sky: 'flex size-10 items-center justify-center rounded-xl text-base font-bold bg-sky-100 text-sky-700',
  violet: 'flex size-10 items-center justify-center rounded-xl text-base font-bold bg-violet-100 text-violet-700',
  red: 'flex size-10 items-center justify-center rounded-xl text-base font-bold bg-red-100 text-red-700',
  teal: 'flex size-10 items-center justify-center rounded-xl text-base font-bold bg-teal-100 text-teal-700',
  pink: 'flex size-10 items-center justify-center rounded-xl text-base font-bold bg-pink-100 text-pink-700',
  slate: 'flex size-10 items-center justify-center rounded-xl text-base font-bold bg-slate-200 text-slate-600',
};
