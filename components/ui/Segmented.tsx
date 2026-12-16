'use client';

import * as React from 'react';

type SegmentedOption = {
  label: React.ReactNode;
  value: string;
};

type SegmentedProps = {
  options: SegmentedOption[];
  defaultIndex?: number;
  tone?: 'emerald' | 'rose';
  activeIndex?: number;
  onChange?: (index: number) => void;
};

export function Segmented({ options, defaultIndex = 0, tone = 'emerald', activeIndex, onChange }: SegmentedProps) {
  const [internalActive, setInternalActive] = React.useState<number>(defaultIndex);
  const active = activeIndex ?? internalActive;
  const selectedClass = {
    emerald: 'flex h-12 flex-1 items-center justify-center rounded-xl bg-emerald-700 font-semibold text-white',
    rose: 'flex h-12 flex-1 items-center justify-center rounded-xl bg-red-600 font-semibold text-white',
  };

  return (
    <div className="flex gap-3 rounded-xl bg-slate-100 p-1">
      {options.map((option, index) => (
        <button
          key={option.value}
          type="button"
          onClick={() => {
            setInternalActive(index);
            onChange?.(index);
          }}
          className={active === index ? selectedClass[tone] : 'flex h-12 flex-1 items-center justify-center rounded-xl font-semibold'}>
          {option.label}
        </button>
      ))}
    </div>
  );
}
