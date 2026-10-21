"use client";

import * as React from "react";

function EyeIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#7b8c82"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"></path>
      <circle cx="12" cy="12" r="3"></circle>
    </svg>
  );
}

type FieldProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: string;
  type?: "text" | "email" | "password" | "tel";
};

/** Label (14px #44574b) above a 48px input, radius 12, border #d5e0d9.
 *  Password fields get a 44×44 eye toggle (design-guidelines §5). */
export function Field({
  label,
  type = "text",
  className = "",
  id,
  ...props
}: FieldProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const [revealed, setRevealed] = React.useState(false);
  const isPassword = type === "password";
  const inputType = isPassword ? (revealed ? "text" : "password") : type;

  return (
    <div className={className}>
      <label
        htmlFor={inputId}
        className="mb-2 block text-[14px] text-[#44574b]"
      >
        {label}
      </label>
      <div className="relative flex min-h-[48px] items-center rounded-[12px] border border-[#d5e0d9] bg-white">
        <input
          id={inputId}
          type={inputType}
          className={`w-full bg-transparent px-[14px] py-[13px] text-[16px] leading-[22px] text-[#14291c] outline-none placeholder:text-[#5d6f64] ${
            isPassword ? "pr-[52px]" : ""
          } ${isPassword && !revealed ? "tracking-[2px]" : ""}`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            aria-label="পাসওয়ার্ড দেখুন"
            onClick={() => setRevealed((v) => !v)}
            className="absolute top-1/2 right-[6px] flex h-11 w-11 -translate-y-1/2 items-center justify-center"
          >
            <EyeIcon />
          </button>
        )}
      </div>
    </div>
  );
}
