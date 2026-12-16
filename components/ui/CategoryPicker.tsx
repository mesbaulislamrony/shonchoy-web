'use client';

import * as React from 'react';

type Category = {
  name: string;
  letter?: string;
  tone?: string;
};

type CategoryItem = string | Category;

type CategoryPickerProps = {
  categories: CategoryItem[];
  selected: number;
  onSelect: (index: number) => void;
};

export function CategoryPicker({ categories, selected, onSelect }: CategoryPickerProps) {
  return (
    <div className="grid grid-cols-4 gap-3">
      {categories.map((c, i) => {
        const isSelected = i === selected;
        if (typeof c === 'string') {
          return (
            <button
              key={c}
              type="button"
              onClick={() => onSelect(i)}
              className={`inline-flex min-h-[40px] items-center rounded-xl border border-slate-100 px-[14px] ${isSelected ? 'bg-emerald-50 text-emerald-700' : 'bg-white'}`}>
              {c}
            </button>
          );
        }
        return (
          <button
            key={c.name}
            type="button"
            onClick={() => onSelect(i)}
            className={`flex min-h-[84px] flex-col items-center justify-center gap-3 rounded-xl border border-slate-100 p-1 text-xs font-semibold ${isSelected ? 'bg-emerald-50' : 'bg-white'}`}>
            {c.letter && <span className={`flex h-[38px] w-[38px] items-center justify-center rounded-full font-semibold ${c.tone ?? 'bg-slate-100'}`}>{c.letter}</span>}
            {c.name}
          </button>
        );
      })}
    </div>
  );
}
