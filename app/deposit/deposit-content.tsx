'use client';

import * as React from 'react';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { InputField } from '@/components/ui/InputField';
import { CategoryPicker } from '@/components/ui/CategoryPicker';
import { QuickAmounts } from '@/components/ui/QuickAmounts';
import { WalletPicker } from '@/components/ui/WalletPicker';

const WALLETS = [
  { name: 'বিকাশ', balance: '২৮,৪০০' },
  { name: 'নগদ', balance: '১৯,২৫০' },
  { name: 'রকেট', balance: '৯,৩০০' },
  { name: 'ব্যাংক', balance: '৬,৫০০' },
];

const CATEGORIES = ['বেতন', 'ব্যবসা', 'উপহার', 'অন্যান্য'];

const QUICK_AMOUNTS = ['২০০', '১,০০০', '২,৫০০', '৫,০০০', '১০,০০০'];

export function DepositContent() {
  const [selectedWallet, setSelectedWallet] = React.useState(0);
  const [selectedCategory, setSelectedCategory] = React.useState(0);

  return (
    <>
      <Header title="টাকা জমা দিন" subtitle="ওয়ালেটে টাকা যোগ করুন" backHref="/home" />
      <div className="-mt-12 mx-5">
        <Card>
          <div className="mb-2 text-sm text-slate-600">কোন ওয়ালেটে জমা হবে</div>
          <WalletPicker items={WALLETS} defaultIndex={selectedWallet} />

          <InputField label="জমার পরিমাণ" placeholder="৬,০০০" />

          <QuickAmounts amounts={QUICK_AMOUNTS} />
        </Card>
        <Card className="mt-4">
          <div className="mb-2 text-sm text-slate-600">আয়ের বিষয়</div>
          <CategoryPicker categories={CATEGORIES} selected={selectedCategory} onSelect={setSelectedCategory} />

          <InputField label="তারিখ ও সময়" placeholder="আজ, ১৮ অক্টোবর ২০২৬, ১০:০০ AM" />

          <InputField label="নোট (ঐচ্ছিক)" placeholder="যেমন: অক্টোবর মাসের বেতন" />
        </Card>
        <Card className="mt-4">
          <div className="flex justify-between py-[10px]">
            <span className="text-slate-600">জমার পরিমাণ</span>
            <b className="text-slate-700">৬,০০০ টাকা</b>
          </div>
          <div className="flex justify-between border-t border-[#e8efea] py-[10px]">
            <span className="text-slate-600">জমার পর বিকাশ ব্যালেন্স</span>
            <b className="text-emerald-700">৩৪,৪০০ টাকা</b>
          </div>
        </Card>

        <div className="mt-4">
          <button
            type="button"
            className="w-full rounded-xl bg-emerald-700 px-4 py-3 text-center text-white font-semibold transition-colors hover:bg-emerald-600">
            টাকা জমা দিন
          </button>
        </div>
      </div>
    </>
  );
}
