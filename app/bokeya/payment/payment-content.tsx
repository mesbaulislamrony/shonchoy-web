'use client';

import * as React from 'react';
import { Calendar } from 'lucide-react';
import { Avatar } from '@/components/ui/Avatar';
import { Card } from '@/components/ui/Card';
import { FixedCTA } from '@/components/ui/FixedCTA';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { WalletPicker } from '@/components/ui/WalletPicker';

export function PaymentContent() {
  const wallets = [
    { name: 'বিকাশ', balance: '২৮,৪০০' },
    { name: 'নগদ', balance: '১৯,২৫০' },
    { name: 'রকেট', balance: '৯,৩০০' },
    { name: 'ব্যাংক', balance: '৬,৫০০' },
  ];

  return (
    <>
      <div className="h-16 bg-rose-600" />
      <div className="fixed inset-0 bg-black/50" />
      <div className="fixed inset-x-0 bottom-0 top-16 mx-auto max-w-sm overflow-y-auto rounded-t-2xl bg-white p-4 pb-24">
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-slate-900">টাকা পরিশোধ করুন</span>
          <button
            type="button"
            aria-label="বন্ধ করুন"
            className="flex size-12 items-center justify-center rounded-xl bg-slate-200 text-xl text-slate-600">
            ✕
          </button>
        </div>

        <Card className="mt-4">
          <div className="flex items-center gap-3">
            <Avatar letter="ম" tone="violet" />
            <div className="flex-1">
              <div className="text-base font-semibold text-slate-900">মিতা রহমান</div>
              <div className="text-xs font-normal text-slate-600">মেয়াদ: ২৫ অক্টোবর</div>
            </div>
            <div className="flex flex-col items-end">
              <div className="text-xs font-normal text-slate-600">বাকি</div>
              <div className="text-base font-bold text-rose-600">৬,২০০ টাকা</div>
            </div>
          </div>
          <div className="mt-3"><ProgressBar percent={38} tone="rose" /></div>
          <div className="mt-2 text-xs font-normal text-slate-600">৩,৮০০ টাকা পরিশোধিত / ১০,০০০</div>
        </Card>

        <div className="mb-2 mt-4 text-sm font-normal text-slate-600">পরিশোধের পরিমাণ</div>
        <div className="flex h-14 items-center rounded-xl border border-rose-600 bg-white px-4 text-xl font-bold text-slate-900">
          ২,০০০ <span className="text-base font-normal text-slate-600">টাকা</span>
        </div>
        <div className="mt-2 flex gap-2">
          <span className="inline-flex h-12 items-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-normal text-slate-600">
            ১,০০০
          </span>
          <span className="inline-flex h-12 items-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-normal text-slate-600">
            অর্ধেক
          </span>
          <span className="inline-flex h-12 items-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-normal text-slate-600">
            সম্পূর্ণ ৬,২০০
          </span>
        </div>

        <div className="mb-2 mt-4 text-sm font-normal text-slate-600">কোন ওয়ালেট থেকে পরিশোধ করবেন</div>
        <WalletPicker items={wallets} defaultIndex={0} tone="rose" />
        <div className="mt-2 text-xs font-semibold text-rose-700">বিকাশ থেকে ২,০০০ টাকা কমবে</div>

        <div className="mb-2 mt-4 text-sm font-normal text-slate-600">তারিখ</div>
        <div className="flex h-12 items-center justify-between rounded-xl border border-slate-300 bg-white px-4 text-base font-normal text-slate-900">
          <span>আজ, ১৭ অক্টোবর ২০২৬</span>
          <Calendar />
        </div>

        <div className="mb-2 mt-4 text-sm font-normal text-slate-600">নোট (ঐচ্ছিক)</div>
        <div className="flex h-12 items-center rounded-xl border border-slate-300 bg-white px-4 text-base font-normal text-slate-600">
          যেমন: কিস্তির টাকা
        </div>

        <div className="mt-4 rounded-xl bg-rose-100 px-4 py-3 text-sm font-semibold text-rose-700">
          পরিশোধের পর বাকি থাকবে ৪,২০০ টাকা
        </div>

        <FixedCTA>
          <button
            type="button"
            className="inline-flex h-14 w-full items-center justify-center rounded-xl bg-rose-600 px-4 text-base font-semibold text-white">
            পরিশোধ নিশ্চিত করুন
          </button>
        </FixedCTA>
      </div>
    </>
  );
}
