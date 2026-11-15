'use client';

import * as React from 'react';
import { Calendar } from 'lucide-react';

type DateFieldProps = {
  value: string;
};

export function DateField({ value }: DateFieldProps) {
  return (
    <div>
      <label className="mb-1.5 block text-[14px] font-[500] text-[#44574b]">তারিখ</label>
      <div className="relative flex min-h-[48px] items-center rounded-[12px] border border-[#d5e0d9] bg-[#f4f8f5] px-[14px]">
        <Calendar />
        <input
          value={value}
          readOnly
          className="w-full bg-transparent text-[16px] text-[#14291c] outline-none pl-[44px]"
        />
      </div>
    </div>
  );
}
