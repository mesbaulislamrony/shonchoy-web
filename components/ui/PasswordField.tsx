'use client';

import * as React from 'react';
import { Field } from './Field';
import { Eye } from 'lucide-react';

type PasswordFieldProps = {
  label: string;
  placeholder?: string;
  value?: string;
  locked?: boolean;
  className?: string;
  name?: string;
  autoComplete?: string;
};

export function PasswordField({ label, placeholder, value, locked = false }: PasswordFieldProps) {
  return (
    <Field label={label} placeholder={placeholder} value={value} type="password" locked={locked}>
      <button
        type="button"
        aria-label="পাসওয়ার্ড দেখুন"
        className="absolute right-0 top-0 flex size-12 items-center justify-center text-slate-600">
        <Eye />
      </button>
    </Field>
  );
}
