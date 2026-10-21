"use client";

import * as React from "react";

const QUICK_AMOUNTS = ["১০,০০০", "১৫,০০০", "২০,০০০", "২৫,০০০", "৩০,০০০"];
const THRESHOLDS = ["৫০%", "৭০%", "৮০%", "৯০%"];

export function MonthlyBudgetContent() {
  const [selectedQuick, setSelectedQuick] = React.useState(3);
  const [selectedThreshold, setSelectedThreshold] = React.useState(2);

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
          <span className="text-[20px] font-bold">মাসিক বাজেট</span>
        </div>
        <div className="mt-[14px] text-[14px] opacity-95">
          প্রতি মাসে কত টাকা খরচ করবেন ঠিক করুন
        </div>
      </header>

      <div className="mx-4 -mt-10 rounded-[20px] bg-white p-4 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="mb-2 text-[14px] text-[#44574b]">মাসিক বাজেট</div>
        <div className="rounded-[14px] border-2 border-[#0b8a45] px-[14px] py-3 text-[30px] font-bold">
          ২৫,০০০ <span className="text-[18px] font-medium">টাকা</span>
        </div>
        <div className="mt-[10px] flex gap-[6px]">
          {QUICK_AMOUNTS.map((a, i) => (
            <span
              key={a}
              onClick={() => setSelectedQuick(i)}
              className="cursor-pointer rounded-[10px] px-3 py-[6px] text-[13px]"
              style={{
                background: i === selectedQuick ? "#eef8f1" : "#f1f4f2",
                color: i === selectedQuick ? "#0a6e38" : "#14291c",
                fontWeight: i === selectedQuick ? 600 : 400,
              }}
            >
              {a}
            </span>
          ))}
        </div>
        <div className="mt-[14px] rounded-[12px] bg-[#eef8f1] px-[14px] py-[10px] text-[14px] font-semibold text-[#0a6e38]">
          দিনে গড়ে ৮৩৩ টাকা খরচ করতে পারবেন
        </div>
      </div>

      <div className="mx-4 mt-4 rounded-[20px] bg-white p-4 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="flex items-baseline justify-between">
          <span className="text-[15px] font-semibold">এই মাসের অবস্থা</span>
          <span className="text-[13px] text-[#44574b]">১৮,৫৪০ / ২৫,০০০</span>
        </div>
        <div className="my-3 h-[10px] overflow-hidden rounded-[6px] bg-[#e3ece6]">
          <div className="h-full rounded-[6px] bg-[#0b8a45]" style={{ width: "74%" }} />
        </div>
        <div className="flex justify-between text-[13px]">
          <span className="font-semibold text-[#b3261e]">খরচ ৭৪%</span>
          <span className="font-semibold text-[#0a6e38]">বাকি ২৬% (৬,৪৬০ টাকা)</span>
        </div>
      </div>
      <div className="mx-4 mt-4 rounded-[20px] bg-white px-4 py-1 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="flex items-center gap-3 py-[14px]">
          <div className="flex-1">
            <div className="text-[15px] font-semibold">সতর্কবার্তা পান</div>
            <div className="text-[12px] text-[#44574b]">
              বাজেটের কতটা খরচ হলে জানাবো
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
        <div className="flex gap-[6px] pb-[14px]">
          {THRESHOLDS.map((t, i) => (
            <span
              key={t}
              onClick={() => setSelectedThreshold(i)}
              className="cursor-pointer rounded-[10px] px-3 py-[6px] text-[13px]"
              style={{
                background: i === selectedThreshold ? "#eef8f1" : "#f1f4f2",
                color: i === selectedThreshold ? "#0a6e38" : "#14291c",
                fontWeight: i === selectedThreshold ? 600 : 400,
              }}
            >
              {t}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-3 border-t border-[#e8efea] py-[14px]">
          <div className="flex-1">
            <div className="text-[15px] font-semibold">প্রতি মাসে একই বাজেট</div>
            <div className="text-[12px] text-[#44574b]">
              নতুন মাসে নিজে থেকে চালু হবে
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
        <div className="flex items-center gap-3 border-t border-[#e8efea] py-[14px]">
          <div className="flex-1 text-[15px] font-semibold">
            বিষয় অনুযায়ী সীমা ঠিক করুন
          </div>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#7b8c82"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 6l6 6-6 6" />
          </svg>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 px-4 pb-5 pt-3 bg-[linear-gradient(to_top,#f4f8f5_70%,rgba(244,248,245,0))]">
        <button
          type="button"
          className="flex min-h-[54px] w-full items-center justify-center rounded-[14px] border-0 bg-[#0b8a45] text-[18px] font-semibold text-white"
        >
          বাজেট সংরক্ষণ করুন
        </button>
      </div>
    </div>
  );
}
