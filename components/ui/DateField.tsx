"use client";

import * as React from "react";

type DateFieldProps = {
  value: string;
};

/** Field with calendar icon. */
export function DateField({ value }: DateFieldProps) {
  return (
    <div>
      <label className="mb-1.5 block text-[14px] font-[500] text-[#44574b]">
        তারিখ
      </label>
      <div className="relative flex min-h-[48px] items-center rounded-[12px] border border-[#d5e0d9] bg-[#f4f8f5] px-[14px]">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#7b8c82"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="absolute left-[14px]"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="18" rx="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
        <input
          value={value}
          readOnly
          className="w-full bg-transparent text-[16px] text-[#14291c] outline-none pl-[44px]"
        />
      </div>
    </div>
  );
}