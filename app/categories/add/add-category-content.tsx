"use client";

import * as React from "react";

const TYPE_TABS = ["খরচ", "আয়"];
const COLORS = ["#d12053", "#c25f00", "#7a4bb0", "#1a6fb5", "#0b8a45"];

export function AddCategoryContent() {
  const [selectedType, setSelectedType] = React.useState(0);
  const [selectedColor, setSelectedColor] = React.useState(2);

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
          <span className="text-[20px] font-bold">নতুন বিষয় যোগ করুন</span>
        </div>
        <div className="mt-[14px] text-[14px] opacity-95">
          ধরন, নাম আর রঙ দিয়ে নতুন বিষয় বানান
        </div>
      </header>

      <div className="mx-4 -mt-10 rounded-[20px] bg-white p-[2px_16px_16px] shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="mb-2 mt-[14px] text-[14px] text-[#44574b]">
          বিষয়ের ধরন
        </div>
        <div className="flex gap-1 rounded-[14px] bg-[#e3ece6] p-1">
          {TYPE_TABS.map((t, i) => (
            <button
              key={t}
              type="button"
              onClick={() => setSelectedType(i)}
              className="flex min-h-[48px] flex-1 items-center justify-center rounded-[11px] text-[15px] font-bold"
              style={{
                background: i === selectedType ? "#0b8a45" : "transparent",
                color: i === selectedType ? "#fff" : "#44574b",
                border: 0,
              }}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="mb-2 mt-[14px] text-[14px] text-[#44574b]">
          বিষয়ের নাম
        </div>
        <div className="rounded-[12px] border border-[#d5e0d9] px-[14px] py-3 text-[15px] text-[#5d6f64]">
          যেমন: ঘর ভাড়া
        </div>

        <div className="mb-2 mt-[14px] text-[14px] text-[#44574b]">
          মাসিক সীমা (ঐচ্ছিক)
        </div>
        <div className="rounded-[12px] border border-[#d5e0d9] px-[14px] py-3 text-[15px] text-[#5d6f64]">
          ০ টাকা
        </div>

        <div className="mb-2 mt-[14px] text-[14px] text-[#44574b]">
          বিষয়ের রঙ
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
                background: c,
                border:
                  i === selectedColor
                    ? `2px solid ${c}`
                    : "2px solid transparent",
                boxShadow: "inset 0 0 0 3px #fff",
              }}
            />
          ))}
        </div>
      </div>

      <div className="mx-4 mt-4 flex items-center gap-3 rounded-[20px] bg-white p-[14px_16px] shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div
          className="flex h-10 w-10 items-center justify-center rounded-[12px] text-[16px] font-bold"
          style={{
            background: "#efe6f8",
            color: COLORS[selectedColor],
          }}
        >
          ঘ
        </div>
        <div className="flex-1">
          <div className="text-[12px] text-[#44574b]">তালিকায় এভাবে দেখাবে</div>
          <div className="text-[15px] font-semibold">ঘর ভাড়া</div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 px-4 pb-5 pt-3 bg-[linear-gradient(to_top,#f4f8f5_70%,rgba(244,248,245,0))]">
        <button
          type="button"
          className="flex min-h-[54px] w-full items-center justify-center rounded-[14px] border-0 bg-[#0b8a45] text-[18px] font-semibold text-white"
        >
          বিষয় যোগ করুন
        </button>
      </div>
    </div>
  );
}
