'use client';

import * as React from 'react';
import { Field } from './field';
import Icon from './Icon';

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
        className="absolute top-1/2 right-[6px] flex h-11 w-11 -translate-y-1/2 items-center justify-center">
        <Icon name="eye" />
      </button>
    </Field>
  );
}
