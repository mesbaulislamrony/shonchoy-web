"use client";

import * as React from "react";

export function EditProfileContent() {
  const [lang, setLang] = React.useState(0);

  return (
    <div className="relative mx-auto min-h-screen w-full max-w-[390px] overflow-hidden bg-[#f4f8f5] text-[#14291c]">
      <header className="rounded-b-[28px] bg-[linear-gradient(160deg,#0b8a45,#0a6e38)] px-5 pt-6 pb-[70px] text-white">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="পিছনে যান"
            className="flex h-11 w-11 items-center justify-center rounded-[14px] border-0 bg-white/[0.18]"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>
          <span className="flex-1 text-[20px] font-bold">প্রোফাইল সম্পাদনা</span>
        </div>
        <div className="mt-[14px] text-[14px] opacity-95">
          নাম, ছবি আর ভাষা বদলাতে পারবেন
        </div>
      </header>

      <div className="mx-4 -mt-10 rounded-[20px] bg-white px-4 pt-[18px] pb-4 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="flex justify-center">
          <div className="flex h-[84px] w-[84px] items-center justify-center rounded-full bg-[#e3f4e9] text-[36px] font-bold text-[#0a6e38]">
            র
          </div>
        </div>

        <div className="mb-2 mt-[14px] text-[14px] text-[#44574b]">নাম</div>
        <div className="flex min-h-[48px] items-center rounded-[12px] border border-[#d5e0d9] px-[14px] text-[16px] text-[#14291c]">
          রাফি আহমেদ
        </div>

        <div className="mb-2 mt-[14px] text-[14px] text-[#44574b]">ইমেইল</div>
        <div className="flex min-h-[48px] items-center justify-between rounded-[12px] border border-[#d5e0d9] bg-[#f1f4f2] px-[14px] text-[16px] text-[#44574b]">
          <span>rafi@example.com</span>
          <span className="text-[12px]">বদলানো যায় না</span>
        </div>

        <div className="mb-2 mt-[14px] text-[14px] text-[#44574b]">
          ছবির লিংক (ঐচ্ছিক)
        </div>
        <div className="flex min-h-[48px] items-center rounded-[12px] border border-[#d5e0d9] px-[14px] text-[16px] text-[#5d6f64]">
          https://example.com/photo.jpg
        </div>
        <div className="mt-[6px] text-[12px] text-[#44574b]">
          http বা https দিয়ে শুরু হওয়া লিংক দিতে হবে
        </div>
      </div>

      <div className="mx-4 mt-4 rounded-[20px] bg-white p-4 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="mb-2 text-[14px] text-[#44574b]">ভাষা</div>
        <div className="flex gap-1 rounded-[14px] bg-[#e3ece6] p-1">
          <button
            type="button"
            onClick={() => setLang(0)}
            className="flex-1 rounded-[11px] text-[15px] font-bold"
            style={{
              minHeight: 48,
              border: 0,
              background: lang === 0 ? "#0b8a45" : "transparent",
              color: lang === 0 ? "#fff" : "#44574b",
            }}
          >
            বাংলা
          </button>
          <button
            type="button"
            onClick={() => setLang(1)}
            className="flex-1 rounded-[11px] text-[15px] font-bold"
            style={{
              minHeight: 48,
              border: 0,
              background: lang === 1 ? "#0b8a45" : "transparent",
              color: lang === 1 ? "#fff" : "#44574b",
            }}
          >
            English
          </button>
        </div>
      </div>

      <div className="mx-4 mt-4 flex items-center gap-3 rounded-[20px] bg-white px-4 py-[14px] shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="flex-1">
          <div className="text-[15px] font-semibold">নোটিফিকেশন</div>
          <div className="text-[12px] text-[#44574b]">
            বাজেট ও লেনদেনের খবর পাবেন
          </div>
        </div>
        <span
          role="img"
          aria-label="চালু"
          className="relative inline-block h-7 w-12 flex-none rounded-[14px] bg-[#0b8a45]"
        >
          <span className="absolute right-[3px] top-[3px] h-[22px] w-[22px] rounded-full bg-white" />
        </span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 px-4 pb-5 pt-3 bg-[linear-gradient(to_top,#f4f8f5_70%,rgba(244,248,245,0))]">
        <button
          type="button"
          className="flex min-h-[54px] w-full items-center justify-center rounded-[14px] border-0 bg-[#0b8a45] text-[18px] font-semibold text-white"
        >
          পরিবর্তন সংরক্ষণ করুন
        </button>
      </div>
    </div>
  );
}
