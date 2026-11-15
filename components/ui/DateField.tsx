'use client';

import { Calendar } from 'lucide-react';

type DateFieldProps = {
  value: string;
};

export function DateField({ value }: DateFieldProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-normal text-slate-600">তারিখ</label>
      <div className="flex items-center gap-2">
        <input
          value={value}
          readOnly
          className="h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-base font-normal text-slate-900"
        />
        <Calendar aria-hidden="true" />
      </div>
    </div>
  );
}
