'use client';

import { BackLink } from '@/components/ui/BackLink';
import { ROUTES } from '@/lib/routes';
import * as React from 'react';
import { ChevronRight } from 'lucide-react';

const QUICK_AMOUNTS = ['১০,০০০', '১৫,০০০', '২০,০০০', '২৫,০০০', '৩০,০০০'];
const THRESHOLDS = ['৫০%', '৭০%', '৮০%', '৯০%'];

export function MonthlyBudgetContent() {
  const [selectedQuick, setSelectedQuick] = React.useState(3);
  const [selectedThreshold, setSelectedThreshold] = React.useState(2);

  return (
    <>
      <header className="rounded-b-xl bg-emerald-700 px-4 pt-6 pb-6 text-white">
        <div className="flex items-center gap-3">
          <BackLink href={ROUTES.profile} />
          <span className="text-xl font-bold">মাসিক বাজেট</span>
        </div>
        <div className="mt-4 text-sm opacity-95">প্রতি মাসে কত টাকা খরচ করবেন ঠিক করুন</div>
      </header>

      <div className="mx-4 -mt-10 rounded-xl bg-white p-4 shadow-sm">
        <div className="mb-2 text-sm text-slate-600">মাসিক বাজেট</div>
        <div className="rounded-xl border-2 border-emerald-700 px-4 py-3 text-xl font-bold">
          25,000 <span className="text-base font-normal">টাকা</span>
        </div>
        <div className="mt-3 flex gap-2">
          {QUICK_AMOUNTS.map((a, i) => (
            <span key={a} onClick={() => setSelectedQuick(i)} className="cursor-pointer rounded-xl px-3 py-2 text-sm">
              {a}
            </span>
          ))}
        </div>
        <div className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700 font-semibold">
          দিনে গড়ে ৮৩৩ টাকা খরচ করতে পারবেন
        </div>
      </div>

      <div className="mx-4 mt-4 rounded-xl bg-white p-4 shadow-sm">
        <div className="flex items-baseline justify-between">
          <span className="text-base font-normal">এই মাসের অবস্থা</span>
          <span className="text-sm text-slate-600">১৮,৫৪০ / ২৫,০০০</span>
        </div>
        <div className="my-3 h-3 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full rounded-full bg-emerald-700" style={{ width: '74%' }} />
        </div>
        <div className="flex justify-between text-sm">
          <span className="font-semibold text-emerald-700">খরচ ৭৪%</span>
          <span className="font-semibold text-emerald-700">বাকি ২৬% (৬,৪৬০ টাকা)</span>
        </div>
      </div>
      <div className="mx-4 mt-4 rounded-xl bg-white px-4 py-1 shadow-sm">
        <div className="flex items-center gap-3 pb-3">
          <div className="flex-1">
            <div className="text-base font-normal">সতর্কবার্তা পান</div>
            <div className="text-xs text-slate-600">বাজেটের কতটা খরচ হলে জানাবো</div>
          </div>
          <span
            role="img"
            aria-label="চালু"
            className="relative inline-block h-7 w-12 flex-none rounded-full bg-emerald-700">
            <span className="absolute right-[3px] top-[3px] h-[22px] w-[22px] rounded-full bg-white" />
          </span>
        </div>
        <div className="flex gap-2 pb-3">
          {THRESHOLDS.map((t, i) => (
            <span
              key={t}
              onClick={() => setSelectedThreshold(i)}
              className={
                i === selectedThreshold
                  ? 'cursor-pointer rounded-xl px-3 py-2 text-sm bg-emerald-50 text-emerald-700'
                  : 'cursor-pointer rounded-xl px-3 py-2 text-sm bg-slate-200 text-slate-600'
              }>
              {t}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-3 border-t border-slate-300 pb-3">
          <div className="flex-1">
            <div className="flex-1 text-base font-normal">প্রতি মাসে একই বাজেট</div>
            <div className="text-xs text-slate-600">নতুন মাসে নিজে থেকে চালু হবে</div>
          </div>
          <span
            role="img"
            aria-label="চালু"
            className="relative inline-block h-7 w-12 flex-none rounded-full bg-emerald-700">
            <span className="absolute right-[3px] top-[3px] h-[22px] w-[22px] rounded-full bg-white" />
          </span>
        </div>
      </div>

      <div className="px-4 pb-5 pt-3">
        <button
          type="button"
          className="flex h-14 w-full items-center justify-center rounded-xl border-0 bg-emerald-700 text-base font-semibold text-white">
          বাজেট সংরক্ষণ করুন
        </button>
      </div>
    </>
  );
}
