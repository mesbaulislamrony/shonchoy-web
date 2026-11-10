import * as React from "react";

type FieldProps = {
  label: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  type?: "text" | "tel" | "password" | "number" | "email";
  locked?: boolean;
  className?: string;
  name?: string;
  autoComplete?: string;
  inputMode?: "text" | "email" | "tel" | "search" | "url";
  children?: React.ReactNode;
};

/** Label + styled static input (design/add-wallet.html). */
export function Field({
  label,
  placeholder,
  value,
  type = "text",
  locked = false,
  className = "",
  name,
  autoComplete,
  inputMode,
  children,
}: FieldProps) {
  return (
    <div className={className}>
      <label className="mb-1.5 block text-[14px] font-[500] text-[#44574b]">
        {label}
      </label>
      <input
        name={name}
        autoComplete={autoComplete}
        inputMode={inputMode}
        value={value}
        type={type}
        placeholder={placeholder}
        disabled={locked}
        className={`w-full bg-[#f4f8f5] border border-[#d5e0d9] rounded-[12px] px-[14px] py-[13px] text-[16px] text-[#14291c] placeholder:text-[#5d6f64] outline-none transition-colors ${
          locked ? "cursor-not-allowed opacity-70" : "hover:bg-white"
        } ${children ? "pr-[44px]" : ""}`}
      />
      {children}
    </div>
  );
}