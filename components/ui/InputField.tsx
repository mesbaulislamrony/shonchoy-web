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
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
};

export function InputField({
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
  onChange,
}: FieldProps) {
  const inputClass = locked ? 'bg-slate-200  text-slate-600' : 'bg-white text-slate-700';
  return (
    <div className={className}>
      <label className="mb-1 block text-sm font-normal text-slate-600">{label}</label>
      <input
        name={name}
        autoComplete={autoComplete}
        inputMode={inputMode}
        value={value}
        defaultValue={defaultValue}
        type={type}
        placeholder={placeholder}
        disabled={locked}
        onChange={onChange}
        className={`h-12 w-full rounded-xl border border-slate-300 px-4 font-normal placeholder:text-slate-600 ${inputClass}`}
      />
    </div>
  );
}
