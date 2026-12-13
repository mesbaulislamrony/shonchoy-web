'use client';

import * as React from 'react';

type SwitchProps = {
  checked: boolean;
  onChange: (value: boolean) => void;
  label?: string;
};

export function SwitchField({ checked, onChange, label }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-label={label}
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={checked ? 'relative h-7 w-12 rounded-full bg-emerald-700' : 'relative h-7 w-12 rounded-full bg-slate-300'}>
      <span className={checked ? 'absolute left-1 top-1 size-5 translate-x-5 rounded-full bg-white' : 'absolute left-1 top-1 size-5 rounded-full bg-white'} />
    </button>
  );
}
