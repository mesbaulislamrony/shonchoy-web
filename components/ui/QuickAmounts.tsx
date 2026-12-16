'use client';

import * as React from 'react';

export const QUICK_AMOUNTS = ['২০০', '১,০০০', '২,৫০০', '৫,০০০', '১০,০০০'];

type QuickAmountsProps = {
  selected?: number;
  onSelect?: (index: number, amount: string) => void;
};

export function QuickAmounts({ selected, onSelect }: QuickAmountsProps) {
  return (
    <div className="mt-2 grid grid-cols-5 gap-3 text-xs">
      {QUICK_AMOUNTS.map((a, i) => (
        <span key={a} onClick={() => onSelect?.(i, a)} className={`cursor-pointer rounded-xl text-center py-1 ${i === selected ? 'bg-emerald-100 font-semibold text-emerald-700' : 'bg-slate-100'}`}>
          {a}
        </span>
      ))}
    </div>
  );
}
