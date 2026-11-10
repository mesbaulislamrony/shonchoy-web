"use client";

import * as React from "react";

type SegmentedOption = {
  label: string;
  value: string;
};

type SegmentedProps = {
  options: SegmentedOption[];
  defaultIndex?: number;
  activeColor?: string;
};

/** Two-option segmented control. */
export function Segmented({
  options,
  defaultIndex = 0,
  activeColor = "#0b8a45",
}: SegmentedProps) {
  const [active, setActive] = React.useState<number>(defaultIndex);

  return (
    <div className="inline-flex rounded-[14px] bg-[#f1f4f2] p-[4px] gap-[4px]">
      {options.map((option, index) => (
        <button
          key={option.value}
          onClick={() => setActive(index)}
          className={`rounded-[12px] px-[12px] py-[8px] text-[14px] font-[600] transition-all ${
            active === index
              ? `bg-[${activeColor}] text-white shadow-[0_2px_12px_rgba(10,60,30,0.08)]`
              : "bg-white text-[#44574b]"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}