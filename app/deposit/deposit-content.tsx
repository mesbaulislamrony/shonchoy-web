"use client";

import * as React from "react";

const WALLETS = [
  { name: "বিকাশ", balance: "২৮,৪০০" },
  { name: "নগদ", balance: "১৯,২৫০" },
  { name: "রকেট", balance: "৯,৩০০" },
  { name: "ব্যাংক", balance: "৬,৫০০" },
];

const CATEGORIES = ["বেতন", "ব্যবসা", "উপহার", "অন্যান্য"];

const QUICK_AMOUNTS = ["২০০", "১,০০০", "২,৫০০", "৫,০০০", "১০,০০০"];

export function DepositContent() {
  const [selectedWallet, setSelectedWallet] = React.useState(0);
  const [selectedCategory, setSelectedCategory] = React.useState(0);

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
          <span className="flex-1 text-[20px] font-bold">টাকা জমা দিন</span>
        </div>
        <div className="mt-[14px] text-[14px] opacity-95">
          ওয়ালেটে টাকা যোগ করুন
        </div>
      </header>

      <div className="mx-4 -mt-[40px] rounded-[20px] bg-white p-4 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="mb-2 text-[14px] text-[#44574b]">কোন ওয়ালেটে জমা হবে</div>
        <div className="flex gap-2">
          {WALLETS.map((w, i) => (
            <button
              key={w.name}
              type="button"
              onClick={() => setSelectedWallet(i)}
              className="flex min-h-[60px] flex-1 flex-col items-center justify-center gap-0.5 rounded-[14px] text-[14px] font-semibold text-[#14291c]"
              style={{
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
          জমার পরিমাণ
        </div>
        <div className="rounded-[14px] border-2 border-[#0b8a45] px-[14px] py-[10px] text-[28px] font-bold">
          ৬,০০০{" "}
          <span className="text-[18px] font-medium">টাকা</span>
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
      </div>
      <div className="mx-4 mt-4 rounded-[20px] bg-white p-4 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="mb-2 text-[14px] text-[#44574b]">আয়ের বিষয়</div>
        <div className="mt-2 flex flex-wrap gap-2">
          {CATEGORIES.map((c, i) => (
            <button
              key={c}
              type="button"
              onClick={() => setSelectedCategory(i)}
              className="inline-flex min-h-[40px] items-center rounded-[12px] px-[14px] text-[14px]"
              style={{
                background: i === selectedCategory ? "#eef8f1" : "#fff",
                color: i === selectedCategory ? "#0a6e38" : "#44574b",
                border:
                  i === selectedCategory
                    ? "1px solid #0b8a45"
                    : "1px solid #d5e0d9",
                fontWeight: i === selectedCategory ? 600 : 400,
              }}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mb-2 mt-[14px] text-[14px] text-[#44574b]">
          তারিখ ও সময়
        </div>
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
          যেমন: অক্টোবর মাসের বেতন
        </div>
      </div>

      <div className="mx-4 mt-4 rounded-[20px] bg-white px-4 py-[6px] text-[15px] shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="flex justify-between py-[10px]">
          <span className="text-[#44574b]">জমার পরিমাণ</span>
          <b className="text-[#14291c]">৬,০০০ টাকা</b>
        </div>
        <div className="flex justify-between border-t border-[#e8efea] py-[10px]">
          <span className="text-[#44574b]">জমার পর বিকাশ ব্যালেন্স</span>
          <b className="text-[#0a6e38]">৩৪,৪০০ টাকা</b>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 px-4 pb-5 pt-3 bg-[linear-gradient(to_top,#f4f8f5_70%,rgba(244,248,245,0))]">
        <button
          type="button"
          className="flex min-h-[54px] w-full items-center justify-center rounded-[14px] border-0 bg-[#0b8a45] text-[18px] font-semibold text-white"
        >
          টাকা জমা দিন
        </button>
      </div>
    </div>
  );
}

