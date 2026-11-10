"use client";

import * as React from "react";

type ToggleProps = {
  defaultOn?: boolean;
  label?: string;
};

/** 48×28 switch with local state. */
export function Toggle({ defaultOn = false, label }: ToggleProps) {
  const [on, setOn] = React.useState<boolean>(defaultOn);

  return (
    <>
      {label && <span className="mb-1.5 block text-[14px] font-[500] text-[#44574b]">{label}</span>}
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => setOn((v) => !v)}
        className={`relative h-[28px] w-[48px] rounded-full transition-colors duration-200 ${
          on ? "bg-[#0b8a45]" : "bg-[#d5e0d9]"
        }`}
      >
        <span
          className="absolute top-1 left-1 flex h-5 w-5 items-center justify-center rounded-full bg-white shadow"
          style={{ transition: "transform 0.2s" }}
        >
          {on && (
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12l5 5L20 6" />
            </svg>
          )}
        </span>
      </button>
    </>
  );
}