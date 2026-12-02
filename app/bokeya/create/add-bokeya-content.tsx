'use client';

import * as React from 'react';
import { Calendar } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Header } from '@/components/ui/Header';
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
      <Header title="নতুন বকেয়া যোগ করুন" subtitle="কার কাছে কত পাবেন, কাকে কত দেবেন" backHref="/bokeya" />
      <div className="-mt-12 mx-5">
        <Segmented
          options={[
            { value: 'payable', label: 'আমি টাকা দেবো' },
            { value: 'receivable', label: 'আমি টাকা পাবো' },
          ]}
          activeIndex={tab}
          onChange={setTab}
        />
        <Card className="mt-4">
          <div className="mb-2 text-sm font-normal text-slate-600">ব্যক্তির নাম</div>
          <div className="flex h-12 items-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-normal text-slate-600">
            যেমন: করিম হোসেন
          </div>

          <div className="mb-2 mt-4 text-sm font-normal text-slate-600">ফোন নম্বর (ঐচ্ছিক)</div>
          <div className="flex gap-3">
            <div className="flex h-12 items-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700">
              +৮৮
            </div>
            <div className="flex h-12 flex-1 items-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-normal text-slate-600">
              ০১XXXXXXXXX
            </div>
          </div>

          <div className="mb-2 mt-4 text-sm font-normal text-slate-600">টাকার পরিমাণ</div>
          <div className="flex h-14 items-center rounded-xl border border-emerald-700 bg-white px-4 text-lg font-bold text-slate-700">
            ৫,০০০ <span className="text-sm font-normal text-slate-600">টাকা</span>
          </div>

          <div className="mb-2 mt-4 text-sm font-normal text-slate-600">কোন ওয়ালেট থেকে টাকা দিয়েছেন</div>
          <WalletPicker items={wallets} defaultIndex={0} />
          <div className="mt-2 text-xs font-semibold text-emerald-700">বিকাশ থেকে ৫,০০০ টাকা কমবে</div>

          <div className="mb-2 mt-4 text-sm font-normal text-slate-600">ফেরত পাওয়ার মেয়াদ (ঐচ্ছিক)</div>
          <div className="flex h-12 items-center justify-between rounded-xl border border-slate-300 bg-white px-4 text-sm font-normal text-slate-700">
            <span>৩০ অক্টোবর, ২০২৬</span>
            <Calendar />
          </div>

          <div className="mb-2 mt-4 text-sm font-normal text-slate-600">নোট (ঐচ্ছিক)</div>
          <div className="flex h-12 items-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-normal text-slate-600">
            যেমন: দোকানের মাল কেনার জন্য
          </div>
        </Card>

        <div className="mt-4">
          <button
            type="button"
            className="inline-flex h-14 w-full items-center justify-center rounded-xl bg-emerald-700 px-4 text-sm font-semibold text-white">
            বকেয়া সংরক্ষণ করুন
          </button>
        </div>
      </div>
    </>
  );
}
