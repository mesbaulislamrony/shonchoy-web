"use client";

import * as React from "react";
import { Spinner } from "@/components/ui/Icon";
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
    "font-hind-siliguri rounded font-semibold transition-colors disabled:opacity-50 disabled:pointer-events-none";
  const variants: Record<string, string> = {
    primary: `bg-emerald-600 text-white`,
    secondary: `bg-white border border-slate-300 text-slate-900`,
    danger: `bg-rose-500 text-white`,
    ghost: `text-slate-500 hover:bg-slate-100 font-semibold`,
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
          <Spinner name="spinner" className="h-4 w-4" />
          লোড হচ্ছে...
        </span>
      ) : (
        children
      )}
    </button>
  );
}