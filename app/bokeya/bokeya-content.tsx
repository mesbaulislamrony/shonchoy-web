"use client";

import * as React from "react";

type DebtItem = {
  initial: string;
  avatarBg: string;
  avatarColor: string;
  name: string;
  sub: string;
  subColor: string;
  subWeight?: string;
  amountLabel: string;
  amount: string;
  amountColor: string;
  paid: string;
  badge: string;
  badgeBg: string;
  badgeColor: string;
  progress: number;
  progressColor: string;
  opacity?: number;
  buttons: boolean;
  buttonLabel?: string;
  buttonColor?: string;
  reminderColor?: string;
};

const RECEIVABLE: DebtItem[] = [
  {
    initial: "র",
    avatarBg: "#e2effa",
    avatarColor: "#1a6fb5",
    name: "রনি দাস",
    sub: "মেয়াদ শেষ: ১২ অক্টোবর (৫ দিন আগে)",
    subColor: "#b3261e",
    subWeight: "600",
    amountLabel: "বাকি",
    amount: "২২,০০০ টাকা",
    amountColor: "#0b8a45",
    paid: "৮,০০০ টাকা পরিশোধিত / ৩০,০০০",
    badge: "আংশিক",
    badgeBg: "#fdeedd",
    badgeColor: "#a85200",
    progress: 26,
    progressColor: "#0b8a45",
    buttons: true,
    buttonLabel: "টাকা আদায়",
    buttonColor: "#0b8a45",
    reminderColor: "#0b8a45",
  },
  {
    initial: "স",
    avatarBg: "#fdeedd",
    avatarColor: "#a85200",
    name: "সুমি আক্তার",
    sub: "মেয়াদ: ৫ নভেম্বর (২০ দিন বাকি)",
    subColor: "#44574b",
    amountLabel: "বাকি",
    amount: "১২,০০০ টাকা",
    amountColor: "#0b8a45",
    paid: "০ টাকা পরিশোধিত / ১২,০০০",
    badge: "চালু",
    badgeBg: "#e2effa",
    badgeColor: "#1a6fb5",
    progress: 0,
    progressColor: "#0b8a45",
    buttons: true,
    buttonLabel: "টাকা আদায়",
    buttonColor: "#0b8a45",
    reminderColor: "#0b8a45",
  },
  {
    initial: "ফ",
    avatarBg: "#def3f3",
    avatarColor: "#0a6e6e",
    name: "ফারুক আলম",
    sub: "পরিশোধ হয়েছে ৮ অক্টোবর",
    subColor: "#44574b",
    amountLabel: "মোট",
    amount: "৫,০০০ টাকা",
    amountColor: "#44574b",
    paid: "৫,০০০ টাকা পরিশোধিত / ৫,০০০",
    badge: "পরিশোধিত",
    badgeBg: "#e3f4e9",
    badgeColor: "#0a6e38",
    progress: 100,
    progressColor: "#0b8a45",
    opacity: 0.8,
    buttons: false,
  },
];
const PAYABLE: DebtItem[] = [
  {
    initial: "ন",
    avatarBg: "#e2effa",
    avatarColor: "#1a6fb5",
    name: "নুসরাত জাহান",
    sub: "মেয়াদ শেষ: ১৪ অক্টোবর (৩ দিন আগে)",
    subColor: "#b3261e",
    subWeight: "600",
    amountLabel: "বাকি",
    amount: "৩,০০০ টাকা",
    amountColor: "#c2334d",
    paid: "১,০০০ টাকা পরিশোধিত / ৪,০০০",
    badge: "আংশিক",
    badgeBg: "#fdeedd",
    badgeColor: "#a85200",
    progress: 25,
    progressColor: "#c2334d",
    buttons: true,
    buttonLabel: "টাকা পরিশোধ",
    buttonColor: "#c2334d",
    reminderColor: "#c2334d",
  },
  {
    initial: "ম",
    avatarBg: "#efe6f8",
    avatarColor: "#7a4bb0",
    name: "মিতা রহমান",
    sub: "মেয়াদ: ২৫ অক্টোবর (৮ দিন বাকি)",
    subColor: "#44574b",
    amountLabel: "বাকি",
    amount: "৬,২০০ টাকা",
    amountColor: "#c2334d",
    paid: "৩,৮০০ টাকা পরিশোধিত / ১০,০০০",
    badge: "আংশিক",
    badgeBg: "#fdeedd",
    badgeColor: "#a85200",
    progress: 38,
    progressColor: "#c2334d",
    buttons: true,
    buttonLabel: "টাকা পরিশোধ",
    buttonColor: "#c2334d",
    reminderColor: "#c2334d",
  },
  {
    initial: "ত",
    avatarBg: "#fdeedd",
    avatarColor: "#a85200",
    name: "তানভীর আহমেদ",
    sub: "মেয়াদ: ১০ নভেম্বর (২৫ দিন বাকি)",
    subColor: "#44574b",
    amountLabel: "বাকি",
    amount: "৯,০০০ টাকা",
    amountColor: "#c2334d",
    paid: "০ টাকা পরিশোধিত / ৯,০০০",
    badge: "চালু",
    badgeBg: "#e2effa",
    badgeColor: "#1a6fb5",
    progress: 0,
    progressColor: "#c2334d",
    buttons: true,
    buttonLabel: "টাকা পরিশোধ",
    buttonColor: "#c2334d",
    reminderColor: "#c2334d",
  },
  {
    initial: "জ",
    avatarBg: "#def3f3",
    avatarColor: "#0a6e6e",
    name: "জাহিদ হাসান",
    sub: "পরিশোধ হয়েছে ২ অক্টোবর",
    subColor: "#44574b",
    amountLabel: "মোট",
    amount: "৩,৫০০ টাকা",
    amountColor: "#44574b",
    paid: "৩,৫০০ টাকা পরিশোধিত / ৩,৫০০",
    badge: "পরিশোধিত",
    badgeBg: "#e3f4e9",
    badgeColor: "#0a6e38",
    progress: 100,
    progressColor: "#c2334d",
    opacity: 0.8,
    buttons: false,
  },
];
export function BokeyaContent() {
  const [tab, setTab] = React.useState(0);
  const isPayable = tab === 1;
  const headerGrad = isPayable
    ? "linear-gradient(160deg,#c2334d,#8f1f36)"
    : "linear-gradient(160deg,#0b8a45,#0a6e38)";
  const accent = isPayable ? "#c2334d" : "#0b8a45";
  const items = isPayable ? PAYABLE : RECEIVABLE;

  return (
    <div className="relative mx-auto min-h-screen w-full max-w-[390px] overflow-hidden bg-[#f4f8f5] text-[#14291c]">
      <header
        className="rounded-b-[28px] px-5 pt-6 pb-[96px] text-white"
        style={{ background: headerGrad }}
      >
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
          <span className="flex-1 text-[20px] font-bold">বকেয়া হিসাব</span>
        </div>
        <div className="mt-3 text-[14px] opacity-95">
          কার কাছে কত পাবেন, কাকে কত দেবেন
        </div>
      </header>

      <div className="mx-4 -mt-[66px] rounded-[20px] bg-white p-[16px_18px] shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="flex">
          <div className="flex-1">
            <div className="text-[13px] text-[#44574b]">মোট পাওনা</div>
            <div className="text-[21px] font-bold text-[#0b8a45]">৪২,৫০০ টাকা</div>
          </div>
          <div className="flex-1 border-l border-[#e8efea] pl-[18px]">
            <div className="text-[13px] text-[#44574b]">মোট দেনা</div>
            <div className="text-[21px] font-bold text-[#c2334d]">১৮,২০০ টাকা</div>
          </div>
        </div>
        <div className="mt-[14px] flex h-2 overflow-hidden rounded-[5px]">
          <div className="w-[70%] bg-[#0b8a45]" />
          <div className="w-[30%] bg-[#c2334d]" />
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-[14px] text-[#44574b]">নিট ব্যালেন্স</span>
          <span>
            <b className="text-[18px] text-[#0b8a45]">+২৪,৩০০ টাকা</b>{" "}
            <span className="rounded-[8px] bg-[#e3f4e9] px-[10px] py-[1px] text-[12px] font-semibold text-[#0a6e38]">
              আপনি পাবেন
            </span>
          </span>
        </div>
      </div>

      <div className="mx-4 mt-4 flex gap-1 rounded-[14px] bg-[#e3ece6] p-1">
        <button
          type="button"
          onClick={() => setTab(0)}
          className="flex min-h-[48px] flex-1 items-center justify-center rounded-[11px] text-[16px] font-bold"
          style={{
            background: tab === 0 ? "#0b8a45" : "transparent",
            color: tab === 0 ? "#fff" : "#44574b",
            border: 0,
            boxShadow: tab === 0 ? "0 2px 8px rgba(0,0,0,.15)" : "none",
          }}
        >
          পাবো <span className="font-medium opacity-90">(৪)</span>
        </button>
        <button
          type="button"
          onClick={() => setTab(1)}
          className="flex min-h-[48px] flex-1 items-center justify-center rounded-[11px] text-[16px] font-bold"
          style={{
            background: tab === 1 ? "#c2334d" : "transparent",
            color: tab === 1 ? "#fff" : "#44574b",
            border: 0,
            boxShadow: tab === 1 ? "0 2px 8px rgba(0,0,0,.15)" : "none",
          }}
        >
          দেবো <span className="font-medium opacity-90">(৪)</span>
        </button>
      </div>
      <div className="mx-4 mt-2">
        {items.map((it, idx) => (
          <div
            key={idx}
            className="mt-3 rounded-[20px] bg-white p-[14px_16px] shadow-[0_2px_12px_rgba(10,60,30,0.08)]"
            style={{ opacity: it.opacity ?? 1 }}
          >
            <div className="flex items-center gap-3">
              <div
                className="flex h-11 w-11 flex-none items-center justify-center rounded-full text-[18px] font-bold"
                style={{ background: it.avatarBg, color: it.avatarColor }}
              >
                {it.initial}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[16px] font-semibold">{it.name}</div>
                <div
                  className="text-[12px]"
                  style={{ color: it.subColor, fontWeight: it.subWeight ?? 400 }}
                >
                  {it.sub}
                </div>
              </div>
              <div className="text-right">
                <div className="text-[12px] text-[#44574b]">{it.amountLabel}</div>
                <div className="text-[17px] font-bold" style={{ color: it.amountColor }}>
                  {it.amount}
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-[12px] text-[#44574b]">{it.paid}</span>
              <span
                className="rounded-[8px] px-[10px] py-[1px] text-[12px] font-semibold"
                style={{ background: it.badgeBg, color: it.badgeColor }}
              >
                {it.badge}
              </span>
            </div>
            <div className="mt-[6px] h-2 overflow-hidden rounded-[5px] bg-[#e3ece6]">
              <div
                className="h-full rounded-[5px]"
                style={{ width: `${it.progress}%`, background: it.progressColor }}
              />
            </div>
            {it.buttons && (
              <div className="mt-3 flex gap-[10px]">
                <button
                  type="button"
                  className="flex min-h-[44px] flex-[1.2] items-center justify-center rounded-[12px] border-0 text-[15px] font-semibold text-white"
                  style={{ background: it.buttonColor }}
                >
                  {it.buttonLabel}
                </button>
                <button
                  type="button"
                  className="flex min-h-[44px] flex-1 items-center justify-center gap-[6px] rounded-[12px] border border-[#d5e0d9] bg-white text-[15px] font-semibold text-[#14291c]"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={it.reminderColor}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                    <path d="M10 21a2 2 0 0 0 4 0" />
                  </svg>
                  রিমাইন্ডার
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="absolute bottom-0 left-0 right-0 px-4 pb-5 pt-3 bg-[linear-gradient(to_top,#f4f8f5_70%,rgba(244,248,245,0))]">
        <button
          type="button"
          className="flex min-h-[54px] w-full items-center justify-center rounded-[14px] border-0 text-[18px] font-semibold text-white"
          style={{ background: accent }}
        >
          + নতুন বকেয়া যোগ করুন
        </button>
      </div>
    </div>
  );
}
