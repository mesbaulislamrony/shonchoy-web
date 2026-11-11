"use client";

import * as React from "react";

const TABS = ["এই সপ্তাহ", "গত ৭ দিন", "এই মাস"];

const CATEGORIES = [
  { letter: "খ", name: "খাবার", count: "১৮টি খরচ", totalPct: "৩৭%", budgetPct: "২৭%", amount: "৬,৮০০", barWidth: "81%", bg: "#e3f4e9", color: "#0b8a45", barColor: "#0b8a45" },
  { letter: "ব", name: "বিল ও রিচার্জ", count: "৭টি খরচ", totalPct: "২৮%", budgetPct: "২১%", amount: "৫,২০০", barWidth: "63%", bg: "#fdeedd", color: "#c25f00", barColor: "#c25f00" },
  { letter: "য", name: "যাতায়াত", count: "১২টি খরচ", totalPct: "১৯%", budgetPct: "১৪%", amount: "৩,৫৪০", barWidth: "42%", bg: "#e2effa", color: "#1a6fb5", barColor: "#1a6fb5" },
  { letter: "ক", name: "কেনাকাটা", count: "৪টি খরচ", totalPct: "১৬%", budgetPct: "১২%", amount: "৩,০০০", barWidth: "36%", bg: "#efe6f8", color: "#7a4bb0", barColor: "#7a4bb0" },
];

export function ExpensesContent() {
  const [selectedTab, setSelectedTab] = React.useState(2);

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
          <span className="text-[20px] font-bold">খরচ</span>
        </div>
        <div className="mt-[14px] flex gap-[6px] text-[14px] font-semibold">
          {TABS.map((t, i) => (
            <span
              key={t}
              onClick={() => setSelectedTab(i)}
              className="cursor-pointer rounded-[10px] px-[14px] py-[6px]"
              style={{
                background:
                  i === selectedTab ? "#fff" : "rgba(255,255,255,.18)",
                color: i === selectedTab ? "#0a6e38" : "#fff",
              }}
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-[14px] text-[14px] opacity-95">মোট খরচ</div>
        <div className="text-[38px] font-bold leading-[1.2]">
          ১৮,৫৪০ টাকা
        </div>
      </header>

      <div className="mx-4 -mt-[36px] rounded-[20px] bg-white p-[18px] shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="flex items-baseline justify-between">
          <span className="text-[17px] font-bold">মাসিক বাজেট</span>
          <span className="text-[16px] font-bold">২৫,০০০ টাকা</span>
        </div>
        <div className="my-[14px] h-3 overflow-hidden rounded-[7px] bg-[#e3ece6]">
          <div className="h-full rounded-[7px] bg-[#0b8a45]" style={{ width: "74%" }} />
        </div>
        <div className="flex justify-between text-[14px]">
          <div>
            <div className="text-[12px] text-[#44574b]">খরচ হয়েছে</div>
            <b>১৮,৫৪০ টাকা</b>{" "}
            <span className="font-semibold text-[#b3261e]">(৭৪%)</span>
          </div>
          <div className="text-right">
            <div className="text-[12px] text-[#44574b]">বাকি আছে</div>
            <b>৬,৪৬০ টাকা</b>{" "}
            <span className="font-semibold text-[#0a6e38]">(২৬%)</span>
          </div>
        </div>
      </div>

      <div className="mx-4 mt-4 rounded-[20px] bg-white px-4 py-[6px] shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="flex items-center justify-between py-3">
          <span className="text-[18px] font-bold">বিষয় অনুযায়ী খরচ</span>
          <span className="text-[14px] font-semibold text-[#0b8a45]">সব দেখুন</span>
        </div>
        {CATEGORIES.map((c) => (
          <div
            key={c.name}
            className="flex items-center gap-3 border-t border-[#e8efea] py-[11px]"
          >
            <div
              className="flex h-10 w-10 items-center justify-center rounded-[12px] text-[16px] font-bold"
              style={{ background: c.bg, color: c.color }}
            >
              {c.letter}
            </div>
            <div className="flex-1">
              <div className="text-[15px] font-semibold">{c.name}</div>
              <div className="text-[12px] text-[#44574b]">{c.count}</div>
              <div className="mt-[5px] flex gap-[6px] text-[12px] font-semibold">
                <span
                  className="rounded-[8px] px-2 py-[1px]"
                  style={{ background: c.bg, color: c.color }}
                >
                  মোট খরচের {c.totalPct}
                </span>
                <span className="rounded-[8px] bg-[#f1f4f2] px-2 py-[1px] text-[#14291c]">
                  বাজেটের {c.budgetPct}
                </span>
              </div>
              <div className="mt-[7px] h-[5px] overflow-hidden rounded-[3px] bg-[#e3ece6]">
                <div
                  className="h-full rounded-[3px]"
                  style={{ width: c.barWidth, background: c.barColor }}
                />
              </div>
            </div>
            <b className="text-[16px]">{c.amount}</b>
          </div>
        ))}
      </div>

      <div className="mx-4 mt-4 rounded-[20px] bg-white px-4 py-[6px] shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="py-3">
          <span className="text-[18px] font-bold">সাম্প্রতিক খরচ</span>
        </div>
        <div className="flex items-center gap-3 border-t border-[#e8efea] py-[11px]">
          <div className="flex-1">
            <div className="text-[15px] font-medium">দুপুরের খাবার</div>
            <div className="text-[12px] text-[#44574b]">
              <span className="rounded-[8px] bg-[#e3f4e9] px-2 py-[1px] font-semibold text-[#0b8a45]">
                খাবার
              </span>{" "}
              আজ, ১৩:১০
            </div>
          </div>
          <b className="text-[#b3261e]">−১৮০</b>
        </div>
        <div className="flex items-center gap-3 border-t border-[#e8efea] py-[11px]">
          <div className="flex-1">
            <div className="text-[15px] font-medium">বাস ভাড়া</div>
            <div className="text-[12px] text-[#44574b]">
              <span className="rounded-[8px] bg-[#e2effa] px-2 py-[1px] font-semibold text-[#1a6fb5]">
                যাতায়াত
              </span>{" "}
              আজ, ০৯:২০
            </div>
          </div>
          <b className="text-[#b3261e]">−৬০</b>
        </div>
        <div className="flex items-center gap-3 border-t border-[#e8efea] py-[11px]">
          <div className="flex-1">
            <div className="text-[15px] font-medium">মোবাইল রিচার্জ</div>
            <div className="text-[12px] text-[#44574b]">
              <span className="rounded-[8px] bg-[#fdeedd] px-2 py-[1px] font-semibold text-[#c25f00]">
                বিল ও রিচার্জ
              </span>{" "}
              গতকাল, ২০:৪৫
            </div>
          </div>
          <b className="text-[#b3261e]">−৩৫০</b>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 px-4 pb-5 pt-3 bg-[linear-gradient(to_top,#f4f8f5_70%,rgba(244,248,245,0))]">
        <button
          type="button"
          className="flex min-h-[54px] w-full items-center justify-center rounded-[14px] border-0 bg-[#0b8a45] text-[18px] font-semibold text-white"
        >
          + খরচ যোগ করুন
        </button>
      </div>
    </div>
  );
}
