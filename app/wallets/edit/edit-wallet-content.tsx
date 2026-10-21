"use client";

import * as React from "react";

const COLORS = ["#d12053", "#c25f00", "#7a4bb0", "#1a6fb5", "#0b8a45"];

export function EditWalletContent() {
  const [selectedColor, setSelectedColor] = React.useState(0);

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
          <span className="text-[20px] font-bold">ওয়ালেট সম্পাদনা</span>
        </div>
        <div className="mt-[14px] text-[14px] opacity-95">
          নাম, নম্বর, রঙ আর প্রধান ওয়ালেট বদলাতে পারবেন
        </div>
      </header>

      <div className="mx-4 -mt-10 rounded-[20px] bg-white px-4 pt-0.5 pb-4 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="mb-2 mt-[14px] text-[14px] text-[#44574b]">
          ওয়ালেটের নাম
        </div>
        <div className="rounded-[12px] border border-[#d5e0d9] px-[14px] py-3 text-[15px] text-[#14291c]">
          আমার বিকাশ
        </div>

        <div className="mb-2 mt-[14px] text-[14px] text-[#44574b]">
          অ্যাকাউন্ট নম্বর
        </div>
        <div className="rounded-[12px] border border-[#d5e0d9] px-[14px] py-3 text-[15px] text-[#14291c]">
          ০১৭XXXXXXXX
        </div>

        <div className="mb-2 mt-[14px] text-[14px] text-[#44574b]">
          বর্তমান ব্যালেন্স
        </div>
        <div className="rounded-[12px] border border-[#d5e0d9] bg-[#f1f4f2] px-[14px] py-3 text-[15px] text-[#44574b]">
          ২৮,৪০০ টাকা
        </div>
        <div className="mt-[6px] text-[12px] text-[#44574b]">
          ব্যালেন্স এখান থেকে বদলানো যায় না। জমা, উত্তোলন বা ট্রান্সফার
          করলে নিজে থেকে বদলাবে
        </div>

        <div className="mb-2 mt-[14px] text-[14px] text-[#44574b]">
          ওয়ালেটের রঙ (তালিকায় আলাদা করে চেনার জন্য)
        </div>
        <div className="flex gap-[10px]">
          {COLORS.map((c, i) => (
            <button
              key={c}
              type="button"
              aria-label={`রঙ ${i + 1}`}
              onClick={() => setSelectedColor(i)}
              className="h-11 w-11 rounded-full p-0"
              style={{
                border: `2px solid ${i === selectedColor ? c : "transparent"}`,
                background: c,
                boxShadow: "inset 0 0 0 3px #fff",
              }}
            />
          ))}
        </div>
      </div>

      <div className="mx-4 mt-4 flex items-center justify-between rounded-[20px] bg-white px-4 py-3 text-[15px] font-medium shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <span>প্রধান ওয়ালেট হিসেবে সেট করুন</span>
        <span
          role="img"
          aria-label="বন্ধ"
          className="relative inline-block h-7 w-12 rounded-[14px] bg-[#d5e0d9]"
        >
          <span className="absolute left-[3px] top-[3px] h-[22px] w-[22px] rounded-full bg-white" />
        </span>
      </div>

      <div className="mx-4 mt-4">
        <button
          type="button"
          className="flex min-h-[50px] w-full items-center justify-center rounded-[14px] border border-[#f0c4c0] bg-white text-[16px] font-semibold text-[#b3261e]"
        >
          ওয়ালেট মুছুন
        </button>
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
