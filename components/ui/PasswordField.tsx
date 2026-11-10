"use client";

import * as React from "react";
import { Field } from "./field";

type PasswordFieldProps = {
  label: string;
  placeholder?: string;
  value?: string;
  locked?: boolean;
  className?: string;
  name?: string;
  autoComplete?: string;
};

/** Field with eye toggle (design/add-wallet.html). */
export function PasswordField({
  label,
  placeholder,
  value,
  locked = false,
}: PasswordFieldProps) {
  return (
    <Field
      label={label}
      placeholder={placeholder}
      value={value}
      type="password"
      locked={locked}
    >
      <button
        type="button"
        aria-label="পাসওয়ার্ড দেখুন"
        className="absolute top-1/2 right-[6px] flex h-11 w-11 -translate-y-1/2 items-center justify-center"
      >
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
          <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 12z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      </button>
    </Field>
  );
}