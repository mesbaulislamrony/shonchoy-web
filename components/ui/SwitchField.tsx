'use client';

import * as React from 'react';

type SwitchProps = {
  checked: boolean;
  onChange: (value: boolean) => void;
  label?: string;
};

export function SwitchField({ checked, onChange, label }: SwitchProps) {
  return (
    <button type="button" role="switch" aria-label={label} aria-checked={checked} onClick={() => onChange(!checked)} className="relative flex size-12 items-center justify-center">
      <span className={`flex h-7 w-12 items-center rounded-full ${checked ? 'bg-emerald-700' : 'bg-slate-300'}`}>
        <span className={`ml-1 size-5 rounded-full bg-white ${checked ? 'translate-x-5' : ''}`} />
      </span>
    </button>
  );
}
