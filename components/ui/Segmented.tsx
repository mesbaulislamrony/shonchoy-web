'use client';

import * as React from 'react';

type SegmentedOption = {
  label: string;
  value: string;
};

type SegmentedProps = {
  options: SegmentedOption[];
  defaultIndex?: number;
  tone?: 'emerald' | 'rose';
};

export function Segmented({ options, defaultIndex = 0, tone = 'emerald' }: SegmentedProps) {
  const [active, setActive] = React.useState<number>(defaultIndex);
  const selectedClass = {
    emerald: 'flex h-12 flex-1 items-center justify-center rounded-xl bg-emerald-700 text-base font-semibold text-white',
    rose: 'flex h-12 flex-1 items-center justify-center rounded-xl bg-rose-600 text-base font-semibold text-white',
  };

  return (
    <div className="flex gap-1 rounded-xl bg-slate-200 p-1">
      {options.map((option, index) => (
        <button
          key={option.value}
          type="button"
          onClick={() => setActive(index)}
          className={active === index ? selectedClass[tone] : 'flex h-12 flex-1 items-center justify-center rounded-xl text-base font-semibold text-slate-600'}>
          {option.label}
        </button>
      ))}
    </div>
  );
}
