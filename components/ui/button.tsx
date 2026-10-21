"use client";

import * as React from "react";
import { colors } from "@/lib/tokens";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  loading?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
};

export function Button({
  className = "",
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  disabled = false,
  children,
  ...props
}: ButtonProps) {
  const base =
    "font-hind-siliguri rounded-[14px] font-semibold transition-colors disabled:opacity-50 disabled:pointer-events-none";
  const variants: Record<string, string> = {
    primary: `bg-[#0b8a45] text-white`,
    secondary: `bg-white border border-[#d5e0d9] text-[#14291c]`,
    danger: `bg-[#c2334d] text-white`,
    ghost: `text-[#44574b]`,
  };
  const sizes: Record<string, string> = {
    sm: "min-h-[44px] text-sm px-4",
    md: "min-h-[54px] text-base px-6",
    lg: "min-h-[54px] text-lg px-6",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${fullWidth ? "w-full" : ""} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <svg
            className="animate-spin h-4 w-4 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          লোড হচ্ছে...
        </span>
      ) : (
        children
      )}
    </button>
  );
}