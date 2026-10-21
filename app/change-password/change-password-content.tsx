import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field } from "@/components/ui/field";

/** Change Password screen — pure presentational UI. */
export function ChangePasswordContent() {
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
          <span className="text-[20px] font-bold">পাসওয়ার্ড পরিবর্তন</span>
        </div>
        <div className="mt-[14px] text-[14px] opacity-95">
          নিরাপত্তার জন্য নতুন পাসওয়ার্ড বেছে নিন
        </div>
      </header>

      <Card className="-mt-10 mx-4 !px-4 !pt-3 !pb-4">
        <Field
          className="mt-[6px]"
          label="বর্তমান পাসওয়ার্ড"
          type="password"
          name="currentPassword"
          autoComplete="current-password"
          defaultValue="••••••••"
        />
        <div className="mt-[6px] flex justify-end">
          <span className="py-2 text-[13px] font-semibold text-[#0b8a45]">
            পাসওয়ার্ড ভুলে গেছেন?
          </span>
        </div>
      </Card>

      <Card className="mt-4 mx-4 !px-4 !pt-1.5 !pb-4">
        <Field
          className="mt-[14px]"
          label="নতুন পাসওয়ার্ড"
          type="password"
          name="newPassword"
          autoComplete="new-password"
          defaultValue="••••••••••"
        />
        <Field
          className="mt-[14px]"
          label="নতুন পাসওয়ার্ড আবার দিন"
          type="password"
          name="confirmPassword"
          autoComplete="new-password"
          defaultValue="••••••••••"
        />
      </Card>

      <Card className="mt-4 mx-4 !px-4 !pt-3 !pb-4">
        <div className="mb-1 text-[14px] font-semibold">পাসওয়ার্ডে যা থাকতে হবে</div>
        <div className="flex items-center gap-[10px] py-[5px] text-[14px] text-[#14291c]">
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="11" fill="#0b8a45" />
            <path
              d="M7 12.5l3.2 3.2L17 9"
              fill="none"
              stroke="#fff"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          কমপক্ষে ৬টি অক্ষর
        </div>
        <div className="flex items-center gap-[10px] py-[5px] text-[14px] text-[#14291c]">
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="11" fill="#0b8a45" />
            <path
              d="M7 12.5l3.2 3.2L17 9"
              fill="none"
              stroke="#fff"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          নতুন ও আবার দেওয়া পাসওয়ার্ড মিলতে হবে
        </div>
        <div className="flex items-center gap-[10px] py-[5px] text-[14px] text-[#14291c]">
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="11" fill="#0b8a45" />
            <path
              d="M7 12.5l3.2 3.2L17 9"
              fill="none"
              stroke="#fff"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          বর্তমান পাসওয়ার্ড থেকে আলাদা হতে হবে
        </div>
      </Card>

      <div className="absolute bottom-0 left-0 right-0 px-4 pb-5 pt-3 bg-[linear-gradient(to_top,#f4f8f5_70%,rgba(244,248,245,0))]">
        <Button type="button" size="lg" fullWidth>
          পাসওয়ার্ড পরিবর্তন করুন
        </Button>
      </div>
    </div>
  );
}
