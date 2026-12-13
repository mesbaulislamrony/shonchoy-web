'use client';

import * as React from 'react';
import { LoaderCircle } from 'lucide-react';

type ButtonProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className'> & {
  variant?: 'primary' | 'danger';
  loading?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
};

const VARIANT_CLASSES: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: 'bg-emerald-700 text-white',
  danger: 'bg-red-600 text-white',
};

export function Button({
  variant = 'primary',
  loading = false,
  disabled = false,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`mt-4 inline-flex h-12 w-full items-center justify-center rounded-xl px-4 text-sm font-semibold ${VARIANT_CLASSES[variant]}`}
      disabled={disabled || loading}
      {...props}>
      {loading ? (
        <span className="flex items-center gap-3">
          <LoaderCircle />
          লোড হচ্ছে...
        </span>
      ) : (
        children
      )}
    </button>
  );
}
