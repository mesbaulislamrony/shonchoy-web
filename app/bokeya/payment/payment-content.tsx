"use client";

import * as React from "react";

export function PaymentContent() {
  const [wallet, setWallet] = React.useState(0);

  const wallets = [
    { name: "বিকাশ", balance: "২৮,৪০০" },
    { name: "নগদ", balance: "১৯,২৫০" },
    { name: "রকেট", balance: "৯,৩০০" },
    { name: "ব্যাংক", balance: "৬,৫০০" },
  ];

  return (
    <div className="relative mx-auto min-h-screen w-full max-w-[390px] overflow-hidden bg-[#f4f8f5] text-[#14291c]">
      <div className="h-[200px] bg-[linear-gradient(160deg,#c2334d,#8f1f36)]" />
      <div className="absolute inset-0 bg-[rgba(20,41,28,0.55)]" />
      <div className="absolute left-0 right-0 bottom-0 top-[40px] rounded-t-[24px] bg-white px-5 pt-[10px] pb-0">
        <div className="mx-auto mb-[10px] h-[5px] w-11 rounded-[3px] bg-[#d5e0d9]" />
        <div className="flex items-center justify-between">
          <span className="text-[20px] font-bold">টাকা পরিশোধ করুন</span>
          <button
            type="button"
            aria-label="বন্ধ করুন"
            className="flex h-11 w-11 items-center justify-center rounded-[12px] border-0 bg-[#f1f4f2] text-[20px] text-[#44574b]"
          >
            ✕
          </button>
        </div>

        <div className="mt-[10px] rounded-[16px] bg-[#f7faf8] p-[12px_14px]">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#efe6f8] text-[18px] font-bold text-[#7a4bb0]">
              ম
            </div>
            <div className="flex-1">
              <div className="text-[16px] font-semibold">মিতা রহমান</div>
              <div className="text-[12px] text-[#44574b]">মেয়াদ: ২৫ অক্টোবর</div>
            </div>
            <div className="text-right">
              <div className="text-[12px] text-[#44574b]">বাকি</div>
              <div className="text-[17px] font-bold text-[#c2334d]">৬,২০০ টাকা</div>
            </div>
          </div>
          <div className="mt-[10px] h-2 overflow-hidden rounded-[5px] bg-[#e3ece6]">
            <div className="h-full w-[38%] rounded-[5px] bg-[#c2334d]" />
          </div>
          <div className="mt-1 text-[12px] text-[#44574b]">৩,৮০০ টাকা পরিশোধিত / ১০,০০০</div>
        </div>

        <div className="mt-4 text-[14px] text-[#44574b]">পরিশোধের পরিমাণ</div>
        <div className="rounded-[14px] border-2 border-[#c2334d] px-[14px] py-[10px] text-[26px] font-bold">
          ২,০০০ <span className="text-[17px] font-medium">টাকা</span>
        </div>
        <div className="mt-2 flex gap-2">
          <span className="inline-flex min-h-[40px] items-center rounded-[12px] border border-[#d5e0d9] bg-white px-[14px] text-[14px] font-normal text-[#44574b]">
            ১,০০০
          </span>
          <span className="inline-flex min-h-[40px] items-center rounded-[12px] border border-[#d5e0d9] bg-white px-[14px] text-[14px] font-normal text-[#44574b]">
            অর্ধেক
          </span>
          <span className="inline-flex min-h-[40px] items-center rounded-[12px] border border-[#d5e0d9] bg-white px-[14px] text-[14px] font-normal text-[#44574b]">
            সম্পূর্ণ ৬,২০০
          </span>
        </div>

        <div className="mt-4 text-[14px] text-[#44574b]">কোন ওয়ালেট থেকে পরিশোধ করবেন</div>
        <div className="flex gap-2">
          {wallets.map((w, i) => (
            <button
              key={w.name}
              type="button"
              onClick={() => setWallet(i)}
              className="flex min-h-[56px] flex-1 flex-col items-center justify-center rounded-[14px] text-[14px] font-semibold text-[#14291c]"
              style={{
                border: i === wallet ? "2px solid #c2334d" : "1px solid #d5e0d9",
                background: i === wallet ? "#fde8ec" : "#fff",
              }}
            >
              {w.name}
              <br />
              <span className="text-[11px] font-normal text-[#44574b]">{w.balance}</span>
            </button>
          ))}
        </div>
        <div className="mt-2 text-[12px] font-semibold text-[#8f1f36]">
          বিকাশ থেকে ২,০০০ টাকা কমবে
        </div>

        <div className="mt-4 text-[14px] text-[#44574b]">তারিখ</div>
        <div className="flex min-h-[48px] items-center justify-between rounded-[12px] border border-[#d5e0d9] px-[14px] text-[16px] text-[#14291c]">
          <span>আজ, ১৭ অক্টোবর ২০২৬</span>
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
          যেমন: কিস্তির টাকা
        </div>

        <div className="mt-[14px] rounded-[12px] bg-[#fde8ec] px-[14px] py-[10px] text-[14px] font-semibold text-[#8f1f36]">
          পরিশোধের পর বাকি থাকবে ৪,২০০ টাকা
        </div>

        <div className="absolute bottom-0 left-0 right-0 px-5 pb-5 pt-3 bg-[linear-gradient(to_top,#fff_75%,rgba(255,255,255,0))]">
          <button
            type="button"
            className="flex min-h-[54px] w-full items-center justify-center rounded-[14px] border-0 bg-[#c2334d] text-[18px] font-semibold text-white"
          >
            পরিশোধ নিশ্চিত করুন
          </button>
        </div>
      </div>
    </div>
  );
}
