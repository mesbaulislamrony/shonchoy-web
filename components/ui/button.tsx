'use client';

import * as React from 'react';
import { LoaderCircle } from 'lucide-react';

type ButtonProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className'> & {
  variant?: 'primary' | 'payable' | 'secondary' | 'danger';
  size?: 'md' | 'lg';
  fullWidth?: boolean;
  loading?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
};

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled = false,
  children,
  ...props
}: ButtonProps) {
  void fullWidth;
  const styles: Record<NonNullable<ButtonProps['variant']>, Record<NonNullable<ButtonProps['size']>, string>> = {
    primary: {
      md: 'inline-flex h-12 w-full items-center justify-center rounded-xl bg-emerald-700 px-4 text-base font-semibold text-white',
      lg: 'inline-flex h-14 w-full items-center justify-center rounded-xl bg-emerald-700 px-4 text-base font-semibold text-white',
    },
    payable: {
      md: 'inline-flex h-12 w-full items-center justify-center rounded-xl bg-rose-600 px-4 text-base font-semibold text-white',
      lg: 'inline-flex h-14 w-full items-center justify-center rounded-xl bg-rose-600 px-4 text-base font-semibold text-white',
    },
    secondary: {
      md: 'inline-flex h-12 w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-base font-semibold text-slate-900',
      lg: 'inline-flex h-14 w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-base font-semibold text-slate-900',
    },
    danger: {
      md: 'inline-flex h-12 w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-base font-semibold text-red-600',
      lg: 'inline-flex h-14 w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-base font-semibold text-red-600',
    },
  };

  return (
    <button
      className={styles[variant][size]}
      disabled={disabled || loading}
      {...props}>
      {loading ? (
        <span className="flex items-center gap-2">
          <LoaderCircle />
          লোড হচ্ছে...
        </span>
      ) : (
        children
      )}
    </button>
  );
}
