'use client';

import * as React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { ROUTES } from '@/lib/routes';
import { ChevronRight, Pencil } from 'lucide-react';

export function ProfileContent() {
  const [notifications, setNotifications] = React.useState(true);

  return (
    <>
      <header className="rounded-b-xl bg-emerald-700 px-4 pb-24 pt-4 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-2xl font-bold text-emerald-700">
            র
          </div>
          <div className="flex-1">
            <div className="text-lg font-semibold">রাফি আহমেদ</div>
            <div className="text-xs opacity-95">rafi@example.com</div>
          </div>
          <Link
            href={ROUTES.profileEdit}
            aria-label="প্রোফাইল সম্পাদনা"
            className="flex h-11 w-11 items-center justify-center rounded-xl border-0 bg-white/[0.18]">
            <Pencil />
          </Link>
        </div>
      </header>
      <div className="-mt-12 mx-5">
        <Card className="flex text-center items-center justify-between gap-3">
          <div className="">
            <div className="">মোট ব্যালেন্স</div>
            <div className="text-sm font-semibold">৬৩,৪৫০</div>
          </div>
          <div className="">
            <div className="">মাসের খরচ</div>
            <div className="text-sm font-semibold">১৮,৫৪০</div>
          </div>
          <div className="">
            <div className="">ওয়ালেট</div>
            <div className="text-sm font-semibold">৪টি</div>
          </div>
        </Card>

        <Card className="mt-4">
          <div className="pb-3 text-emerald-700 font-semibold">ম্যানেজ করুন</div>
          <div className="flex items-center gap-3 border-t border-slate-200 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100">
              ও
            </div>
            <div className="flex-1">
              <Link href={ROUTES.wallets} className="hover:underline">
                আমার ওয়ালেট
              </Link>
            </div>
            <span className="">৪টি</span>
            <ChevronRight />
          </div>
          <div className="flex items-center gap-3 border-t border-slate-200 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100">
              খ
            </div>
            <div className="flex-1">
              <Link href={ROUTES.categories} className="hover:underline">
                খরচের বিষয়
              </Link>
            </div>
            <span className="">৮টি</span>
            <ChevronRight />
          </div>
          <div className="flex items-center gap-3 border-t border-slate-200 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100">
              ব
            </div>
            <div className="flex-1">
              <Link href={ROUTES.budget} className="hover:underline">
                মাসিক বাজেট
              </Link>
            </div>
            <span className="">২৫,০০০ টাকা</span>
            <ChevronRight />
          </div>
          <div className="flex items-center gap-3 border-t border-slate-200 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100">
              ব
            </div>
            <div className="flex-1">
              <Link href={ROUTES.bokeya} className="hover:underline">
                বকেয়া হিসাব
              </Link>
            </div>
            <span className="">২৫,০০০ টাকা</span>
            <ChevronRight />
          </div>
        </Card>

        <Card className="mt-4">
          <div className="pb-3 text-emerald-700 font-semibold">সেটিংস</div>
          <div className="flex items-center gap-3 border-t border-slate-200 py-3">
            <div className="flex-1">নোটিফিকেশন</div>
            <span
              role="img"
              aria-label={notifications ? 'চালু' : 'বন্ধ'}
              onClick={() => setNotifications((v) => !v)}
              className="relative inline-block h-7 w-12 cursor-pointer rounded-full"
              style={{ background: notifications ? '#0b8a45' : '#d5e0d9' }}>
              <span
                className="absolute top-[3px] h-[22px] w-[22px] rounded-full bg-white"
                style={{ right: notifications ? '3px' : 'auto', left: notifications ? 'auto' : '3px' }}
              />
            </span>
          </div>
          <div className="flex items-center gap-3 border-t border-slate-200 py-3">
            <div className="flex-1">ভাষা</div>
            <span className="">বাংলা</span>
            <ChevronRight />
          </div>
          <div className="flex items-center gap-3 border-t border-slate-200 py-3">
            <div className="flex-1">
              <Link href={ROUTES.changePassword} className="hover:underline">
                পাসওয়ার্ড ও নিরাপত্তা
              </Link>
            </div>
            <span className="" />
            <ChevronRight />
          </div>
          <div className="flex items-center gap-3 border-t border-slate-200 py-3">
            <div className="flex-1">সাহায্য ও সহায়তা</div>
            <span className="" />
            <ChevronRight />
          </div>
        </Card>

        <div className="mt-4">
          <button
            type="button"
            className="w-full rounded-xl bg-red-700 px-4 py-3 text-center text-white font-semibold transition-colors hover:bg-red-600">
            লগআউট
          </button>
        </div>
      </div>
    </>
  );
}
