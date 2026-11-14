'use client';

import * as React from 'react';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';

export function ProfileContent() {
  const [notifications, setNotifications] = React.useState(true);

  return (
    <>
      <header className="rounded-b-[28px] bg-[linear-gradient(160deg,#0b8a45,#0a6e38)] px-5 pt-7 pb-[76px] text-white">
        <div className="flex items-center gap-[14px]">
          <div className="flex h-[68px] w-[68px] items-center justify-center rounded-full bg-white text-[30px] font-bold text-[#0a6e38]">
            র
          </div>
          <div className="flex-1">
            <div className="text-[22px] font-bold">রাফি আহমেদ</div>
            <div className="text-[14px] opacity-95">rafi@example.com</div>
          </div>
          <Link href={ROUTES.profileEdit}
            aria-label="প্রোফাইল সম্পাদনা"
            className="flex h-11 w-11 items-center justify-center rounded-[14px] border-0 bg-white/[0.18]">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true">
              <path d="M4 20h4L19 9l-4-4L4 16v4z" />
            </svg>
          </Link>
        </div>
      </header>

      <div className="mx-4 -mt-[44px] flex rounded-[20px] bg-white px-4 py-4 text-center shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="flex-1">
          <div className="text-[12px] text-[#44574b]">মোট ব্যালেন্স</div>
          <b className="text-[17px]">৬৩,৪৫০</b>
        </div>
        <div className="flex-1 border-l border-[#e8efea] border-r border-[#e8efea]">
          <div className="text-[12px] text-[#44574b]">এই মাসের খরচ</div>
          <b className="text-[17px]">১৮,৫৪০</b>
        </div>
        <div className="flex-1">
          <div className="text-[12px] text-[#44574b]">ওয়ালেট</div>
          <b className="text-[17px]">৪টি</b>
        </div>
      </div>

      <div className="mx-4 mt-4 rounded-[20px] bg-white px-4 py-2 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="py-[10px] text-[13px] font-semibold text-[#44574b]">ম্যানেজ করুন</div>
        <div className="flex items-center gap-3 border-t border-[#e8efea] py-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#fde7ee] text-[16px] font-bold text-[#d12053]">
            ও
          </div>
          <div className="flex-1 text-[15px] font-medium">
              <Link href={ROUTES.wallets} className="hover:underline">
                আমার ওয়ালেট
              </Link>
            </div>
          <span className="text-[13px] text-[#44574b]">৪টি</span>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#7b8c82"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </div>
        <div className="flex items-center gap-3 border-t border-[#e8efea] py-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#e3f4e9] text-[16px] font-bold text-[#0b8a45]">
            খ
          </div>
          <div className="flex-1 text-[15px] font-bold">
              <Link href={ROUTES.expense} className="hover:underline">
                খরচের বিষয়
              </Link>
            </div>
          <span className="text-[13px] text-[#44574b]">৮টি</span>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#7b8c82"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </div>
        <div className="flex items-center gap-3 border-t border-[#e8efea] py-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#fdeedd] text-[16px] font-bold text-[#c25f00]">
            ব
          </div>
          <div className="flex-1 text-[15px] font-medium">
              <Link href={ROUTES.budget} className="hover:underline">
                মাসিক বাজেট
              </Link>
            </div>
          <span className="text-[13px] text-[#44574b]">২৫,০০০ টাকা</span>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#7b8c82"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </div>
        <div className="flex items-center gap-3 border-t border-[#e8efea] py-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#fdeedd] text-[16px] font-bold text-[#c25f00]">
            ব
          </div>
          <div className="flex-1 text-[15px] font-medium">
              <Link href={ROUTES.bokeya} className="hover:underline">
                বকেয়া হিসাব
              </Link>
            </div>
          <span className="text-[13px] text-[#44574b]">২৫,০০০ টাকা</span>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#7b8c82"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </div>
      </div>

      <div className="mx-4 mt-4 rounded-[20px] bg-white px-4 py-2 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="py-[10px] text-[13px] font-semibold text-[#44574b]">সেটিংস</div>
        <div className="flex items-center gap-3 border-t border-[#e8efea] py-3">
          <div className="flex-1 text-[15px] font-medium">নোটিফিকেশন</div>
          <span
            role="img"
            aria-label={notifications ? 'চালু' : 'বন্ধ'}
            onClick={() => setNotifications((v) => !v)}
            className="relative inline-block h-7 w-12 cursor-pointer rounded-[14px]"
            style={{ background: notifications ? '#0b8a45' : '#d5e0d9' }}>
            <span
              className="absolute top-[3px] h-[22px] w-[22px] rounded-full bg-white"
              style={{ right: notifications ? '3px' : 'auto', left: notifications ? 'auto' : '3px' }}
            />
          </span>
        </div>
        <div className="flex items-center gap-3 border-t border-[#e8efea] py-[14px]">
          <div className="flex-1 text-[15px] font-medium">ভাষা</div>
          <span className="text-[13px] text-[#44574b]">বাংলা</span>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#7b8c82"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </div>
        <div className="flex items-center gap-3 border-t border-[#e8efea] py-[14px]">
          <div className="flex-1 text-[15px] font-medium">
              <Link href={ROUTES.changePassword} className="hover:underline">
                পাসওয়ার্ড ও নিরাপত্তা
              </Link>
            </div>
          <span className="text-[13px] text-[#44574b]" />
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#7b8c82"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </div>
        <div className="flex items-center gap-3 border-t border-[#e8efea] py-[14px]">
          <div className="flex-1 text-[15px] font-medium">সাহায্য ও সহায়তা</div>
          <span className="text-[13px] text-[#44574b]" />
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#7b8c82"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </div>
      </div>

      <div className="mx-4 mt-4">
        <button
          type="button"
          className="flex min-h-[50px] w-full items-center justify-center rounded-[14px] border border-[#f0c4c0] bg-white text-[16px] font-semibold text-[#b3261e]">
          লগআউট
        </button>
      </div>
    </>
  );
}
