'use client';

import * as React from 'react';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import { Card } from '@/components/ui/Card';
import { Header } from '@/components/ui/Header';

const TABS = ['এই সপ্তাহ', 'গত ৭ দিন', 'এই মাস'];

const CATEGORIES = [
  {
    letter: 'খ',
    name: 'খাবার',
    count: '১৮টি খরচ',
    totalPct: '৩৭%',
    budgetPct: '২৭%',
    amount: '৬,৮০০',
    barWidth: '81%',
    bg: '#e3f4e9',
    color: '#0b8a45',
    barColor: '#0b8a45',
  },
  {
    letter: 'ব',
    name: 'বিল ও রিচার্জ',
    count: '৭টি খরচ',
    totalPct: '২৮%',
    budgetPct: '২১%',
    amount: '৫,২০০',
    barWidth: '63%',
    bg: '#fdeedd',
    color: '#c25f00',
    barColor: '#c25f00',
  },
  {
    letter: 'য',
    name: 'যাতায়াত',
    count: '১২টি খরচ',
    totalPct: '১৯%',
    budgetPct: '১৪%',
    amount: '৩,৫৪০',
    barWidth: '42%',
    bg: '#e2effa',
    color: '#1a6fb5',
    barColor: '#1a6fb5',
  },
  {
    letter: 'ক',
    name: 'কেনাকাটা',
    count: '৪টি খরচ',
    totalPct: '১৬%',
    budgetPct: '১২%',
    amount: '৩,০০০',
    barWidth: '36%',
    bg: '#efe6f8',
    color: '#7a4bb0',
    barColor: '#7a4bb0',
  },
];

export function ExpensesContent() {
  const [selectedTab, setSelectedTab] = React.useState(2);

  return (
    <>
      <Header title="মোট খরচ" subtitle="১৮,৫৪০ টাকা" />
      <div className="-mt-12 mx-5">
        <Card className="">
          <div className="flex items-baseline justify-between">
            <span className="font-semibold">মাসিক বাজেট</span>
            <span className="font-semibold">২৫,০০০ টাকা</span>
          </div>
          <div className="my-4 h-3 overflow-hidden rounded-xl bg-emerald-400">
            <div className="h-full rounded-xl bg-emerald-700" style={{ width: '74%' }} />
          </div>
          <div className="flex justify-between">
            <div>
              <div className="text-sm">খরচ হয়েছে</div>
              <b>১৮,৫৪০ টাকা</b> <span className="font-semibold">(৭৪%)</span>
            </div>
            <div className="text-right">
              <div className="text-sm">বাকি আছে</div>
              <b>৬,৪৬০ টাকা</b> <span className="font-semibold">(২৬%)</span>
            </div>
          </div>
        </Card>

        <Card className="mt-4">
          <div className="mt-[14px] flex gap-[6px] font-semibold">
            {TABS.map((t, i) => (
              <span
                key={t}
                onClick={() => setSelectedTab(i)}
                className="cursor-pointer rounded-[10px] px-[14px] py-[6px]"
                style={{
                  background: i === selectedTab ? '#fff' : 'rgba(255,255,255,.18)',
                  color: i === selectedTab ? '#0a6e38' : '#887e7e',
                }}>
                {t}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between py-3">
            <span className="text-[18px] font-bold">বিষয় অনুযায়ী খরচ</span>
            <span className="text-[14px] font-semibold text-[#0b8a45]">সব দেখুন</span>
          </div>
          {CATEGORIES.map((c) => (
            <div key={c.name} className="flex items-center gap-3 border-t border-[#e8efea] py-[11px]">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-[12px] text-[16px] font-bold"
                style={{ background: c.bg, color: c.color }}>
                {c.letter}
              </div>
              <div className="flex-1">
                <div className="text-[15px] font-semibold">{c.name}</div>
                <div className="text-sm">{c.count}</div>
                <div className="mt-[5px] flex gap-[6px] text-sm font-semibold">
                  <span className="rounded-[8px] px-2 py-[1px]" style={{ background: c.bg, color: c.color }}>
                    মোট খরচের {c.totalPct}
                  </span>
                  <span className="rounded-[8px] bg-[#f1f4f2] px-2 py-[1px] text-[#14291c]">বাজেটের {c.budgetPct}</span>
                </div>
                <div className="mt-[7px] h-[5px] overflow-hidden rounded-[3px] bg-[#e3ece6]">
                  <div className="h-full rounded-[3px]" style={{ width: c.barWidth, background: c.barColor }} />
                </div>
              </div>
              <b className="text-[16px]">{c.amount}</b>
            </div>
          ))}
        </Card>

        <Card className="mt-4">
          <div className="py-3">
            <span className="text-[18px] font-bold">সাম্প্রতিক খরচ</span>
          </div>
          <div className="flex items-center gap-3 border-t border-[#e8efea] py-[11px]">
            <div className="flex-1">
              <div className="text-[15px] font-medium">দুপুরের খাবার</div>
              <div className="text-sm">
                <span className="rounded-[8px] bg-[#e3f4e9] px-2 py-[1px] font-semibold text-[#0b8a45]">খাবার</span> আজ,
                ১৩:১০
              </div>
            </div>
            <b className="text-[#b3261e]">−১৮০</b>
          </div>
          <div className="flex items-center gap-3 border-t border-[#e8efea] py-[11px]">
            <div className="flex-1">
              <div className="text-[15px] font-medium">বাস ভাড়া</div>
              <div className="text-sm">
                <span className="rounded-[8px] bg-[#e2effa] px-2 py-[1px] font-semibold text-[#1a6fb5]">যাতায়াত</span>{' '}
                আজ, ০৯:২০
              </div>
            </div>
            <b className="text-[#b3261e]">−৬০</b>
          </div>
          <div className="flex items-center gap-3 border-t border-[#e8efea] py-[11px]">
            <div className="flex-1">
              <div className="text-[15px] font-medium">মোবাইল রিচার্জ</div>
              <div className="text-sm">
                <span className="rounded-[8px] bg-[#fdeedd] px-2 py-[1px] font-semibold text-[#c25f00]">
                  বিল ও রিচার্জ
                </span>{' '}
                গতকাল, ২০:৪৫
              </div>
            </div>
            <b className="text-[#b3261e]">−৩৫০</b>
          </div>
        </Card>

        <div className="mt-4">
          <button
            type="button"
            className="w-full rounded-xl bg-emerald-700 px-4 py-3 text-center text-white font-semibold transition-colors hover:bg-emerald-600">
            খরচ যোগ করুন
          </button>
        </div>
      </div>
    </>
  );
}
