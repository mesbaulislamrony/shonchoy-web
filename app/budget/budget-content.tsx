'use client';

import { ROUTES } from '@/lib/routes';
import * as React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { SwitchField } from '@/components/ui/SwitchField';
import { InputField } from '@/components/ui/InputField';
import { QuickAmounts } from '@/components/ui/QuickAmounts';

const QUICK_AMOUNTS = ['১০,০০০', '১৫,০০০', '২০,০০০', '২৫,০০০', '৩০,০০০', '২০,০০০', '২৫,০০০'];
const THRESHOLDS = ['৫০%', '৭০%', '৮০%', '৯০%'];

export function MonthlyBudgetContent() {
  const [selectedQuick, setSelectedQuick] = React.useState(3);
  const [selectedThreshold, setSelectedThreshold] = React.useState(2);

  return (
    <>
      <Header title="মাসিক বাজেট" subtitle="প্রতি মাসে কত টাকা খরচ করবেন ঠিক করুন" backHref="/profile" />

      <div className="-mt-12 mx-5">
        <Card className="">
          <InputField label="মাসিক বাজেট" placeholder="25,000" />
          <QuickAmounts amounts={QUICK_AMOUNTS} selected={selectedQuick} onSelect={setSelectedQuick} />
          <div className="mt-4 rounded-xl bg-emerald-100 px-4 py-3 text-sm text-emerald-700 font-semibold">
            দিনে গড়ে ৮৩৩ টাকা খরচ করতে পারবেন
          </div>
        </Card>

        <Card className="mt-4">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-normal">এই মাসের অবস্থা</span>
            <span className="text-sm text-slate-600">১৮,৫৪০ / ২৫,০০০</span>
          </div>
          <div className="my-3 h-3 overflow-hidden rounded-full bg-slate-200">
            <div className="h-full rounded-full bg-emerald-700" style={{ width: '74%' }} />
          </div>
          <div className="flex justify-between text-sm">
            <span className="font-semibold text-emerald-700">খরচ ৭৪%</span>
            <span className="font-semibold text-emerald-700">বাকি ২৬% (৬,৪৬০ টাকা)</span>
          </div>
        </Card>

        <Card className="mt-4">
          <div className="flex items-center gap-3 pb-3">
            <div className="flex-1">
              <div className="text-sm font-normal">সতর্কবার্তা পান</div>
              <div className="text-xs text-slate-600">বাজেটের কতটা খরচ হলে জানাবো</div>
            </div>
            <SwitchField checked={true} onChange={() => {}} label="চালু" />
          </div>
          <div className="flex gap-3 pb-3">
            {THRESHOLDS.map((t, i) => (
              <span
                key={t}
                onClick={() => setSelectedThreshold(i)}
                className={
                  i === selectedThreshold
                    ? 'cursor-pointer rounded-xl px-3 py-2 text-sm bg-emerald-100 text-emerald-700'
                    : 'cursor-pointer rounded-xl px-3 py-2 text-sm bg-slate-200 text-slate-600'
                }>
                {t}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <div className="flex-1 text-sm font-normal">প্রতি মাসে একই বাজেট</div>
              <div className="text-xs text-slate-600">নতুন মাসে নিজে থেকে চালু হবে</div>
            </div>
            <SwitchField checked={true} onChange={() => {}} label="চালু" />
          </div>
        </Card>

        <div className="mt-4">
          <button
            type="button"
            className="w-full rounded-xl bg-emerald-700 px-4 py-3 text-center text-white font-semibold transition-colors hover:bg-emerald-600">
            বাজেট সংরক্ষণ করুন
          </button>
        </div>
      </div>
    </>
  );
}
