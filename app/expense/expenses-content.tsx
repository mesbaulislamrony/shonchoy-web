'use client';

import * as React from 'react';
import { LinkButton } from '@/components/ui/LinkButton';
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
    tone: 'bg-emerald-100 text-emerald-700',
    barColor: 'bg-emerald-700',
  },
  {
    letter: 'ব',
    name: 'বিল ও রিচার্জ',
    count: '৭টি খরচ',
    totalPct: '২৮%',
    budgetPct: '২১%',
    amount: '৫,২০০',
    barWidth: '63%',
    tone: 'bg-orange-100 text-orange-700',
    barColor: 'bg-orange-700',
  },
  {
    letter: 'য',
    name: 'যাতায়াত',
    count: '১২টি খরচ',
    totalPct: '১৯%',
    budgetPct: '১৪%',
    amount: '৩,৫৪০',
    barWidth: '42%',
    tone: 'bg-sky-100 text-sky-700',
    barColor: 'bg-sky-700',
  },
  {
    letter: 'ক',
    name: 'কেনাকাটা',
    count: '৪টি খরচ',
    totalPct: '১৬%',
    budgetPct: '১২%',
    amount: '৩,০০০',
    barWidth: '36%',
    tone: 'bg-violet-100 text-violet-700',
    barColor: 'bg-violet-700',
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
          <div className="my-4 h-2 overflow-hidden rounded-xl bg-emerald-400">
            <div className="h-full rounded-xl bg-emerald-700" style={{ width: '74%' }} />
          </div>
          <div className="flex justify-between">
            <div>
              <div className="">খরচ হয়েছে</div>
              <b>১৮,৫৪০ টাকা</b> <span className="font-semibold">(৭৪%)</span>
            </div>
            <div className="text-right">
              <div className="">বাকি আছে</div>
              <b>৬,৪৬০ টাকা</b> <span className="font-semibold">(২৬%)</span>
            </div>
          </div>
        </Card>

        <Card className="mt-4">
          <div className="flex gap-3 font-semibold">
            {TABS.map((t, i) => (
              <span key={t} onClick={() => setSelectedTab(i)} className={`cursor-pointer rounded-xl px-2 py-1 ${i === selectedTab ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600'}`}>
                {t}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between py-3">
            <span className="">বিষয় অনুযায়ী খরচ</span>
            <span className="font-semibold">সব দেখুন</span>
          </div>
          {CATEGORIES.map((c) => (
            <div key={c.name} className="flex items-center gap-3 border-t border-slate-100 py-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${c.tone}`}>{c.letter}</div>
              <div className="flex-1">
                <div className="font-semibold">
                  {c.name}
                  <span className="ml-2 rounded-xl bg-slate-100 px-2">{c.count}</span>
                </div>
                <div className="flex gap-3 text-xs font-semibold">
                  <span className={`rounded-xl px-2 ${c.tone}`}>খরচের {c.totalPct}</span>
                  <span className="rounded-xl bg-slate-100 px-2">বাজেটের {c.budgetPct}</span>
                </div>
                <div className="mt-2 h-1 overflow-hidden rounded-xl bg-slate-100">
                  <div className={`h-full rounded-xl ${c.barColor}`} style={{ width: c.barWidth }} />
                </div>
              </div>
              <b className="">{c.amount}</b>
            </div>
          ))}
        </Card>

        <Card className="mt-4">
          <div className="flex items-center justify-between py-3">
            <span className="">সাম্প্রতিক খরচ</span>
            <span className="font-semibold">সব দেখুন</span>
          </div>
          <div className="flex items-center gap-3 border-t border-slate-100 py-3">
            <div className="flex-1">
              <div className="font-semibold">
                দুপুরের খাবার<span className="ml-2 rounded-xl bg-slate-100 px-2">খাবার</span>
              </div>
              <div className="">আজ, ১৩:১০</div>
            </div>
            <b className="">১৮০</b>
          </div>
          <div className="flex items-center gap-3 border-t border-slate-100 py-3">
            <div className="flex-1">
              <div className="font-semibold">
                বাস ভাড়া<span className="ml-2 rounded-xl bg-slate-100 px-2">যাতায়াত</span>
              </div>
              <div className="">আজ, ০৯:২০</div>
            </div>
            <b className="">১৮০</b>
          </div>
          <div className="flex items-center gap-3 border-t border-slate-100 py-3">
            <div className="flex-1">
              <div className="font-semibold">
                মোবাইল রিচার্জ<span className="ml-2 rounded-xl bg-slate-100 px-2">বিল ও রিচার্জ</span>
              </div>
              <div className="">গতকাল, ২০:৪৫</div>
            </div>
            <b className="">৩৫০</b>
          </div>
        </Card>

        <LinkButton href={ROUTES.expenseCreate}>খরচ যোগ করুন</LinkButton>
      </div>
    </>
  );
}
