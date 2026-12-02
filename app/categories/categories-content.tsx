'use client';

import * as React from 'react';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';

const CATEGORIES = [
  { letter: 'খ', name: 'খাবার', limit: 'মাসিক সীমা ৮,০০০ টাকা', bg: '#e3f4e9', color: '#0b8a45' },
  { letter: 'ব', name: 'বিল ও রিচার্জ', limit: 'মাসিক সীমা ৬,০০০ টাকা', bg: '#fdeedd', color: '#c25f00' },
  { letter: 'য', name: 'যাতায়াত', limit: 'মাসিক সীমা ৪,০০০ টাকা', bg: '#e2effa', color: '#1a6fb5' },
  { letter: 'ক', name: 'কেনাকাটা', limit: 'মাসিক সীমা ৩,৫০০ টাকা', bg: '#efe6f8', color: '#7a4bb0' },
  { letter: 'স', name: 'স্বাস্থ্য', limit: 'সীমা নেই', bg: '#fde8e6', color: '#b3261e' },
  { letter: 'শ', name: 'শিক্ষা', limit: 'সীমা নেই', bg: '#def3f3', color: '#0a6e6e' },
  { letter: 'ব', name: 'বিনোদন', limit: 'মাসিক সীমা ২,০০০ টাকা', bg: '#f9e6f0', color: '#a8447a' },
  { letter: 'অ', name: 'অন্যান্য', limit: 'সীমা নেই', bg: '#edf1ee', color: '#44574b' },
];

const TABS = ['খরচ', 'আয়'];

export function CategoriesContent() {
  const [selectedTab, setSelectedTab] = React.useState(0);

  return (
    <>
      <Header
        title="খরচের বিষয়"
        subtitle="খরচ বা আয় যোগ করার সময় এই বিষয়গুলো বেছে নেওয়া যাবে"
        backHref="/profile"
      />
      <div className="-mt-12 mx-5">
        <div className="flex gap-3 rounded-xl bg-white/95 p-1 shadow-md">
          {TABS.map((t, i) => (
            <button
              key={t}
              type="button"
              onClick={() => setSelectedTab(i)}
              className="flex min-h-[48px] flex-1 items-center justify-center rounded-xl text-sm font-bold"
              style={{
                background: i === selectedTab ? '#0b8a45' : 'transparent',
                color: i === selectedTab ? '#fff' : '#44574b',
                border: 0,
              }}>
              {t}
            </button>
          ))}
        </div>

        <Card className="mt-4">
          <div className="flex items-center justify-between py-3">
            <span className="text-lg font-bold">খরচের বিষয়</span>
            <span className="text-sm text-slate-600">৮টি</span>
          </div>
          {CATEGORIES.map((c) => (
            <div key={c.name} className="flex items-center gap-3 border-t border-[#e8efea] py-[10px]">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold"
                style={{ background: c.bg, color: c.color }}>
                {c.letter}
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold">{c.name}</div>
                <div className="text-xs text-slate-600">{c.limit}</div>
              </div>
              <Link
                href={ROUTES.categoryEdit}
                aria-label={`${c.name} সম্পাদনা`}
                className="flex h-11 w-10 items-center justify-center border-0 bg-transparent text-lg text-slate-600">
                ⋮
              </Link>
            </div>
          ))}
        </Card>

        <div className="mt-4 flex">
          <Link
            href={ROUTES.categoryCreate}
            className="w-full rounded-xl bg-emerald-700 px-4 py-3 text-center text-white font-semibold transition-colors hover:bg-emerald-600">
            নতুন বিষয় যোগ করুন
          </Link>
        </div>
      </div>
    </>
  );
}
