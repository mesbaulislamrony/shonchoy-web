'use client';

import { Header } from '@/components/ui/Header';
import { ROUTES } from '@/lib/routes';
import { Card } from '@/components/ui/Card';
import * as React from 'react';

export function EditProfileContent() {
  const [lang, setLang] = React.useState(0);

  return (
    <>
      <Header title="প্রোফাইল সম্পাদনা" subtitle="নাম, ছবি আর ভাষা বদলাতে পারবেন" backHref={ROUTES.profile} />
      <div className="-mt-12 mx-5">
        <Card>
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
        </Card>

        <div className="mt-4">
          <button
            type="button"
            className="w-full rounded-xl bg-emerald-700 px-4 py-3 text-center text-white font-semibold transition-colors hover:bg-emerald-600">
            পরিবর্তন সংরক্ষণ করুন
          </button>
        </div>
      </div>
    </>
  );
}
