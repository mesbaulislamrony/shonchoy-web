'use client';

import { BackLink } from '@/components/ui/BackLink';
import { ROUTES } from '@/lib/routes';
import * as React from 'react';

export function EditProfileContent() {
  const [lang, setLang] = React.useState(0);

  return (
    <>
      <header className="rounded-b-xl px-5 pt-6 pb-[70px] text-white">
        <div className="flex items-center gap-3">
          <BackLink href={ROUTES.profile} />
          <span className="flex-1 text-lg font-bold">প্রোফাইল সম্পাদনা</span>
        </div>
        <div className="mt-[14px] text-sm opacity-95">নাম, ছবি আর ভাষা বদলাতে পারবেন</div>
      </header>

      <div className="mx-4 -mt-10 rounded-xl bg-white px-4 pt-[18px] pb-4 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="flex justify-center">
          <div className="flex h-[84px] w-[84px] items-center justify-center rounded-full bg-emerald-100 text-lg font-bold text-emerald-700">
            র
          </div>
        </div>

        <div className="mb-2 mt-[14px] text-sm text-slate-600">নাম</div>
        <div className="flex min-h-[48px] items-center rounded-xl border border-[#d5e0d9] px-[14px] text-sm text-slate-700">
          রাফি আহমেদ
        </div>

        <div className="mb-2 mt-[14px] text-sm text-slate-600">ইমেইল</div>
        <div className="flex min-h-[48px] items-center justify-between rounded-xl border border-[#d5e0d9] bg-slate-100 px-[14px] text-sm text-slate-600">
          <span>rafi@example.com</span>
          <span className="text-xs">বদলানো যায় না</span>
        </div>

        <div className="mb-2 mt-[14px] text-sm text-slate-600">ছবির লিংক (ঐচ্ছিক)</div>
        <div className="flex min-h-[48px] items-center rounded-xl border border-[#d5e0d9] px-[14px] text-sm text-slate-600">
          https://example.com/photo.jpg
        </div>
        <div className="mt-[6px] text-xs text-slate-600">http বা https দিয়ে শুরু হওয়া লিংক দিতে হবে</div>
      </div>

      <div className="mx-4 mt-4 rounded-xl bg-white p-4 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="mb-2 text-sm text-slate-600">ভাষা</div>
        <div className="flex gap-3 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setLang(0)}
            className="flex-1 rounded-xl text-sm font-bold"
            style={{
              minHeight: 48,
              border: 0,
              background: lang === 0 ? '#0b8a45' : 'transparent',
              color: lang === 0 ? '#fff' : '#44574b',
            }}>
            বাংলা
          </button>
          <button
            type="button"
            onClick={() => setLang(1)}
            className="flex-1 rounded-xl text-sm font-bold"
            style={{
              minHeight: 48,
              border: 0,
              background: lang === 1 ? '#0b8a45' : 'transparent',
              color: lang === 1 ? '#fff' : '#44574b',
            }}>
            English
          </button>
        </div>
      </div>

      <div className="mx-4 mt-4 flex items-center gap-3 rounded-xl bg-white px-4 py-[14px] shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="flex-1">
          <div className="text-sm font-semibold">নোটিফিকেশন</div>
          <div className="text-xs text-slate-600">বাজেট ও লেনদেনের খবর পাবেন</div>
        </div>
        <span
          role="img"
          aria-label="চালু"
          className="relative inline-block h-7 w-12 flex-none rounded-full">
          <span className="absolute right-[3px] top-[3px] h-[22px] w-[22px] rounded-full bg-white" />
        </span>
      </div>

      <div className="px-4 pb-5 pt-3">
        <button
          type="button"
          className="flex min-h-[54px] w-full items-center justify-center rounded-xl border-0 text-lg font-semibold text-white">
          পরিবর্তন সংরক্ষণ করুন
        </button>
      </div>
    </>
  );
}
