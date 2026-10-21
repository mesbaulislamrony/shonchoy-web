"use client";

import * as React from "react";

export function AddBokeyaContent() {
  const [tab, setTab] = React.useState(1); // 0 = আমি টাকা দেবো, 1 = আমি টাকা পাবো
  const [wallet, setWallet] = React.useState(0);

  const wallets = [
    { name: "বিকাশ", balance: "২৮,৪০০" },
    { name: "নগদ", balance: "১৯,২৫০" },
    { name: "রকেট", balance: "৯,৩০০" },
    { name: "ব্যাংক", balance: "৬,৫০০" },
  ];

  return (
    <div className="relative mx-auto min-h-screen w-full max-w-[390px] overflow-hidden bg-[#f4f8f5] text-[#14291c]">
      <div className="h-[200px] bg-[linear-gradient(160deg,#0b8a45,#0a6e38)]" />
      <div className="absolute inset-0 bg-[rgba(20,41,28,0.55)]" />
      <div className="absolute left-0 right-0 bottom-0 top-[40px] rounded-t-[24px] bg-white px-5 pt-[10px] pb-0">
        <div className="mx-auto mb-[10px] h-[5px] w-11 rounded-[3px] bg-[#d5e0d9]" />
        <div className="flex items-center justify-between">
          <span className="text-[20px] font-bold">নতুন বকেয়া যোগ করুন</span>
          <button
            type="button"
            aria-label="বন্ধ করুন"
            className="flex h-11 w-11 items-center justify-center rounded-[12px] border-0 bg-[#f1f4f2] text-[20px] text-[#44574b]"
          >
            ✕
          </button>
        </div>

        <div className="mt-2 flex gap-1 rounded-[14px] bg-[#e3ece6] p-1">
          <button
            type="button"
            onClick={() => setTab(0)}
            className="flex min-h-[48px] flex-1 items-center justify-center rounded-[11px] text-[15px] font-bold"
            style={{
              background: tab === 0 ? "#0b8a45" : "transparent",
              color: tab === 0 ? "#fff" : "#44574b",
              border: 0,
              boxShadow: tab === 0 ? "0 2px 8px rgba(0,0,0,.15)" : "none",
            }}
          >
            আমি টাকা দেবো
          </button>
          <button
            type="button"
            onClick={() => setTab(1)}
            className="flex min-h-[48px] flex-1 items-center justify-center rounded-[11px] text-[15px] font-bold"
            style={{
              background: tab === 1 ? "#0b8a45" : "transparent",
              color: tab === 1 ? "#fff" : "#44574b",
              border: 0,
              boxShadow: tab === 1 ? "0 2px 8px rgba(0,0,0,.15)" : "none",
            }}
          >
            আমি টাকা পাবো
          </button>
        </div>

        <div className="mt-4 text-[14px] text-[#44574b]">ব্যক্তির নাম</div>
        <div className="flex min-h-[48px] items-center rounded-[12px] border border-[#d5e0d9] px-[14px] text-[16px] text-[#5d6f64]">
          যেমন: করিম হোসেন
        </div>

        <div className="mt-4 text-[14px] text-[#44574b]">ফোন নম্বর (ঐচ্ছিক)</div>
        <div className="flex gap-2">
          <div className="flex min-h-[48px] items-center rounded-[12px] border border-[#d5e0d9] px-[14px] text-[16px] font-semibold text-[#14291c]">
            +৮৮
          </div>
          <div className="flex min-h-[48px] flex-1 items-center rounded-[12px] border border-[#d5e0d9] px-[14px] text-[16px] text-[#5d6f64]">
            ০১XXXXXXXXX
          </div>
        </div>

        <div className="mt-4 text-[14px] text-[#44574b]">টাকার পরিমাণ</div>
        <div className="rounded-[14px] border-2 border-[#0b8a45] px-[14px] py-[10px] text-[26px] font-bold text-[#14291c]">
          ৫,০০০ <span className="text-[17px] font-medium">টাকা</span>
        </div>

        <div className="mt-4 text-[14px] text-[#44574b]">কোন ওয়ালেট থেকে টাকা দিয়েছেন</div>
        <div className="flex gap-2">
          {wallets.map((w, i) => (
            <button
              key={w.name}
              type="button"
              onClick={() => setWallet(i)}
              className="flex min-h-[56px] flex-1 flex-col items-center justify-center rounded-[14px] text-[14px] font-semibold text-[#14291c]"
              style={{
                border: i === wallet ? "2px solid #0b8a45" : "1px solid #d5e0d9",
                background: i === wallet ? "#e3f4e9" : "#fff",
              }}
            >
              {w.name}
              <br />
              <span className="text-[11px] font-normal text-[#44574b]">{w.balance}</span>
            </button>
          ))}
        </div>
        <div className="mt-2 text-[12px] font-semibold text-[#0a6e38]">
          বিকাশ থেকে ৫,০০০ টাকা কমবে
        </div>

        <div className="mt-4 text-[14px] text-[#44574b]">ফেরত পাওয়ার মেয়াদ (ঐচ্ছিক)</div>
        <div className="flex min-h-[48px] items-center justify-between rounded-[12px] border border-[#d5e0d9] px-[14px] text-[16px] text-[#14291c]">
          <span>৩০ অক্টোবর, ২০২৬</span>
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

        <div className="mt-4 text-[14px] text-[#44574b]">নোট (ঐচ্ছিক)</div>
        <div className="flex min-h-[48px] items-center rounded-[12px] border border-[#d5e0d9] px-[14px] text-[16px] text-[#5d6f64]">
          যেমন: দোকানের মাল কেনার জন্য
        </div>

        <div className="absolute bottom-0 left-0 right-0 px-5 pb-5 pt-3 bg-[linear-gradient(to_top,#fff_75%,rgba(255,255,255,0))]">
          <button
            type="button"
            className="flex min-h-[54px] w-full items-center justify-center rounded-[14px] border-0 bg-[#0b8a45] text-[18px] font-semibold text-white"
          >
            বকেয়া সংরক্ষণ করুন
          </button>
        </div>
      </div>
    </div>
  );
}
