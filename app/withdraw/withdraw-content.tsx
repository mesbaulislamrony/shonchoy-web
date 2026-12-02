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

const QUICK_AMOUNTS = ['৫০০', '১,০০০', '২,৫০০', '৫,০০০', 'সব টাকা'];

export function WithdrawContent() {
  const [selectedWallet, setSelectedWallet] = React.useState(0);

  return (
    <>
      <Header title="টাকা তুলুন" subtitle="ওয়ালেট থেকে টাকা উত্তোলন করুন" backHref="/home" />
      <div className="-mt-12 mx-5">
        <Card>
          <div className="mb-2 text-sm text-slate-600">কোন ওয়ালেট থেকে তুলবেন</div>
          <div className="flex gap-3">
            {WALLETS.map((w, i) => (
              <button
                key={w.name}
                type="button"
                onClick={() => setSelectedWallet(i)}
                className="flex-1 rounded-xl text-sm font-semibold text-slate-700"
                style={{
                  minHeight: 60,
                  border: i === selectedWallet ? '2px solid #0b8a45' : '1px solid #d5e0d9',
                  background: i === selectedWallet ? '#eef8f1' : '#fff',
                }}>
                {w.name}
                <br />
                <span className="text-xs font-normal text-slate-600">{w.balance}</span>
              </button>
            ))}
          </div>

          <div className="mb-2 mt-[14px] text-sm text-slate-600">উত্তোলনের পরিমাণ</div>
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
          <div className="mt-2 text-xs text-slate-600">বিকাশে এখন আছে ২৮,৪০০ টাকা। ব্যালেন্সের বেশি তোলা যাবে না</div>
        </Card>

        <Card className="mt-4">
          <div className="mb-2 text-sm text-slate-600">তারিখ ও সময়</div>
          <div className="flex min-h-[48px] items-center justify-between rounded-xl border border-[#d5e0d9] px-[14px] text-sm text-slate-700">
            <span>আজ, ১৮ অক্টোবর ২০২৬, ১০:০০ AM</span>
            <Calendar />
          </div>
          <div className="mb-2 mt-[14px] text-sm text-slate-600">নোট (ঐচ্ছিক)</div>
          <div className="flex min-h-[48px] items-center rounded-xl border border-[#d5e0d9] px-[14px] text-sm text-slate-600">
            যেমন: দোকানের খরচের জন্য
          </div>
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
