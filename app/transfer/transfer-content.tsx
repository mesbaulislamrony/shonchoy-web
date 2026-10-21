"use client";

import * as React from "react";

const QUICK_AMOUNTS = ["১,০০০", "২,৫০০", "৫,০০০", "সব টাকা"];
const TO_WALLETS = [
  { name: "নগদ", balance: "১৯,২৫০" },
  { name: "রকেট", balance: "৯,৩০০" },
  { name: "ব্যাংক", balance: "৬,৫০০" },
];

export function WalletTransferContent() {
  const [selectedTo, setSelectedTo] = React.useState(0);
  const [selectedQuick, setSelectedQuick] = React.useState(2);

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
          <span className="flex-1 text-[20px] font-bold">ওয়ালেট ট্রান্সফার</span>
        </div>
        <div className="mt-[14px] text-[14px] opacity-95">
          এক ওয়ালেট থেকে অন্য ওয়ালেটে টাকা সরান, মোট ব্যালেন্স একই থাকবে
        </div>
      </header>

      <div className="mx-4 -mt-[52px]">
        <div className="rounded-[20px] bg-white p-[14px_16px] shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
          <div className="text-[13px] text-[#44574b]">কোথা থেকে পাঠাবেন</div>
          <div className="mt-[6px] flex items-center justify-between">
            <div>
              <div className="text-[18px] font-bold">বিকাশ</div>
              <div className="text-[13px] text-[#44574b]">•••• ০১৩৪</div>
            </div>
            <div className="text-right">
              <div className="text-[12px] text-[#44574b]">ব্যালেন্স</div>
              <div className="text-[18px] font-bold text-[#0a6e38]">
                ২৮,৪০০ টাকা
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-[2] -my-[10px] flex justify-center">
          <button
            type="button"
            aria-label="ওয়ালেট অদলবদল করুন"
            className="flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-[#f4f8f5] bg-[#0b8a45]"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M8 4v16M8 20l-4-4M8 20l4-4M16 20V4M16 4l-4 4M16 4l4 4" />
          </svg>
        </button>
      </div>

      <div className="rounded-[20px] bg-white p-[14px_16px] shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="mb-2 text-[13px] text-[#44574b]">কোন ওয়ালেটে পাবে</div>
        <div className="flex gap-2">
          {TO_WALLETS.map((w, i) => (
            <button
              key={w.name}
              type="button"
              onClick={() => setSelectedTo(i)}
              className="flex min-h-[60px] flex-1 flex-col items-center justify-center rounded-[14px] text-[14px] font-semibold"
              style={{
                border:
                  i === selectedTo
                    ? "2px solid #0b8a45"
                    : "1px solid #d5e0d9",
                background: i === selectedTo ? "#eef8f1" : "#fff",
              }}
            >
              {w.name}
              <br />
              <span className="text-[12px] font-normal text-[#44574b]">
                {w.balance}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>

      <div className="mx-4 mt-4 rounded-[20px] bg-white p-4 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="mb-2 text-[14px] text-[#44574b]">ট্রান্সফারের পরিমাণ</div>
        <div className="rounded-[14px] border-2 border-[#0b8a45] px-[14px] py-[10px] text-[28px] font-bold">
          ৫,০০০ <span className="text-[18px] font-medium">টাকা</span>
        </div>
        <div className="mt-[10px] flex gap-[6px] text-[13px]">
          {QUICK_AMOUNTS.map((a, i) => (
            <span
              key={a}
              onClick={() => setSelectedQuick(i)}
              className="cursor-pointer rounded-[10px] px-[10px] py-[6px]"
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
        <div className="mb-2 mt-[14px] text-[14px] text-[#44574b]">তারিখ ও সময়</div>
        <div className="flex min-h-[48px] items-center justify-between rounded-[12px] border border-[#d5e0d9] px-[14px] text-[16px] text-[#14291c]">
          <span>আজ, ১৮ অক্টোবর ২০২৬, ১০:০০ AM</span>
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#7b8c82"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M3 10h18M8 3v4M16 3v4" />
          </svg>
        </div>
        <div className="mb-2 mt-[14px] text-[14px] text-[#44574b]">নোট (ঐচ্ছিক)</div>
        <div className="min-h-[48px] rounded-[12px] border border-[#d5e0d9] px-[14px] py-3 text-[16px] text-[#5d6f64]">
          যেমন: খরচের জন্য
        </div>
      </div>

      <div className="mx-4 mt-4 rounded-[20px] bg-white px-4 py-[6px] text-[15px] shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="flex justify-between py-[10px]">
          <span className="text-[#44574b]">বিকাশ-এ বাকি থাকবে</span>
          <b className="text-[#b3261e]">২৩,৪০০ টাকা</b>
        </div>
        <div className="flex justify-between border-t border-[#e8efea] py-[10px]">
          <span className="text-[#44574b]">নগদ-এ হবে</span>
          <b className="text-[#0a6e38]">২৪,২৫০ টাকা</b>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 px-4 pb-5 pt-3 bg-[linear-gradient(to_top,#f4f8f5_70%,rgba(244,248,245,0))]">
        <button
          type="button"
          className="flex min-h-[54px] w-full items-center justify-center rounded-[14px] border-0 bg-[#0b8a45] text-[18px] font-semibold text-white"
        >
          ট্রান্সফার করুন
        </button>
      </div>
    </div>
  );
}
