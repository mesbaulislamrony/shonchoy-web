'use client';

import * as React from 'react';
import Link from 'next/link';
import { LinkButton } from '@/components/ui/LinkButton';
import { ROUTES } from '@/lib/routes';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';

const CATEGORIES = [
  { letter: 'খ', name: 'খাবার', limit: 'মাসিক সীমা ৮,০০০ টাকা', tone: 'bg-emerald-100 text-emerald-700' },
  { letter: 'ব', name: 'বিল ও রিচার্জ', limit: 'মাসিক সীমা ৬,০০০ টাকা', tone: 'bg-orange-100 text-orange-700' },
  { letter: 'য', name: 'যাতায়াত', limit: 'মাসিক সীমা ৪,০০০ টাকা', tone: 'bg-sky-100 text-sky-700' },
  { letter: 'ক', name: 'কেনাকাটা', limit: 'মাসিক সীমা ৩,৫০০ টাকা', tone: 'bg-violet-100 text-violet-700' },
  { letter: 'স', name: 'স্বাস্থ্য', limit: 'সীমা নেই', tone: 'bg-red-100 text-red-700' },
  { letter: 'শ', name: 'শিক্ষা', limit: 'সীমা নেই', tone: 'bg-teal-100 text-teal-700' },
  { letter: 'ব', name: 'বিনোদন', limit: 'মাসিক সীমা ২,০০০ টাকা', tone: 'bg-pink-100 text-pink-700' },
  { letter: 'অ', name: 'অন্যান্য', limit: 'সীমা নেই', tone: 'bg-slate-100' },
];

const TABS = ['খরচ', 'আয়'];

export function CategoriesContent() {
  const [selectedTab, setSelectedTab] = React.useState(0);

  return (
    <>
      <Header title="খরচের বিষয়" subtitle="খরচ বা আয় যোগ করার সময় এই বিষয়গুলো বেছে নেওয়া যাবে" backHref="/profile" />
      <div className="-mt-12 mx-5">
        <div className="flex gap-3 rounded-xl bg-white/95 p-1 shadow-md">
          {TABS.map((t, i) => (
            <button key={t} type="button" onClick={() => setSelectedTab(i)} className={`flex min-h-[48px] flex-1 items-center justify-center rounded-xl font-semibold ${i === selectedTab ? 'bg-emerald-700 text-white' : 'text-slate-600'}`}>
              {t}
            </button>
          ))}
        </div>

        <Card className="mt-4">
          <div className="flex items-center justify-between py-3">
            <span className="text-lg font-semibold">খরচের বিষয়</span>
            <span className="">৮টি</span>
          </div>
          {CATEGORIES.map((c) => (
            <div key={c.name} className="flex items-center gap-3 border-t border-slate-100 py-[10px]">
              <div className={`flex h-10 w-10 items-center justify-center rounded-full font-semibold ${c.tone}`}>{c.letter}</div>
              <div className="flex-1">
                <div className="font-semibold">{c.name}</div>
                <div className="text-xs">{c.limit}</div>
              </div>
              <Link href={ROUTES.categoryEdit} aria-label={`${c.name} সম্পাদনা`} className="flex h-11 w-10 items-center justify-center border-0 bg-transparent text-lg">
                ⋮
              </Link>
            </div>
          ))}
        </Card>

        <LinkButton href={ROUTES.categoryCreate}>নতুন বিষয় যোগ করুন</LinkButton>
      </div>
    </>
  );
}
