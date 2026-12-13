'use client';

import * as React from 'react';

type Category = {
  name: string;
  letter?: string;
  bg?: string;
  color?: string;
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
        const name = typeof c === 'string' ? c : c.name;
        const isSelected = i === selected;
        if (typeof c === 'string') {
          return (
            <button
              key={c}
              type="button"
              onClick={() => onSelect(i)}
              className="inline-flex min-h-[40px] items-center rounded-xl px-[14px] text-sm"
              style={{
                background: isSelected ? '#eef8f1' : '#fff',
                color: isSelected ? '#0a6e38' : '#44574b',
                border: isSelected ? '1px solid #0b8a45' : '1px solid #d5e0d9',
                fontWeight: isSelected ? 600 : 400,
              }}>
              {c}
            </button>
          );
        }
        return (
          <button
            key={c.name}
            type="button"
            onClick={() => onSelect(i)}
            className="flex min-h-[84px] flex-col items-center justify-center gap-3 rounded-xl p-1 text-xs font-semibold"
            style={{
              border: isSelected ? '2px solid #0b8a45' : '1px solid #d5e0d9',
              background: isSelected ? '#eef8f1' : '#fff',
            }}>
            {c.letter && (
              <span className="flex h-[38px] w-[38px] items-center justify-center rounded-full text-sm font-bold" style={{ background: c.bg, color: c.color }}>
                {c.letter}
              </span>
            )}
            {c.name}
          </button>
        );
      })}
    </div>
  );
}
