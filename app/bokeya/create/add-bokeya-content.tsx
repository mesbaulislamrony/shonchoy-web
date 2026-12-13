'use client';

import * as React from 'react';
import { Card } from '@/components/ui/Card';
import { Header } from '@/components/ui/Header';
import { Segmented } from '@/components/ui/Segmented';
import { WalletPicker } from '@/components/ui/WalletPicker';
import { InputField } from '@/components/ui/InputField';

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
        <Card className="mt-4">
          <Segmented
            options={[
              { value: 'payable', label: 'আমি টাকা দেবো' },
              { value: 'receivable', label: 'আমি টাকা পাবো' },
            ]}
            activeIndex={tab}
            onChange={setTab}
          />
          <InputField className="mt-4" label="ব্যক্তির নাম" placeholder="যেমন: করিম হোসেন" />
          <InputField className="mt-4" label="ফোন নম্বর (ঐচ্ছিক)" placeholder="০১XXXXXXXXX" />
          <InputField className="mt-4" label="টাকার পরিমাণ" placeholder="৫,০০০" />
          <div className="mb-2 mt-4 text-sm font-normal text-slate-600">কোন ওয়ালেট থেকে টাকা দিয়েছেন</div>
          <WalletPicker items={wallets} defaultIndex={0} />
          <div className="mt-2 text-xs font-semibold text-emerald-700">বিকাশ থেকে ৫,০০০ টাকা কমবে</div>
          <InputField className="mt-4" label="ফেরত পাওয়ার মেয়াদ (ঐচ্ছিক)" placeholder="৩০ অক্টোবর, ২০২৬" />
          <InputField className="mt-4" label="নোট (ঐচ্ছিক)" placeholder="যেমন: দোকানের মাল কেনার জন্য" />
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
