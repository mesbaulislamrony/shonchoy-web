import * as React from 'react';

type FieldProps = {
  label: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  type?: 'text' | 'tel' | 'password' | 'number' | 'email';
  locked?: boolean;
  className?: string;
  name?: string;
  autoComplete?: string;
  inputMode?: 'text' | 'email' | 'tel' | 'search' | 'url';
  children?: React.ReactNode;
};

export function Field({
  label,
  placeholder,
  value,
  defaultValue,
  type = 'text',
  locked = false,
  className = '',
  name,
  autoComplete,
  inputMode,
  children,
}: FieldProps) {
  const inputClasses = {
    open: children
      ? 'h-12 w-full rounded-xl border border-slate-300 bg-white px-4 pr-12 text-base font-normal text-slate-900 placeholder:text-slate-600'
      : 'h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-base font-normal text-slate-900 placeholder:text-slate-600',
    locked: children
      ? 'h-12 w-full rounded-xl border border-slate-300 bg-slate-200 px-4 pr-12 text-base font-normal text-slate-600 placeholder:text-slate-600'
      : 'h-12 w-full rounded-xl border border-slate-300 bg-slate-200 px-4 text-base font-normal text-slate-600 placeholder:text-slate-600',
  };
  return (
    <div className={className}>
      <label className="mb-1 block text-sm font-normal text-slate-600">{label}</label>
      <div className={children ? 'relative' : ''}>
        <input
          name={name}
          autoComplete={autoComplete}
          inputMode={inputMode}
          value={value}
          defaultValue={defaultValue}
          type={type}
          placeholder={placeholder}
          disabled={locked}
          className={locked ? inputClasses.locked : inputClasses.open}
        />
        {children}
      </div>
    </div>
  );
}
