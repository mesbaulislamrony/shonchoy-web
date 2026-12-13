'use client';

import * as React from 'react';
import { Avatar } from '@/components/ui/Avatar';
import { Card } from '@/components/ui/Card';
import { Header } from '@/components/ui/Header';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { WalletPicker } from '@/components/ui/WalletPicker';
import { InputField } from '@/components/ui/InputField';

export function PaymentContent() {
  const wallets = [
    { name: 'বিকাশ', balance: '২৮,৪০০' },
    { name: 'নগদ', balance: '১৯,২৫০' },
    { name: 'রকেট', balance: '৯,৩০০' },
    { name: 'ব্যাংক', balance: '৬,৫০০' },
  ];

  return (
    <>
      <Header title="টাকা পরিশোধ করুন" subtitle="কার কাছে কত পাবেন, কাকে কত দেবেন" backHref="/bokeya" />
      <div className="-mt-12 mx-5">
        <Card className="">
          <div className="flex items-center gap-3">
            <Avatar letter="ম" tone="violet" />
            <div className="flex-1">
              <div className="text-sm font-semibold text-slate-700">মিতা রহমান</div>
              <div className="text-xs font-normal text-slate-600">মেয়াদ: ২৫ অক্টোবর</div>
            </div>
            <div className="flex flex-col items-end">
              <div className="text-xs font-normal text-slate-600">বাকি</div>
              <div className="text-sm font-bold text-red-600">৬,২০০ টাকা</div>
            </div>
          </div>
          <div className="mt-3">
            <ProgressBar percent={38} tone="rose" />
          </div>
          <div className="mt-2 text-xs font-normal text-slate-600">৩,৮০০ টাকা পরিশোধিত / ১০,০০০</div>
        </Card>

        <Card className="mt-4">
          <InputField label="পরিশোধের পরিমাণ" placeholder="২,০০০" />
          <div className="mb-2 mt-4 text-sm font-normal text-slate-600">কোন ওয়ালেট থেকে পরিশোধ করবেন</div>
          <WalletPicker items={wallets} defaultIndex={0} tone="rose" />
          <div className="mt-2 text-xs font-semibold text-red-700">বিকাশ থেকে ২,০০০ টাকা কমবে</div>
          <InputField className="mt-4" label="তারিখ" placeholder="আজ, ১৭ অক্টোবর ২০২৬" />
          <InputField className="mt-4" label="নোট (ঐচ্ছিক)" placeholder="যেমন: কিস্তির টাকা" />
        </Card>

        <div className="mt-4">
          <button
            type="button"
            className="inline-flex h-14 w-full items-center justify-center rounded-xl bg-red-600 px-4 text-sm font-semibold text-white">
            পরিশোধ নিশ্চিত করুন
          </button>
        </div>
      </div>
    </>
  );
}
