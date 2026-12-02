'use client';

import { ROUTES } from '@/lib/routes';
import { Avatar } from '@/components/ui/Avatar';
import { Card } from '@/components/ui/Card';
import { Header } from '@/components/ui/Header';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Segmented } from '@/components/ui/Segmented';
import { Tag } from '@/components/ui/Tag';
import Link from 'next/link';
import * as React from 'react';
import { BellRing } from 'lucide-react';

type DebtItem = {
  initial: string;
  avatarTone: 'sky' | 'orange' | 'teal' | 'violet';
  name: string;
  sub: string;
  subLate?: boolean;
  amountLabel: string;
  amount: string;
  amountTone: 'emerald' | 'rose' | 'slate';
  paid: string;
  badge: string;
  badgeTone: 'active' | 'partial' | 'paid';
  progress: number;
  buttons: boolean;
  buttonLabel?: string;
};

const RECEIVABLE: DebtItem[] = [
  {
    initial: 'র',
    avatarTone: 'sky',
    name: 'রনি দাস',
    sub: 'মেয়াদ শেষ: ১২ অক্টোবর (৫ দিন আগে)',
    subLate: true,
    amountLabel: 'বাকি',
    amount: '২২,০০০ টাকা',
    amountTone: 'emerald',
    paid: '৮,০০০ টাকা পরিশোধিত / ৩০,০০০',
    badge: 'আংশিক',
    badgeTone: 'partial',
    progress: 26,
    buttons: true,
    buttonLabel: 'টাকা আদায়',
  },
  {
    initial: 'স',
    avatarTone: 'orange',
    name: 'সুমি আক্তার',
    sub: 'মেয়াদ: ৫ নভেম্বর (২০ দিন বাকি)',
    amountLabel: 'বাকি',
    amount: '১২,০০০ টাকা',
    amountTone: 'emerald',
    paid: '০ টাকা পরিশোধিত / ১২,০০০',
    badge: 'চালু',
    badgeTone: 'active',
    progress: 0,
    buttons: true,
    buttonLabel: 'টাকা আদায়',
  },
  {
    initial: 'ফ',
    avatarTone: 'teal',
    name: 'ফারুক আলম',
    sub: 'পরিশোধ হয়েছে ৮ অক্টোবর',
    amountLabel: 'মোট',
    amount: '৫,০০০ টাকা',
    amountTone: 'slate',
    paid: '৫,০০০ টাকা পরিশোধিত / ৫,০০০',
    badge: 'পরিশোধিত',
    badgeTone: 'paid',
    progress: 100,
    buttons: false,
  },
];
const PAYABLE: DebtItem[] = [
  {
    initial: 'ন',
    avatarTone: 'sky',
    name: 'নুসরাত জাহান',
    sub: 'মেয়াদ শেষ: ১৪ অক্টোবর (৩ দিন আগে)',
    subLate: true,
    amountLabel: 'বাকি',
    amount: '৩,০০০ টাকা',
    amountTone: 'rose',
    paid: '১,০০০ টাকা পরিশোধিত / ৪,০০০',
    badge: 'আংশিক',
    badgeTone: 'partial',
    progress: 25,
    buttons: true,
    buttonLabel: 'টাকা পরিশোধ',
  },
  {
    initial: 'ম',
    avatarTone: 'violet',
    name: 'মিতা রহমান',
    sub: 'মেয়াদ: ২৫ অক্টোবর (৮ দিন বাকি)',
    amountLabel: 'বাকি',
    amount: '৬,২০০ টাকা',
    amountTone: 'rose',
    paid: '৩,৮০০ টাকা পরিশোধিত / ১০,০০০',
    badge: 'আংশিক',
    badgeTone: 'partial',
    progress: 38,
    buttons: true,
    buttonLabel: 'টাকা পরিশোধ',
  },
  {
    initial: 'ত',
    avatarTone: 'orange',
    name: 'তানভীর আহমেদ',
    sub: 'মেয়াদ: ১০ নভেম্বর (২৫ দিন বাকি)',
    amountLabel: 'বাকি',
    amount: '৯,০০০ টাকা',
    amountTone: 'rose',
    paid: '০ টাকা পরিশোধিত / ৯,০০০',
    badge: 'চালু',
    badgeTone: 'active',
    progress: 0,
    buttons: true,
    buttonLabel: 'টাকা পরিশোধ',
  },
  {
    initial: 'জ',
    avatarTone: 'teal',
    name: 'জাহিদ হাসান',
    sub: 'পরিশোধ হয়েছে ২ অক্টোবর',
    amountLabel: 'মোট',
    amount: '৩,৫০০ টাকা',
    amountTone: 'slate',
    paid: '৩,৫০০ টাকা পরিশোধিত / ৩,৫০০',
    badge: 'পরিশোধিত',
    badgeTone: 'paid',
    progress: 100,
    buttons: false,
  },
];
export function BokeyaContent() {
  const [tab, setTab] = React.useState(0);
  const isPayable = tab === 1;
  const items = isPayable ? PAYABLE : RECEIVABLE;

  return (
    <>
      <Header title="বকেয়া হিসাব" subtitle="কার কাছে কত পাবেন, কাকে কত দেবেন" backHref="/profile" />

      <div className="-mt-12 mx-5">
        <Card className="">
          <div className="flex">
            <div className="flex-1">
              <div className="text-sm font-normal text-slate-600">মোট পাওনা</div>
              <div className="text-lg font-bold text-emerald-700">৪২,৫০০ টাকা</div>
            </div>
            <div className="flex-1 border-l border-slate-300 pl-4">
              <div className="text-sm font-normal text-slate-600">মোট দেনা</div>
              <div className="text-lg font-bold text-red-600">১৮,২০০ টাকা</div>
            </div>
          </div>
          <div className="mt-4 flex h-2 overflow-hidden rounded-full bg-slate-200">
            <div className="h-2 w-full rounded-full bg-emerald-700" style={{ width: '70%' }} />
            <div className="h-2 w-full rounded-full bg-red-600" style={{ width: '30%' }} />
          </div>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-sm font-normal text-slate-600">নিট ব্যালেন্স</span>
            <span>
              <b className="text-sm font-bold text-emerald-700">+২৪,৩০০ টাকা</b>{' '}
              <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700">
                আপনি পাবেন
              </span>
            </span>
          </div>
        </Card>

        <div className="mt-4">
          <Segmented
            options={[
              {
                value: 'receivable',
                label: (
                  <>
                    পাবো <span className="font-normal">(৪)</span>
                  </>
                ),
              },
              {
                value: 'payable',
                label: (
                  <>
                    দেবো <span className="font-normal">(৪)</span>
                  </>
                ),
              },
            ]}
            activeIndex={tab}
            onChange={setTab}
            tone={isPayable ? 'rose' : 'emerald'}
          />
        </div>
        <div className="mt-4">
          {items.map((it, idx) => (
            <Card key={idx} className="mt-4">
              <div className="flex items-center gap-3">
                <Avatar letter={it.initial} tone={it.avatarTone} />
                <div className="flex-1">
                  <div className="text-sm font-semibold text-slate-700">{it.name}</div>
                  <div
                    className={
                      it.subLate ? 'text-xs font-semibold text-red-600' : 'text-xs font-normal text-slate-600'
                    }>
                    {it.sub}
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <div className="text-xs font-normal text-slate-600">{it.amountLabel}</div>
                  <div
                    className={
                      it.amountTone === 'emerald'
                        ? 'text-sm font-bold text-emerald-700'
                        : it.amountTone === 'rose'
                          ? 'text-sm font-bold text-red-600'
                          : 'text-sm font-bold text-slate-600'
                    }>
                    {it.amount}
                  </div>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs font-normal text-slate-600">{it.paid}</span>
                <Tag tone={it.badgeTone}>{it.badge}</Tag>
              </div>
              <div className="mt-2">
                <ProgressBar percent={it.progress} tone={isPayable ? 'rose' : 'emerald'} />
              </div>
              {it.buttons && (
                <div className="mt-3 flex gap-3">
                  <Link
                    href={ROUTES.bokeyaPayment}
                    type="button"
                    className={
                      isPayable
                        ? 'inline-flex h-12 flex-1 items-center justify-center rounded-xl bg-red-600 px-4 text-sm font-semibold text-white'
                        : 'inline-flex h-12 flex-1 items-center justify-center rounded-xl bg-emerald-700 px-4 text-sm font-semibold text-white'
                    }>
                    {it.buttonLabel}
                  </Link>
                  <button
                    type="button"
                    className="flex h-12 flex-1 items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700">
                    <BellRing />
                    রিমাইন্ডার
                  </button>
                </div>
              )}
            </Card>
          ))}
        </div>

        <div className="mt-4 flex">
          <Link
            href={ROUTES.bokeyaCreate}
            className="w-full rounded-xl bg-emerald-700 px-4 py-3 text-center text-white font-semibold transition-colors hover:bg-emerald-600">
            নতুন বকেয়া যোগ করুন
          </Link>
        </div>
      </div>
    </>
  );
}
