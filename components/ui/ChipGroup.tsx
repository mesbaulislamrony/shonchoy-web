'use client';

import * as React from 'react';

type ChipGroupItem = string;

type ChipGroupProps = {
  items: ChipGroupItem[];
  defaultIndex?: number;
};

export function ChipGroup({ items, defaultIndex = 0 }: ChipGroupProps) {
  const [selected, setSelected] = React.useState<number>(defaultIndex);
  const chipClasses = {
    selected: 'inline-flex h-12 items-center rounded-xl border border-emerald-700 bg-emerald-100 px-4 text-sm font-normal text-emerald-700',
    idle: 'inline-flex h-12 items-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-normal text-slate-600',
  };

  return (
    <div className="flex flex-wrap gap-3">
      {items.map((item, index) => (
        <button
          key={index}
          type="button"
          onClick={() => setSelected(index)}
          aria-pressed={selected === index}
          className={selected === index ? chipClasses.selected : chipClasses.idle}>
          {item}
        </button>
      ))}
    </div>
  );
}
