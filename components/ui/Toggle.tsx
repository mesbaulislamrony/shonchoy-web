'use client';

import * as React from 'react';

type ToggleProps = {
  defaultOn?: boolean;
  label?: string;
};

export function Toggle({ defaultOn = false, label }: ToggleProps) {
  const [on, setOn] = React.useState<boolean>(defaultOn);
  const trackClass = on ? 'relative h-7 w-12 rounded-full bg-emerald-700' : 'relative h-7 w-12 rounded-full bg-slate-300';
  const knobClass = on
    ? 'absolute left-1 top-1 size-5 translate-x-5 rounded-full bg-white'
    : 'absolute left-1 top-1 size-5 rounded-full bg-white';

  return (
    <>
      {label && <span className="mb-2 block text-sm font-normal text-slate-600">{label}</span>}
      <button
        type="button"
        role="switch"
        aria-label={label}
        aria-checked={on}
        onClick={() => setOn((v) => !v)}
        className={trackClass}>
        <span className={knobClass} />
      </button>
    </>
  );
}
