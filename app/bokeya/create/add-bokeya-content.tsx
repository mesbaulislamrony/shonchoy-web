'use client';

import * as React from 'react';
import { Calendar } from 'lucide-react';
import { FixedCTA } from '@/components/ui/FixedCTA';
import { Segmented } from '@/components/ui/Segmented';
import { WalletPicker } from '@/components/ui/WalletPicker';

export function AddBokeyaContent() {
  const [tab, setTab] = React.useState(1); // 0 = আমি টাকা দেবো, 1 = আমি টাকা পাবো
  const wallets = [
    { name: 'বিকাশ', balance: '২৮,৪০০' },
    { name: 'নগদ', balance: '১৯,২৫০' },
    { name: 'রকেট', balance: '৯,৩০০' },
    { name: 'ব্যাংক', balance: '৬,৫০০' },
  ];

  return (
    <>
      <div className="h-16 bg-emerald-700" />
      <div className="fixed inset-0 bg-black/50" />
      <div className="fixed inset-x-0 bottom-0 top-16 mx-auto max-w-sm overflow-y-auto rounded-t-2xl bg-white p-4 pb-24">
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-slate-900">নতুন বকেয়া যোগ করুন</span>
          <button
            type="button"
            aria-label="বন্ধ করুন"
            className="flex size-12 items-center justify-center rounded-xl bg-slate-200 text-xl text-slate-600">
            ✕
          </button>
        </div>

        <div className="mt-4">
          <Segmented
            options={[{ value: 'payable', label: 'আমি টাকা দেবো' }, { value: 'receivable', label: 'আমি টাকা পাবো' }]}
            activeIndex={tab}
            onChange={setTab}
          />
        </div>

        <div className="mb-2 mt-4 text-sm font-normal text-slate-600">ব্যক্তির নাম</div>
        <div className="flex h-12 items-center rounded-xl border border-slate-300 bg-white px-4 text-base font-normal text-slate-600">
          যেমন: করিম হোসেন
        </div>

        <div className="mb-2 mt-4 text-sm font-normal text-slate-600">ফোন নম্বর (ঐচ্ছিক)</div>
        <div className="flex gap-2">
          <div className="flex h-12 items-center rounded-xl border border-slate-300 bg-white px-4 text-base font-semibold text-slate-900">
            +৮৮
          </div>
          <div className="flex h-12 flex-1 items-center rounded-xl border border-slate-300 bg-white px-4 text-base font-normal text-slate-600">
            ০১XXXXXXXXX
          </div>
        </div>

        <div className="mb-2 mt-4 text-sm font-normal text-slate-600">টাকার পরিমাণ</div>
        <div className="flex h-14 items-center rounded-xl border border-emerald-700 bg-white px-4 text-xl font-bold text-slate-900">
          ৫,০০০ <span className="text-base font-normal text-slate-600">টাকা</span>
        </div>

        <div className="mb-2 mt-4 text-sm font-normal text-slate-600">কোন ওয়ালেট থেকে টাকা দিয়েছেন</div>
        <WalletPicker items={wallets} defaultIndex={0} />
        <div className="mt-2 text-xs font-semibold text-emerald-700">বিকাশ থেকে ৫,০০০ টাকা কমবে</div>

        <div className="mb-2 mt-4 text-sm font-normal text-slate-600">ফেরত পাওয়ার মেয়াদ (ঐচ্ছিক)</div>
        <div className="flex h-12 items-center justify-between rounded-xl border border-slate-300 bg-white px-4 text-base font-normal text-slate-900">
          <span>৩০ অক্টোবর, ২০২৬</span>
          <Calendar />
        </div>

        <div className="mb-2 mt-4 text-sm font-normal text-slate-600">নোট (ঐচ্ছিক)</div>
        <div className="flex h-12 items-center rounded-xl border border-slate-300 bg-white px-4 text-base font-normal text-slate-600">
          যেমন: দোকানের মাল কেনার জন্য
        </div>

        <FixedCTA>
          <button
            type="button"
            className="inline-flex h-14 w-full items-center justify-center rounded-xl bg-emerald-700 px-4 text-base font-semibold text-white">
            বকেয়া সংরক্ষণ করুন
          </button>
        </FixedCTA>
      </div>
    </>
  );
}
