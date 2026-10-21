"use client";

import * as React from "react";
import { Field } from "@/components/ui/field";

const COLORS = ["#d12053", "#c25f00", "#7a4bb0", "#1a6fb5", "#0b8a45"];

export function AddWalletContent() {
  const [selectedColor, setSelectedColor] = React.useState(0);
  const [principal, setPrincipal] = React.useState(false);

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
          <span className="text-[20px] font-bold">নতুন ওয়ালেট যোগ করুন</span>
        </div>
        <div className="mt-[14px] text-[14px] opacity-95">
          ওয়ালেটের নাম ও নম্বর দিয়ে যুক্ত করুন
        </div>
      </header>

      <div className="mx-4 -mt-[40px] rounded-[20px] bg-white px-4 pt-[2px] pb-4 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <Field
          className="mt-[14px]"
          label="ওয়ালেটের নাম"
          type="text"
          name="name"
          placeholder="যেমন: আমার বিকাশ"
        />
        <Field
          className="mt-[14px]"
          label="অ্যাকাউন্ট নম্বর"
          type="tel"
          name="accountNumber"
          placeholder="০১XXXXXXXXX"
        />
        <Field
          className="mt-[14px]"
          label="শুরুর ব্যালেন্স (ঐচ্ছিক)"
          type="text"
          name="balance"
          placeholder="০ টাকা"
        />
        <div className="mt-[6px] text-[12px] text-[#44574b]">
          শুধু ওয়ালেট বানানোর সময় দেওয়া যায়। পরে বদলাতে চাইলে জমা, উত্তোলন বা
          ট্রান্সফার করতে হবে
        </div>

        <div className="mt-[14px] text-[14px] text-[#44574b]">
          ওয়ালেটের রঙ (তালিকায় আলাদা করে চেনার জন্য)
        </div>
        <div className="mt-[8px] flex gap-[10px]">
          {COLORS.map((c, i) => (
            <button
              key={c}
              type="button"
              aria-label={`রঙ ${i + 1}`}
              onClick={() => setSelectedColor(i)}
              className="h-11 w-11 rounded-full border-2 p-0"
              style={{
                background: c,
                borderColor: i === selectedColor ? c : "transparent",
                boxShadow: "inset 0 0 0 3px #fff",
              }}
            />
          ))}
        </div>
      </div>

      <div className="mx-4 mt-4 flex items-center justify-between rounded-[20px] bg-white px-4 py-3 text-[15px] font-medium shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <span>প্রধান ওয়ালেট হিসেবে সেট করুন</span>
        <span
          role="img"
          aria-label={principal ? "চালু" : "বন্ধ"}
          onClick={() => setPrincipal((v) => !v)}
          className="relative inline-block h-7 w-12 cursor-pointer rounded-[14px]"
          style={{ background: principal ? "#0b8a45" : "#d5e0d9" }}
        >
          <span
            className="absolute top-[3px] h-[22px] w-[22px] rounded-full bg-white"
            style={{ left: principal ? "23px" : "3px" }}
          />
        </span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 px-4 pb-5 pt-3 bg-[linear-gradient(to_top,#f4f8f5_70%,rgba(244,248,245,0))]">
        <button
          type="button"
          className="flex min-h-[54px] w-full items-center justify-center rounded-[14px] border-0 bg-[#0b8a45] text-[18px] font-semibold text-white"
        >
          ওয়ালেট যোগ করুন
        </button>
      </div>
    </div>
  );
}