'use client';

import * as React from 'react';
import { BackLink } from '@/components/ui/BackLink';
import { ROUTES } from '@/lib/routes';
import { ArrowDownUp, Calendar } from 'lucide-react';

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
      <header className="rounded-b-xl px-5 pt-6 pb-[70px] text-white">
        <div className="flex items-center gap-3">
          <BackLink href={ROUTES.home} />
          <span className="flex-1 text-lg font-bold">ওয়ালেট ট্রান্সফার</span>
        </div>
        <div className="mt-[14px] text-sm opacity-95">
          এক ওয়ালেট থেকে অন্য ওয়ালেটে টাকা সরান, মোট ব্যালেন্স একই থাকবে
        </div>
      </header>

      <div className="mx-4 -mt-[52px]">
        <div className="rounded-xl bg-white p-[14px_16px] shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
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

        <div className="rounded-xl bg-white p-[14px_16px] shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
          <div className="mb-2 text-xs text-slate-600">কোন ওয়ালেটে পাবে</div>
          <div className="flex gap-3">
            {TO_WALLETS.map((w, i) => (
              <button
                key={w.name}
                type="button"
                onClick={() => setSelectedTo(i)}
                className="flex min-h-[60px] flex-1 flex-col items-center justify-center rounded-xl text-sm font-semibold"
                style={{
                  border: i === selectedTo ? '2px solid #0b8a45' : '1px solid #d5e0d9',
                  background: i === selectedTo ? '#eef8f1' : '#fff',
                }}>
                {w.name}
                <br />
                <span className="text-xs font-normal text-slate-600">{w.balance}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-4 mt-4 rounded-xl bg-white p-4 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="mb-2 text-sm text-slate-600">ট্রান্সফারের পরিমাণ</div>
        <div className="rounded-xl border-2 border-[#0b8a45] px-[14px] py-[10px] text-lg font-bold">
          ৫,০০০ <span className="text-lg font-medium">টাকা</span>
        </div>
        <div className="mt-[10px] flex gap-3 text-xs">
          {QUICK_AMOUNTS.map((a, i) => (
            <span
              key={a}
              onClick={() => setSelectedQuick(i)}
              className="cursor-pointer rounded-xl px-[10px] py-[6px]"
              style={{
                background: i === selectedQuick ? '#eef8f1' : '#f1f4f2',
                color: i === selectedQuick ? '#0a6e38' : '#14291c',
                fontWeight: i === selectedQuick ? 600 : 400,
              }}>
              {a}
            </span>
          ))}
        </div>
        <div className="mb-2 mt-[14px] text-sm text-slate-600">তারিখ ও সময়</div>
        <div className="flex min-h-[48px] items-center justify-between rounded-xl border border-[#d5e0d9] px-[14px] text-sm text-slate-700">
          <span>আজ, ১৮ অক্টোবর ২০২৬, ১০:০০ AM</span>
          <Calendar />
        </div>
        <div className="mb-2 mt-[14px] text-sm text-slate-600">নোট (ঐচ্ছিক)</div>
        <div className="min-h-[48px] rounded-xl border border-[#d5e0d9] px-[14px] py-3 text-sm text-slate-600">
          যেমন: খরচের জন্য
        </div>
      </div>

      <div className="mx-4 mt-4 rounded-xl bg-white px-4 py-[6px] text-sm shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="flex justify-between py-[10px]">
          <span className="text-slate-600">বিকাশ-এ বাকি থাকবে</span>
          <b className="text-red-700">২৩,৪০০ টাকা</b>
        </div>
        <div className="flex justify-between border-t border-[#e8efea] py-[10px]">
          <span className="text-slate-600">নগদ-এ হবে</span>
          <b className="text-emerald-700">২৪,২৫০ টাকা</b>
        </div>
      </div>

      <div className="px-4 pb-5 pt-3">
        <button
          type="button"
          className="flex min-h-[54px] w-full items-center justify-center rounded-xl border-0 text-lg font-semibold text-white">
          ট্রান্সফার করুন
        </button>
      </div>
    </>
  );
}
