"use client";

import * as React from "react";

const QUICK_AMOUNTS = ["৫০", "১০০", "২০০", "৫০০", "১,০০০"];

const CATEGORIES = [
  { letter: "খ", name: "খাবার", bg: "#e3f4e9", color: "#0b8a45" },
  { letter: "ব", name: "বিল ও রিচার্জ", bg: "#fdeedd", color: "#c25f00" },
  { letter: "য", name: "যাতায়াত", bg: "#e2effa", color: "#1a6fb5" },
  { letter: "ক", name: "কেনাকাটা", bg: "#efe6f8", color: "#7a4bb0" },
  { letter: "স", name: "স্বাস্থ্য", bg: "#fde8e6", color: "#b3261e" },
  { letter: "শ", name: "শিক্ষা", bg: "#def3f3", color: "#0a6e6e" },
  { letter: "ব", name: "বিনোদন", bg: "#f9e6f0", color: "#a8447a" },
  { letter: "অ", name: "অন্যান্য", bg: "#edf1ee", color: "#44574b" },
];

const DATE_TABS = ["আজ", "গতকাল", "তারিখ বাছুন"];

export function AddExpenseContent() {
  const [selectedCategory, setSelectedCategory] = React.useState(0);
  const [selectedDate, setSelectedDate] = React.useState(0);
  const [selectedQuick, setSelectedQuick] = React.useState(3);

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
          <span className="text-[20px] font-bold">খরচ যোগ করুন</span>
        </div>
        <div className="mt-[14px] text-[14px] opacity-95">
          কত টাকা, কোন বিষয়ে খরচ করলেন লিখে রাখুন
        </div>
      </header>

      <div className="mx-4 -mt-10 rounded-[20px] bg-white p-4 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="mb-2 text-[14px] text-[#44574b]">খরচের পরিমাণ</div>
        <div className="rounded-[14px] border-2 border-[#0b8a45] px-[14px] py-3 text-[30px] font-bold">
          ৫০০ <span className="text-[18px] font-medium">টাকা</span>
        </div>
        <div className="mt-[10px] flex gap-[6px] text-[13px]">
          {QUICK_AMOUNTS.map((a, i) => (
            <span
              key={a}
              onClick={() => setSelectedQuick(i)}
              className="cursor-pointer rounded-[10px] px-3 py-[6px]"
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
        <div className="mb-2 mt-[14px] text-[14px] text-[#44574b]">ফি (ঐচ্ছিক)</div>
        <div className="flex min-h-[48px] items-center rounded-[12px] border border-[#d5e0d9] px-[14px] text-[16px] text-[#5d6f64]">
          ০ টাকা
        </div>
        <div className="mt-[6px] text-[12px] text-[#44574b]">
          ফি থাকলে খরচের হিসাবে যোগ হবে
        </div>
      </div>
      <div className="mx-4 mt-4 rounded-[20px] bg-white p-4 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="mb-[10px] text-[14px] text-[#44574b]">কোন বিষয়ে খরচ</div>
        <div className="grid grid-cols-4 gap-2">
          {CATEGORIES.map((c, i) => {
            const selected = i === selectedCategory;
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => setSelectedCategory(i)}
                className="flex min-h-[84px] flex-col items-center justify-center gap-[6px] rounded-[14px] p-1 text-[12px] font-semibold"
                style={{
                  border: selected
                    ? "2px solid #0b8a45"
                    : "1px solid #d5e0d9",
                  background: selected ? "#eef8f1" : "#fff",
                }}
              >
                <span
                  className="flex h-[38px] w-[38px] items-center justify-center rounded-[12px] text-[16px] font-bold"
                  style={{ background: c.bg, color: c.color }}
                >
                  {c.letter}
                </span>
                {c.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-4 mt-4 rounded-[20px] bg-white p-4 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="mb-2 text-[14px] text-[#44574b]">তারিখ</div>
        <div className="flex gap-2 text-[14px] font-semibold">
          {DATE_TABS.map((t, i) => (
            <button
              key={t}
              type="button"
              onClick={() => setSelectedDate(i)}
              className="flex min-h-[44px] items-center justify-center rounded-[12px]"
              style={{
                flex: i === 2 ? 1.4 : 1,
                border:
                  i === selectedDate
                    ? "2px solid #0b8a45"
                    : "1px solid #d5e0d9",
                background: i === selectedDate ? "#eef8f1" : "#fff",
                color: "#14291c",
              }}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="mb-2 mt-[14px] text-[14px] text-[#44574b]">নোট (ঐচ্ছিক)</div>
        <div className="rounded-[12px] border border-[#d5e0d9] px-[14px] py-3 text-[15px] text-[#5d6f64]">
          যেমন: দুপুরের খাবার
        </div>
      </div>

      <div className="mx-4 mt-4 rounded-[14px] bg-[#eef8f1] px-4 py-3 text-[14px] font-semibold text-[#0a6e38]">
        এই খরচের পর মাসের বাজেট বাকি থাকবে ৫,৯৬০ টাকা
      </div>

      <div className="absolute bottom-0 left-0 right-0 px-4 pb-5 pt-3 bg-[linear-gradient(to_top,#f4f8f5_70%,rgba(244,248,245,0))]">
        <button
          type="button"
          className="flex min-h-[54px] w-full items-center justify-center rounded-[14px] border-0 bg-[#0b8a45] text-[18px] font-semibold text-white"
        >
          খরচ সংরক্ষণ করুন
        </button>
      </div>
    </div>
  );
}

