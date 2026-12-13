'use client';

import * as React from 'react';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { InputField } from '@/components/ui/InputField';
import { CategoryPicker } from '@/components/ui/CategoryPicker';
import { QuickAmounts, QUICK_AMOUNTS } from '@/components/ui/QuickAmounts';
import { WalletPicker, WALLETS } from '@/components/ui/WalletPicker';

const CATEGORIES = ['বেতন', 'ব্যবসা', 'উপহার', 'অন্যান্য'];


export function DepositContent() {
  const [selectedWallet, setSelectedWallet] = React.useState(0);
  const [selectedCategory, setSelectedCategory] = React.useState(0);
  const [amount, setAmount] = React.useState('');
  const [selectedQuick, setSelectedQuick] = React.useState<number | undefined>(undefined);

  return (
    <>
      <Header title="টাকা জমা দিন" subtitle="ওয়ালেটে টাকা যোগ করুন" backHref="/home" />
      <div className="-mt-12 mx-5">
        <Card>
          <div className="mb-2 text-sm text-slate-600">কোন ওয়ালেটে জমা হবে</div>
          <WalletPicker items={WALLETS} defaultIndex={selectedWallet} />
          <InputField
            className="mt-4"
            label="জমার পরিমাণ"
            placeholder="৬,০০০"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <QuickAmounts
            selected={selectedQuick}
            onSelect={(i, a) => { setSelectedQuick(i); setAmount(a); }} />
        </Card>
        <Card className="mt-4">
          <div className="mb-2 text-sm text-slate-600">আয়ের বিষয়</div>
          <CategoryPicker categories={CATEGORIES} selected={selectedCategory} onSelect={setSelectedCategory} />
          <InputField className="mt-4" label="তারিখ ও সময়" placeholder="আজ, ১৮ অক্টোবর ২০২৬, ১০:০০ AM" />
          <InputField className="mt-4" label="নোট (ঐচ্ছিক)" placeholder="যেমন: অক্টোবর মাসের বেতন" />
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

        <Button type="submit">টাকা জমা দিন</Button>
      </div>
    </>
  );
}
