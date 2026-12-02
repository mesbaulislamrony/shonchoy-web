'use client';

import * as React from 'react';
import { Calendar } from 'lucide-react';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';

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
          <div className="flex gap-3">
            {WALLETS.map((w, i) => (
              <button
                key={w.name}
                type="button"
                onClick={() => setSelectedWallet(i)}
                className="flex min-h-[60px] flex-1 flex-col items-center justify-center gap-3 rounded-xl text-sm font-semibold text-slate-700"
                style={{
                  border: i === selectedWallet ? '2px solid #0b8a45' : '1px solid #d5e0d9',
                  background: i === selectedWallet ? '#eef8f1' : '#fff',
                }}>
                {w.name}
                <br />
                <span className="text-xs font-normal text-slate-600">{w.balance}</span>
              </button>
            ))}
          </div>

          <div className="mb-2 mt-[14px] text-sm text-slate-600">জমার পরিমাণ</div>
          <div className="rounded-xl border-2 border-[#0b8a45] px-[14px] py-[10px] text-lg font-bold">
            ৬,০০০ <span className="text-lg font-medium">টাকা</span>
          </div>

          <div className="mt-[10px] flex gap-3 text-xs">
            {QUICK_AMOUNTS.map((a) => (
              <span key={a} className="rounded-xl bg-slate-100 px-[10px] py-[6px] font-normal text-slate-700">
                {a}
              </span>
            ))}
          </div>
        </Card>
        <Card className="mt-4">
          <div className="mb-2 text-sm text-slate-600">আয়ের বিষয়</div>
          <div className="mt-2 flex flex-wrap gap-3">
            {CATEGORIES.map((c, i) => (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedCategory(i)}
                className="inline-flex min-h-[40px] items-center rounded-xl px-[14px] text-sm"
                style={{
                  background: i === selectedCategory ? '#eef8f1' : '#fff',
                  color: i === selectedCategory ? '#0a6e38' : '#44574b',
                  border: i === selectedCategory ? '1px solid #0b8a45' : '1px solid #d5e0d9',
                  fontWeight: i === selectedCategory ? 600 : 400,
                }}>
                {c}
              </button>
            ))}
          </div>

          <div className="mb-2 mt-[14px] text-sm text-slate-600">তারিখ ও সময়</div>
          <div className="flex min-h-[48px] items-center justify-between rounded-xl border border-[#d5e0d9] px-[14px] text-sm text-slate-700">
            <span>আজ, ১৮ অক্টোবর ২০২৬, ১০:০০ AM</span>
            <Calendar />
          </div>

          <div className="mb-2 mt-[14px] text-sm text-slate-600">নোট (ঐচ্ছিক)</div>
          <div className="flex min-h-[48px] items-center rounded-xl border border-[#d5e0d9] px-[14px] text-sm text-slate-600">
            যেমন: অক্টোবর মাসের বেতন
          </div>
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
