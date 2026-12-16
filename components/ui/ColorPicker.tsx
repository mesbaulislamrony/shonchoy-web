'use client';

import * as React from 'react';

type ColorPickerProps = {
  label?: string;
  colors: string[];
  defaultIndex?: number | null;
};

export function ColorPicker({ label, colors, defaultIndex = 0 }: ColorPickerProps) {
  const [selected, setSelected] = React.useState<number | null>(defaultIndex);

  return (
    <div className="flex flex-col gap-3">
      {label && <div className="">{label}</div>}
      <div className="flex gap-3">
        {colors.map((tone, index) => {
          const isSelected = selected === index;
          return <button key={tone} type="button" aria-label={`রঙ ${index + 1}`} onClick={() => setSelected(index)} className={`size-12 rounded-full border border-slate-100 p-1 ${tone} ${isSelected ? 'ring-2 ring-emerald-700' : ''}`} />;
        })}
      </div>
    </div>
  );
}
