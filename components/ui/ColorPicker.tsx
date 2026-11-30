'use client';

import * as React from 'react';

type Color = 'pink' | 'orange' | 'violet' | 'sky' | 'emerald';

const COLOR_CLASSES: Record<Color, { selected: string; unselected: string }> = {
  pink: { selected: 'size-12 rounded-full border border-emerald-700 bg-pink-100', unselected: 'size-12 rounded-full border border-slate-300 bg-pink-100' },
  orange: { selected: 'size-12 rounded-full border border-emerald-700 bg-orange-100', unselected: 'size-12 rounded-full border border-slate-300 bg-orange-100' },
  violet: { selected: 'size-12 rounded-full border border-emerald-700 bg-violet-100', unselected: 'size-12 rounded-full border border-slate-300 bg-violet-100' },
  sky: { selected: 'size-12 rounded-full border border-emerald-700 bg-sky-100', unselected: 'size-12 rounded-full border border-slate-300 bg-sky-100' },
  emerald: { selected: 'size-12 rounded-full border border-emerald-700 bg-emerald-100', unselected: 'size-12 rounded-full border border-slate-300 bg-emerald-100' },
};

type ColorPickerProps = {
  colors?: Color[];
  selected?: Color;
  onChange?: (color: Color) => void;
};

export function ColorPicker({
  colors = ['pink', 'orange', 'violet', 'sky', 'emerald'],
  selected,
  onChange,
}: ColorPickerProps) {
  const [curSelected, setCurSelected] = React.useState<Color | null>(selected ?? colors[0]);

  const handleSelect = (color: Color) => {
    setCurSelected(color);
    onChange?.(color);
  };

  return (
    <div className="flex gap-3">
      {colors.map((color) => (
        <button
          key={color}
          onClick={() => handleSelect(color)}
          type="button"
          className={curSelected === color ? COLOR_CLASSES[color].selected : COLOR_CLASSES[color].unselected}
          aria-label={`রঙ: ${color}`}
        />
      ))}
    </div>
  );
}
