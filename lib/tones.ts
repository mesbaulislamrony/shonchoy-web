export const TONES = {
  emerald: 'bg-emerald-100 text-emerald-700',
  orange: 'bg-emerald-100 text-emerald-700',
  sky: 'bg-emerald-100 text-emerald-700',
  violet: 'bg-emerald-100 text-emerald-700',
  red: 'bg-red-600 text-white',
  teal: 'bg-emerald-100 text-emerald-700',
  pink: 'bg-emerald-100 text-emerald-700',
  slate: 'bg-slate-100',
} as const;

export type Tone = keyof typeof TONES;

export const AVATAR_TONES: Record<Tone, string> = {
  emerald: 'flex size-12 items-center justify-center rounded-full text-lg font-semibold bg-emerald-100 text-emerald-700',
  orange: 'flex size-12 items-center justify-center rounded-full text-lg font-semibold bg-emerald-100 text-emerald-700',
  sky: 'flex size-12 items-center justify-center rounded-full text-lg font-semibold bg-emerald-100 text-emerald-700',
  violet: 'flex size-12 items-center justify-center rounded-full text-lg font-semibold bg-emerald-100 text-emerald-700',
  red: 'flex size-12 items-center justify-center rounded-full text-lg font-semibold bg-red-600 text-white',
  teal: 'flex size-12 items-center justify-center rounded-full text-lg font-semibold bg-emerald-100 text-emerald-700',
  pink: 'flex size-12 items-center justify-center rounded-full text-lg font-semibold bg-emerald-100 text-emerald-700',
  slate: 'flex size-12 items-center justify-center rounded-full text-lg font-semibold bg-slate-100 text-slate-600',
};

export const LETTER_ICON_TONES: Record<Tone, string> = {
  emerald: 'flex size-12 items-center justify-center rounded-xl text-lg font-semibold bg-emerald-100 text-emerald-700',
  orange: 'flex size-12 items-center justify-center rounded-xl text-lg font-semibold bg-emerald-100 text-emerald-700',
  sky: 'flex size-12 items-center justify-center rounded-xl text-lg font-semibold bg-emerald-100 text-emerald-700',
  violet: 'flex size-12 items-center justify-center rounded-xl text-lg font-semibold bg-emerald-100 text-emerald-700',
  red: 'flex size-12 items-center justify-center rounded-xl text-lg font-semibold bg-red-600 text-white',
  teal: 'flex size-12 items-center justify-center rounded-xl text-lg font-semibold bg-emerald-100 text-emerald-700',
  pink: 'flex size-12 items-center justify-center rounded-xl text-lg font-semibold bg-emerald-100 text-emerald-700',
  slate: 'flex size-12 items-center justify-center rounded-xl text-lg font-semibold bg-slate-100 text-slate-600',
};
