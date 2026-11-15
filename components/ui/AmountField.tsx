'use client';

import * as React from 'react';

type AmountFieldTone = 'emerald' | 'rose';

type AmountFieldProps = {
  value: string;
  tone?: AmountFieldTone;
  chips?: string[];
  selected?: string;
};

export function AmountField({ value, tone = 'emerald', chips, selected }: AmountFieldProps) {
  const [curValue, setCurValue] = React.useState(value);
  const amountClasses = {
    emerald: 'h-14 w-full rounded-xl border border-emerald-700 bg-white px-4 text-xl font-bold text-slate-900',
    rose: 'h-14 w-full rounded-xl border border-rose-600 bg-white px-4 text-xl font-bold text-slate-900',
  };
  const chipClasses = {
    selected: 'inline-flex h-12 items-center rounded-xl border border-emerald-700 bg-emerald-50 px-4 text-sm font-normal text-emerald-700',
    idle: 'inline-flex h-12 items-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-normal text-slate-600',
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <input
          value={curValue}
          onChange={(e) => setCurValue(e.target.value)}
          className={amountClasses[tone]}
        />
        <span className="text-base font-normal text-slate-600">টাকা</span>
      </div>
      {chips && chips.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {chips.map((chip) => (
            <button
              key={chip}
              type="button"
              className={selected === chip ? chipClasses.selected : chipClasses.idle}>
              {chip}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
