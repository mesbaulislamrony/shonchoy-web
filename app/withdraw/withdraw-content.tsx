'use client';

import * as React from 'react';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { WalletPicker } from '@/components/ui/WalletPicker';
import { InputField } from '@/components/ui/InputField';
import { QuickAmounts } from '@/components/ui/QuickAmounts';

const WALLETS = [
  { name: 'বিকাশ', balance: '২৮,৪০০' },
  { name: 'নগদ', balance: '১৯,২৫০' },
  { name: 'রকেট', balance: '৯,৩০০' },
  { name: 'ব্যাংক', balance: '৬,৫০০' },
];

const QUICK_AMOUNTS = ['৫০০', '১,০০০', '২,৫০০', '৫,০০০', 'সব টাকা'];

export function WithdrawContent() {
  const [selectedWallet, setSelectedWallet] = React.useState(0);

  return (
    <>
      <Header title="টাকা তুলুন" subtitle="ওয়ালেট থেকে টাকা উত্তোলন করুন" backHref="/home" />
      <div className="-mt-12 mx-5">
        <Card>
          <div className="mb-2 text-sm text-slate-600">কোন ওয়ালেট থেকে তুলবেন</div>
          <WalletPicker items={WALLETS} defaultIndex={selectedWallet} />

          <InputField label="উত্তোলনের পরিমাণ" placeholder="৬,০০০" />
          <QuickAmounts amounts={QUICK_AMOUNTS} />
          <div className="mt-2 text-xs text-slate-600">বিকাশে এখন আছে ২৮,৪০০ টাকা। ব্যালেন্সের বেশি তোলা যাবে না</div>
        </Card>

        <Card className="mt-4">
          <InputField label="তারিখ ও সময়" placeholder="আজ, ১৮ অক্টোবর ২০২৬, ১০:০০ AM" />
          <InputField label="নোট (ঐচ্ছিক)" placeholder="যেমন: দোকানের খরচের জন্য" />
        </Card>

        <Card className="mt-4">
          <div className="flex justify-between py-[10px]">
            <span className="text-slate-600">উত্তোলনের পরিমাণ</span>
            <b className="text-slate-700">৬,০০০ টাকা</b>
          </div>
          <div className="flex justify-between border-t border-[#e8efea] py-[10px]">
            <span className="text-slate-600">উত্তোলনের পর বিকাশ ব্যালেন্স</span>
            <b className="text-red-700">২২,৪০০ টাকা</b>
          </div>
        </Card>

        <div className="mt-4">
          <button
            type="button"
            className="w-full rounded-xl bg-emerald-700 px-4 py-3 text-center text-white font-semibold transition-colors hover:bg-emerald-600">
            টাকা তুলুন
          </button>
        </div>
      </div>
    </>
  );
}
