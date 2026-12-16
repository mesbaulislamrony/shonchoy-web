'use client';

import * as React from 'react';
import Link from 'next/link';
import { LinkButton } from '@/components/ui/LinkButton';
import { ROUTES } from '@/lib/routes';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';

const CATEGORIES = [
  { letter: 'খ', name: 'খাবার', limit: 'মাসিক সীমা ৮,০০০ টাকা', tone: 'bg-emerald-100 text-emerald-700' },
  { letter: 'ব', name: 'বিল ও রিচার্জ', limit: 'মাসিক সীমা ৬,০০০ টাকা', tone: 'bg-emerald-100 text-emerald-700' },
  { letter: 'য', name: 'যাতায়াত', limit: 'মাসিক সীমা ৪,০০০ টাকা', tone: 'bg-emerald-100 text-emerald-700' },
  { letter: 'ক', name: 'কেনাকাটা', limit: 'মাসিক সীমা ৩,৫০০ টাকা', tone: 'bg-emerald-100 text-emerald-700' },
  { letter: 'স', name: 'স্বাস্থ্য', limit: 'সীমা নেই', tone: 'bg-emerald-100 text-emerald-700' },
  { letter: 'শ', name: 'শিক্ষা', limit: 'সীমা নেই', tone: 'bg-emerald-100 text-emerald-700' },
  { letter: 'ব', name: 'বিনোদন', limit: 'মাসিক সীমা ২,০০০ টাকা', tone: 'bg-emerald-100 text-emerald-700' },
  { letter: 'অ', name: 'অন্যান্য', limit: 'সীমা নেই', tone: 'bg-slate-100' },
];

const TABS = ['খরচ', 'আয়'];

export function CategoriesContent() {
  const [selectedTab, setSelectedTab] = React.useState(0);

  return (
    <>
      <Header title="খরচের বিষয়" subtitle="খরচ বা আয় যোগ করার সময় এই বিষয়গুলো বেছে নেওয়া যাবে" backHref="/profile" />
      <div className="-mt-4 mx-4">
        <div className="flex gap-3 rounded-xl bg-white p-1 shadow-md">
          {TABS.map((t, i) => (
            <button key={t} type="button" onClick={() => setSelectedTab(i)} className={`flex h-12 flex-1 items-center justify-center rounded-xl font-semibold ${i === selectedTab ? 'bg-emerald-700 text-white' : 'text-slate-600'}`}>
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
            <div key={c.name} className="flex items-center gap-3 border-t border-slate-100 py-2">
              <div className={`flex size-12 items-center justify-center rounded-full font-semibold ${c.tone}`}>{c.letter}</div>
              <div className="flex-1">
                <div className="font-semibold">{c.name}</div>
                <div className="text-xs">{c.limit}</div>
              </div>
              <Link href={ROUTES.categoryEdit} aria-label={`${c.name} সম্পাদনা`} className="flex size-12 items-center justify-center">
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
