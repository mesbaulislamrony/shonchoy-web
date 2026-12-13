'use client';

import * as React from 'react';
import { InputField } from './InputField';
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

export function PasswordField({ label, placeholder, value, locked = false, className, name, autoComplete }: PasswordFieldProps) {
  return (
    <div className={className}>
      <div className="relative">
        <InputField label={label} placeholder={placeholder} value={value} type="password" locked={locked} name={name} autoComplete={autoComplete} />
      </div>
    </div>
  );
}
