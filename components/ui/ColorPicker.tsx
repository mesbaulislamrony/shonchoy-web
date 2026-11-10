"use client";

import * as React from "react";

type Color = string;

type ColorPickerProps = {
  colors?: Color[];
  selected?: Color;
  onChange?: (color: Color) => void;
};

/** 5 color circles, one selected. */
export function ColorPicker({
  colors = ["#d12053", "#c25f00", "#7a4bb0", "#1a6fb5", "#0b8a45"],
  selected,
  onChange,
}: ColorPickerProps) {
  const [curSelected, setCurSelected] = React.useState<string | null>(selected ?? colors[0]);

  const handleSelect = (color: string) => {
    setCurSelected(color);
    onChange?.(color);
  };

  return (
    <div className="flex gap-2">
      {colors.map((color) => (
        <button
          key={color}
          onClick={() => handleSelect(color)}
          className={`h-[32px] w-[32px] rounded-[10px] border-2 transition-transform ${
            curSelected === color
              ? "border-[#0b8a45] scale-110"
              : "border-transparent"
          }`}
          style={{ backgroundColor: color }}
          aria-label={`রঙ: ${color}`}
        />
      ))}
    </div>
  );
}