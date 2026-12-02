'use client';

import { ROUTES } from '@/lib/routes';
import * as React from 'react';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';

const TYPE_TABS = ['খরচ', 'আয়'];
const COLORS = ['#d12053', '#c25f00', '#7a4bb0', '#1a6fb5', '#0b8a45'];

export function AddCategoryContent() {
  const [selectedType, setSelectedType] = React.useState(0);
  const [selectedColor, setSelectedColor] = React.useState(2);

  return (
    <>
      <Header
        title="নতুন বিষয় যোগ করুন"
        subtitle="ধরন, নাম আর রঙ দিয়ে নতুন বিষয় বানান"
        backHref={ROUTES.categories}
      />
      <div className="-mt-12 mx-5">
        <Card>
          <div className="mb-2 mt-[14px] text-sm text-slate-600">বিষয়ের ধরন</div>
          <div className="flex gap-3 rounded-xl bg-slate-100 p-1">
            {TYPE_TABS.map((t, i) => (
              <button
                key={t}
                type="button"
                onClick={() => setSelectedType(i)}
                className="flex min-h-[48px] flex-1 items-center justify-center rounded-xl text-sm font-bold"
                style={{
                  background: i === selectedType ? '#0b8a45' : 'transparent',
                  color: i === selectedType ? '#fff' : '#44574b',
                  border: 0,
                }}>
                {t}
              </button>
            ))}
          </div>

          <div className="mb-2 mt-[14px] text-sm text-slate-600">বিষয়ের নাম</div>
          <div className="rounded-xl border border-[#d5e0d9] px-[14px] py-3 text-sm text-slate-600">যেমন: ঘর ভাড়া</div>

          <div className="mb-2 mt-[14px] text-sm text-slate-600">মাসিক সীমা (ঐচ্ছিক)</div>
          <div className="rounded-xl border border-[#d5e0d9] px-[14px] py-3 text-sm text-slate-600">০ টাকা</div>

          <div className="mb-2 mt-[14px] text-sm text-slate-600">বিষয়ের রঙ</div>
          <div className="flex gap-3">
            {COLORS.map((c, i) => (
              <button
                key={c}
                type="button"
                aria-label={`রঙ ${i + 1}`}
                onClick={() => setSelectedColor(i)}
                className="h-11 w-11 rounded-full p-0"
                style={{
                  background: c,
                  border: i === selectedColor ? `2px solid ${c}` : '2px solid transparent',
                  boxShadow: 'inset 0 0 0 3px #fff',
                }}
              />
            ))}
          </div>
        </Card>

        <div className="mt-4">
          <button
            type="button"
            className="w-full rounded-xl bg-emerald-700 px-4 py-3 text-center text-white font-semibold transition-colors hover:bg-emerald-600">
            বিষয় যোগ করুন
          </button>
        </div>
      </div>
    </>
  );
}
