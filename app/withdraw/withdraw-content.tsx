"use client";

import * as React from "react";

const WALLETS = [
  { name: "বিকাশ", balance: "২৮,৪০০" },
  { name: "নগদ", balance: "১৯,২৫০" },
  { name: "রকেট", balance: "৯,৩০০" },
  { name: "ব্যাংক", balance: "৬,৫০০" },
];

const QUICK_AMOUNTS = ["৫০০", "১,০০০", "২,৫০০", "৫,০০০", "সব টাকা"];

export function WithdrawContent() {
  const [selectedWallet, setSelectedWallet] = React.useState(0);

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
          <span className="flex-1 text-[20px] font-bold">টাকা তুলুন</span>
        </div>
        <div className="mt-[14px] text-[14px] opacity-95">
          ওয়ালেট থেকে টাকা উত্তোলন করুন
        </div>
      </header>

      <div className="mx-4 -mt-10 rounded-[20px] bg-white p-4 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="mb-2 text-[14px] text-[#44574b]">
          কোন ওয়ালেট থেকে তুলবেন
        </div>
        <div className="flex gap-2">
          {WALLETS.map((w, i) => (
            <button
              key={w.name}
              type="button"
              onClick={() => setSelectedWallet(i)}
              className="flex-1 rounded-[14px] text-[14px] font-semibold text-[#14291c]"
              style={{
                minHeight: 60,
                border:
                  i === selectedWallet
                    ? "2px solid #0b8a45"
                    : "1px solid #d5e0d9",
                background: i === selectedWallet ? "#eef8f1" : "#fff",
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

        <div className="mb-2 mt-[14px] text-[14px] text-[#44574b]">
          উত্তোলনের পরিমাণ
        </div>
        <div className="rounded-[14px] border-2 border-[#0b8a45] px-[14px] py-[10px] text-[28px] font-bold">
          ৬,০০০ <span className="text-[18px] font-medium">টাকা</span>
        </div>
        <div className="mt-[10px] flex gap-[6px] text-[13px]">
          {QUICK_AMOUNTS.map((a) => (
            <span
              key={a}
              className="rounded-[10px] bg-[#f1f4f2] px-[10px] py-[6px] font-normal text-[#14291c]"
            >
              {a}
            </span>
          ))}
        </div>
        <div className="mt-2 text-[12px] text-[#44574b]">
          বিকাশে এখন আছে ২৮,৪০০ টাকা। ব্যালেন্সের বেশি তোলা যাবে না
        </div>
      </div>

      <div className="mx-4 mt-4 rounded-[20px] bg-white p-4 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="mb-2 text-[14px] text-[#44574b]">তারিখ ও সময়</div>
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
        <div className="mb-2 mt-[14px] text-[14px] text-[#44574b]">
          নোট (ঐচ্ছিক)
        </div>
        <div className="flex min-h-[48px] items-center rounded-[12px] border border-[#d5e0d9] px-[14px] text-[16px] text-[#5d6f64]">
          যেমন: দোকানের খরচের জন্য
        </div>
      </div>

      <div className="mx-4 mt-4 rounded-[20px] bg-white px-4 py-1.5 text-[15px] shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="flex justify-between py-[10px]">
          <span className="text-[#44574b]">উত্তোলনের পরিমাণ</span>
          <b className="text-[#14291c]">৬,০০০ টাকা</b>
        </div>
        <div className="flex justify-between border-t border-[#e8efea] py-[10px]">
          <span className="text-[#44574b]">উত্তোলনের পর বিকাশ ব্যালেন্স</span>
          <b className="text-[#b3261e]">২২,৪০০ টাকা</b>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 px-4 pb-5 pt-3 bg-[linear-gradient(to_top,#f4f8f5_70%,rgba(244,248,245,0))]">
        <button
          type="button"
          className="flex min-h-[54px] w-full items-center justify-center rounded-[14px] border-0 bg-[#0b8a45] text-[18px] font-semibold text-white"
        >
          টাকা তুলুন
        </button>
      </div>
    </div>
  );
}
