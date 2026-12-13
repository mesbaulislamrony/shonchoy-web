'use client';

import { Header } from '@/components/ui/Header';
import { ROUTES } from '@/lib/routes';
import * as React from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { InputField } from '@/components/ui/InputField';
import { CategoryPicker } from '@/components/ui/CategoryPicker';
import { QuickAmounts } from '@/components/ui/QuickAmounts';


const CATEGORIES = [
  { letter: 'খ', name: 'খাবার', bg: '#e3f4e9', color: '#0b8a45' },
  { letter: 'ব', name: 'বিল ও রিচার্জ', bg: '#fdeedd', color: '#c25f00' },
  { letter: 'য', name: 'যাতায়াত', bg: '#e2effa', color: '#1a6fb5' },
  { letter: 'ক', name: 'কেনাকাটা', bg: '#efe6f8', color: '#7a4bb0' },
  { letter: 'স', name: 'স্বাস্থ্য', bg: '#fde8e6', color: '#b3261e' },
  { letter: 'শ', name: 'শিক্ষা', bg: '#def3f3', color: '#0a6e6e' },
  { letter: 'ব', name: 'বিনোদন', bg: '#f9e6f0', color: '#a8447a' },
  { letter: 'অ', name: 'অন্যান্য', bg: '#edf1ee', color: '#44574b' },
];

const DATE_TABS = ['আজ', 'গতকাল', 'তারিখ বাছুন'];

export function AddExpenseContent() {
  const [selectedCategory, setSelectedCategory] = React.useState(0);
  const [selectedDate, setSelectedDate] = React.useState(0);
  const [selectedQuick, setSelectedQuick] = React.useState(3);
  const [amount, setAmount] = React.useState('');

  return (
    <>
      <Header title="খরচ যোগ করুন" subtitle="কত টাকা, কোন বিষয়ে খরচ করলেন লিখে রাখুন" backHref={ROUTES.expense} />
      <div className="-mt-12 mx-5">
        <Card>
          <InputField label="খরচের পরিমাণ" placeholder="৫০০" value={amount} onChange={(e) => setAmount(e.target.value)} />
          <QuickAmounts selected={selectedQuick} onSelect={(i,a) => { setSelectedQuick(i); setAmount(a); }} />
          <InputField className="mt-4" label="ফি (ঐচ্ছিক)" placeholder="০ টাকা" />
          <div className="mt-2 text-xs text-slate-600">ফি থাকলে খরচের হিসাবে যোগ হবে</div>
        </Card>
        <Card className="mt-4">
          <div className="mb-2 text-sm text-slate-600">কোন বিষয়ে খরচ</div>
          <CategoryPicker categories={CATEGORIES} selected={selectedCategory} onSelect={setSelectedCategory} />
        </Card>

        <Card className="mt-4">
          <InputField label="তারিখ" placeholder="আজ" />
          <InputField className="mt-4" label="নোট (ঐচ্ছিক)" placeholder="যেমন: দুপুরের খাবার" />
          <div className="mt-4 rounded-xl bg-emerald-100 px-4 py-3 text-sm font-semibold text-emerald-700">
            এই খরচের পর মাসের বাজেট বাকি থাকবে ৫,৯৬০ টাকা
          </div>
        </Card>
        <Button type="submit">খরচ সংরক্ষণ করুন</Button>
      </div>
    </>
  );
}
