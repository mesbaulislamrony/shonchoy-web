'use client';

import * as React from 'react';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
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
        </Card>

        <Card className="mt-4">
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
