"use client";

import * as React from "react";

type AmountFieldTone = "green" | "rose";

type AmountFieldProps = {
  value: string;
  tone?: AmountFieldTone;
  chips?: string[];
  selected?: string;
};

/** Big amount box with "টাকা" suffix + optional quick chips. */
export function AmountField({
  value,
  tone = "green",
  chips,
  selected,
}: AmountFieldProps) {
  const [curValue, setCurValue] = React.useState(value);

  return (
    <div className="relative w-full">
      <div className="flex items-baseline">
        <input
          value={curValue}
          onChange={(e) => setCurValue(e.target.value)}
          className="w-full bg-transparent text-[26px] font-[700] text-[#14291c] outline-none"
        />
        <div
          className={`ml-2 flex items-center rounded-[12px] px-[10px] py-[8px] text-[18px] font-[500] ${
            tone === "rose" ? "bg-[#fdeedd] text-[#a85200]" : "bg-[#e2effa] text-[#1a6fb5]"
          }`}
        >
          টাকা
        </div>
      </div>
      {chips && chips.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {chips.map((chip) => (
            <button
              key={chip}
              className={`min-h-[36px] rounded-[10px] px-[10px] py-[6px] text-[13px] font-[600] transition-colors ${
                selected === chip
                  ? "bg-[#0b8a45] text-white"
                  : "bg-[#f1f4f2] text-[#44574b]"
              }`}
            >
              {chip}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}