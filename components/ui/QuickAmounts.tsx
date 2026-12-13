'use client';

import * as React from 'react';

type QuickAmountsProps = {
  amounts: string[];
  selected?: number;
  onSelect?: (index: number) => void;
};

export function QuickAmounts({ amounts, selected, onSelect }: QuickAmountsProps) {
  return (
    <div className="grid grid-cols-5 gap-3 text-xs">
      {amounts.map((a, i) => (
        <span
          key={a}
          onClick={() => onSelect?.(i)}
          className="cursor-pointer rounded-xl bg-slate-100 px-[10px] py-[6px] font-normal text-slate-700">
          {a}
        </span>
      ))}
    </div>
  );
}
