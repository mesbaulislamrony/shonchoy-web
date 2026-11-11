import Link from "next/link";
import { BottomNav } from "@/components/bottom-nav";
import { ROUTES } from "@/lib/routes";

/** Home screen — pure presentational UI (no API / data logic). */
export function HomeContent() {
  return (
    <div className="relative mx-auto min-h-screen w-full max-w-[390px] bg-[#f4f8f5] pb-[72px] text-[#14291c]">
      <header className="rounded-b-[28px] bg-[linear-gradient(160deg,#0b8a45,#0a6e38)] px-5 pt-[26px] pb-[92px] text-white">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[15px] font-medium opacity-95">মোট ব্যালেন্স</div>
            <div className="text-[40px] font-bold leading-[1.2]">৬৩,৪৫০ টাকা</div>
          </div>
          <Link
          href={ROUTES.notifications}
          aria-label="নোটিফিকেশন"
          className="relative flex h-11 w-11 items-center justify-center rounded-[14px] border-0 bg-white/[0.18]"
        >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
              <path d="M10 21a2 2 0 0 0 4 0" />
            </svg>
            <span className="absolute top-[10px] right-[11px] h-[9px] w-[9px] rounded-full border-2 border-[#0b8a45] bg-[#ffd24a]" />
          </Link>
        </div>
      </header>

      <div className="mx-4 -mt-[62px] rounded-[20px] bg-white px-[18px] py-4 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="mb-2.5 text-[13px] font-semibold text-[#44574b]">এই মাসের হিসাব</div>
        <div className="flex">
          <div className="flex-1">
            <div className="text-[13px] text-[#44574b]">আয়</div>
            <div className="mt-0.5 text-[19px] font-bold text-[#0a6e38]">+৪৮,০০০</div>
          </div>
          <div className="flex-1 border-l border-[#e8efea] pl-3.5">
            <div className="text-[13px] text-[#44574b]">খরচ</div>
            <div className="mt-0.5 text-[19px] font-bold text-[#b3261e]">−১৮,৫৪০</div>
          </div>
          <div className="flex-1 border-l border-[#e8efea] pl-3.5">
            <div className="text-[13px] text-[#44574b]">সঞ্চয়</div>
            <div className="mt-0.5 text-[19px] font-bold text-[#14291c]">২৯,৪৬০</div>
          </div>
        </div>
      </div>

      <div className="mx-4 mt-3.5 flex gap-2.5">
        <Link href={ROUTES.deposit} className="flex min-h-[76px] flex-1 flex-col items-center justify-center gap-1.5 rounded-[16px] border-0 bg-white px-1 text-[14px] font-semibold text-[#14291c] shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0b8a45" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 4v14M12 18l-5-5M12 18l5-5" />
          </svg>
          টাকা জমা
        </Link>
        <Link href={ROUTES.withdraw} className="flex min-h-[76px] flex-1 flex-col items-center justify-center gap-1.5 rounded-[16px] border-0 bg-white px-1 text-[14px] font-semibold text-[#14291c] shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0b8a45" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 20V6M12 6l-5 5M12 6l5 5" />
          </svg>
          টাকা তুলুন
        </Link>
        <Link href={ROUTES.transfer} className="flex min-h-[76px] flex-1 flex-col items-center justify-center gap-1.5 rounded-[16px] border-0 bg-white px-1 text-[14px] font-semibold text-[#14291c] shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0b8a45" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 8h14M18 8l-4-4M18 8l-4 4M20 16H6M6 16l4-4M6 16l4 4" />
          </svg>
          ট্রান্সফার
        </Link>
      </div>

      <div className="mx-4 mt-[22px] rounded-[20px] bg-white p-[18px] shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="flex items-baseline justify-between">
          <span className="text-[17px] font-bold">এই মাসের খরচ</span>
          <span className="rounded-lg bg-[#fdeedd] px-2.5 py-px text-[12px] font-semibold text-[#c25f00]">বাজেটের ৭৪%</span>
        </div>
        <div className="mt-1 text-[14px] text-[#44574b]">৳ ১৮,৫৪০ / ২৫,০০০</div>
        <div className="mt-2.5 mb-3.5 h-2.5 rounded-md bg-[#e3ece6]">
          <div className="h-full rounded-md bg-[#0b8a45]" style={{ width: "74%" }} />
        </div>
        <div className="grid grid-cols-2 gap-2.5">

          <div className="rounded-[14px] bg-[#f7faf8] p-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#e3f4e9] text-[14px] font-bold text-[#0b8a45]">খ</div>
              <span className="text-[14px] font-semibold">খাবার</span>
            </div>
            <div className="mt-2 text-[18px] font-bold">৬,৮০০</div>
            <div className="mt-1.5 h-[5px] rounded-[3px] bg-[#e3ece6]">
              <div className="h-full rounded-[3px] bg-[#0b8a45]" style={{ width: "68%" }} />
            </div>
          </div>
          <div className="rounded-[14px] bg-[#f7faf8] p-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#fdeedd] text-[14px] font-bold text-[#c25f00]">ব</div>
              <span className="text-[14px] font-semibold">বিল ও রিচার্জ</span>
            </div>
            <div className="mt-2 text-[18px] font-bold">৫,২০০</div>
            <div className="mt-1.5 h-[5px] rounded-[3px] bg-[#e3ece6]">
              <div className="h-full rounded-[3px] bg-[#c25f00]" style={{ width: "52%" }} />
            </div>
          </div>
          <div className="rounded-[14px] bg-[#f7faf8] p-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#e2effa] text-[14px] font-bold text-[#1a6fb5]">য</div>
              <span className="text-[14px] font-semibold">যাতায়াত</span>
            </div>
            <div className="mt-2 text-[18px] font-bold">৩,৫৪০</div>
            <div className="mt-1.5 h-[5px] rounded-[3px] bg-[#e3ece6]">
              <div className="h-full rounded-[3px] bg-[#1a6fb5]" style={{ width: "35%" }} />
            </div>
          </div>
          <div className="rounded-[14px] bg-[#f7faf8] p-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#edf1ee] text-[14px] font-bold text-[#44574b]">+৫</div>
              <span className="text-[14px] font-semibold">আরও বিষয়</span>
            </div>
            <div className="mt-2 text-[18px] font-bold">৩,০০০</div>
            <div className="mt-1.5 h-[5px] rounded-[3px] bg-[#e3ece6]">
              <div className="h-full rounded-[3px] bg-[#9db3a5]" style={{ width: "30%" }} />
            </div>
          </div>
        </div>
        <div className="mt-3 text-center text-[14px] font-semibold text-[#0b8a45]">
          <Link href={ROUTES.expense} className="flex min-h-[76px] flex-1 flex-col items-center justify-center gap-1.5 rounded-[16px] border-0 bg-white px-1 text-[14px] font-semibold text-[#14291c] shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0b8a45" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 4v14M12 18l-5-5M12 18l5-5" />
            </svg>
         Bsbd</Link>'''সব বিষয় দেখুন ›</div>
      </div>

      <div className="mx-4 mt-[22px]">
        <div className="flex items-center justify-between">
          <span className="text-[18px] font-bold">লেনদেনের ইতিহাস</span>
          <span className="text-[14px] font-semibold text-[#0b8a45]">সব দেখুন</span>
        </div>
        <div className="mt-2.5 rounded-[16px] bg-white px-4 py-3 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[15px] font-semibold">বেতন (জমা)</span>
            <b className="text-[15px] text-[#0a6e38]">+৩০,০০০</b>
          </div>
          <div className="mt-0.5 text-[12px] text-[#44574b]">বিকাশ • ১৮ অক্টোবর ২০২৬, ১০:০০ AM</div>
        </div>
        <div className="mt-2.5 rounded-[16px] bg-white px-4 py-3 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[15px] font-semibold">দুপুরের খাবার (খরচ)</span>
            <b className="text-[15px] text-[#b3261e]">−২৫০</b>
          </div>
          <div className="mt-0.5 text-[12px] text-[#44574b]">খাবার • ১৮ অক্টোবর ২০২৬, ০১:৩০ PM</div>
        </div>
        <div className="mt-2.5 rounded-[16px] bg-white px-4 py-3 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[15px] font-semibold">নগদ-এ ট্রান্সফার</span>
            <b className="text-[15px] text-[#b3261e]">−৫,০০০</b>
          </div>
          <div className="mt-0.5 text-[12px] text-[#44574b]">বিকাশ • ১৭ অক্টোবর ২০২৬, ০৪:১০ PM</div>
        </div>
        <div className="mt-2.5 rounded-[16px] bg-white px-4 py-3 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[15px] font-semibold">টাকা উত্তোলন</span>
            <b className="text-[15px] text-[#b3261e]">−২,০০০</b>
          </div>
          <div className="mt-0.5 text-[12px] text-[#44574b]">নগদ • ১৫ অক্টোবর ২০২৬, ১১:২০ AM</div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}

