"use client";

import * as React from "react";

type ChipGroupItem = string;

type ChipGroupProps = {
  items: ChipGroupItem[];
  defaultIndex?: number;
};

/** Wrapped chips with one selected, local useState. */
export function ChipGroup({ items, defaultIndex = 0 }: ChipGroupProps) {
  const [selected, setSelected] = React.useState<number>(defaultIndex);

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item, index) => (
        <button
          key={index}
          onClick={() => setSelected(index)}
          className={`min-h-[36px] rounded-[10px] px-[10px] py-[6px] text-[13px] font-[600] transition-colors ${
            selected === index
              ? "bg-[#0b8a45] text-white"
              : "bg-[#f1f4f2] text-[#44574b]"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}