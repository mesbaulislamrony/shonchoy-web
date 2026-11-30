'use client';

import * as React from 'react';
import { BackLink } from '@/components/ui/BackLink';
import { ROUTES } from '@/lib/routes';
import { Calendar } from 'lucide-react';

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
      <header className="rounded-b-xl px-5 pt-6 pb-[70px] text-white">
        <div className="flex items-center gap-3">
          <BackLink href={ROUTES.home} />
          <span className="flex-1 text-lg font-bold">টাকা তুলুন</span>
        </div>
        <div className="mt-[14px] text-sm opacity-95">ওয়ালেট থেকে টাকা উত্তোলন করুন</div>
      </header>

      <div className="mx-4 -mt-10 rounded-xl bg-white p-4 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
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
      </div>

      <div className="mx-4 mt-4 rounded-xl bg-white p-4 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="mb-2 text-sm text-slate-600">তারিখ ও সময়</div>
        <div className="flex min-h-[48px] items-center justify-between rounded-xl border border-[#d5e0d9] px-[14px] text-sm text-slate-700">
          <span>আজ, ১৮ অক্টোবর ২০২৬, ১০:০০ AM</span>
          <Calendar />
        </div>
        <div className="mb-2 mt-[14px] text-sm text-slate-600">নোট (ঐচ্ছিক)</div>
        <div className="flex min-h-[48px] items-center rounded-xl border border-[#d5e0d9] px-[14px] text-sm text-slate-600">
          যেমন: দোকানের খরচের জন্য
        </div>
      </div>

      <div className="mx-4 mt-4 rounded-xl bg-white px-4 py-1.5 text-sm shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="flex justify-between py-[10px]">
          <span className="text-slate-600">উত্তোলনের পরিমাণ</span>
          <b className="text-slate-700">৬,০০০ টাকা</b>
        </div>
        <div className="flex justify-between border-t border-[#e8efea] py-[10px]">
          <span className="text-slate-600">উত্তোলনের পর বিকাশ ব্যালেন্স</span>
          <b className="text-red-700">২২,৪০০ টাকা</b>
        </div>
      </div>

      <div className="px-4 pb-5 pt-3">
        <button
          type="button"
          className="flex min-h-[54px] w-full items-center justify-center rounded-xl border-0 text-lg font-semibold text-white">
          টাকা তুলুন
        </button>
      </div>
    </>
  );
}
