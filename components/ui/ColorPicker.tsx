'use client';

import * as React from 'react';

type ColorPickerProps = {
  colors: string[];
  defaultIndex?: number | null;
};

export function ColorPicker({ colors, defaultIndex = 0 }: ColorPickerProps) {
  const [selected, setSelected] = React.useState<number | null>(defaultIndex);

  return (
    <div className="flex gap-3">
      {colors.map((color, index) => {
        const isSelected = selected === index;
        return (
          <button
            key={color}
            type="button"
            aria-label={`রঙ ${index + 1}`}
            onClick={() => setSelected(index)}
            className="h-11 w-11 rounded-full p-0"
            style={{
              background: color,
              border: isSelected ? `2px solid ${color}` : '2px solid transparent',
              boxShadow: 'inset 0 0 0 3px #fff',
            }}
          />
        );
      })}
    </div>
  );
}
