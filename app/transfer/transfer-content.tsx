'use client';

import * as React from 'react';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { InputField } from '@/components/ui/InputField';
import { QuickAmounts } from '@/components/ui/QuickAmounts';
import { WalletPicker } from '@/components/ui/WalletPicker';
import { ArrowDownUp } from 'lucide-react';

const QUICK_AMOUNTS = ['১,০০০', '২,৫০০', '৫,০০০', 'সব টাকা'];
const TO_WALLETS = [
  { name: 'নগদ', balance: '১৯,২৫০' },
  { name: 'রকেট', balance: '৯,৩০০' },
  { name: 'ব্যাংক', balance: '৬,৫০০' },
];

export function WalletTransferContent() {
  const [selectedTo, setSelectedTo] = React.useState(0);
  const [selectedQuick, setSelectedQuick] = React.useState(2);

  return (
    <>
      <Header title="ওয়ালেট ট্রান্সফার" subtitle="এক ওয়ালেট থেকে অন্য ওয়ালেটে টাকা সরান" backHref="/home" />
      <div className="-mt-12 mx-5">
        <Card>
          <div className="">
            <div className="text-xs text-slate-600">কোথা থেকে পাঠাবেন</div>
            <div className="mt-[6px] flex items-center justify-between">
              <div>
                <div className="text-lg font-bold">বিকাশ</div>
                <div className="text-xs text-slate-600">•••• ০১৩৪</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-slate-600">ব্যালেন্স</div>
                <div className="text-lg font-bold text-emerald-700">২৮,৪০০ টাকা</div>
              </div>
            </div>
          </div>

          <div className="relative z-[2] -my-[10px] flex justify-center">
            <button
              type="button"
              aria-label="ওয়ালেট অদলবদল করুন"
              className="flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-[#f4f8f5]">
              <ArrowDownUp />
            </button>
          </div>

          <div className="">
            <div className="mb-2 text-xs text-slate-600">কোন ওয়ালেটে পাবে</div>
            <WalletPicker items={TO_WALLETS} defaultIndex={selectedTo} />
          </div>
        </Card>

        <Card className="mt-4">
          <InputField label="ট্রান্সফারের পরিমাণ" placeholder="৫,০০০" />
          <QuickAmounts amounts={QUICK_AMOUNTS} selected={selectedQuick} onSelect={setSelectedQuick} />
          <InputField label="তারিখ ও সময়" placeholder="আজ, ১৮ অক্টোবর ২০২৬, ১০:০০ AM" />
          <InputField label="নোট (ঐচ্ছিক)" placeholder="যেমন: খরচের জন্য" />
        </Card>

        <Card className="mt-4">
          <div className="flex justify-between py-[10px]">
            <span className="text-slate-600">বিকাশ-এ বাকি থাকবে</span>
            <b className="text-red-700">২৩,৪০০ টাকা</b>
          </div>
          <div className="flex justify-between border-t border-[#e8efea] py-[10px]">
            <span className="text-slate-600">নগদ-এ হবে</span>
            <b className="text-emerald-700">২৪,২৫০ টাকা</b>
          </div>
        </Card>

        <div className="mt-4">
          <button
            type="button"
            className="w-full rounded-xl bg-emerald-700 px-4 py-3 text-center text-white font-semibold transition-colors hover:bg-emerald-600">
            ট্রান্সফার করুন
          </button>
        </div>
      </div>
    </>
  );
}
