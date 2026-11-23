import { Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/Card';
import { Field } from '@/components/ui/field';

/** Change Password screen — pure presentational UI. */
export function ChangePasswordContent() {
  return (
    <>
      <header className="rounded-b-[28px] bg-[linear-gradient(160deg,#0b8a45,#0a6e38)] px-5 pt-6 pb-[70px] text-white">
        <div className="flex items-center gap-3">
          <BackLink href={ROUTES.profile}>
          <span className="text-[20px] font-bold">পাসওয়ার্ড পরিবর্তন</span>
        </div>
        <div className="mt-[14px] text-[14px] opacity-95">নিরাপত্তার জন্য নতুন পাসওয়ার্ড বেছে নিন</div>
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
          <span className="py-2 text-[13px] font-semibold text-[#0b8a45]">পাসওয়ার্ড ভুলে গেছেন?</span>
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
          <Eye />
          কমপক্ষে ৬টি অক্ষর
        </div>
        <div className="flex items-center gap-[10px] py-[5px] text-[14px] text-[#14291c]">
          <Eye />
          নতুন ও আবার দেওয়া পাসওয়ার্ড মিলতে হবে
        </div>
        <div className="flex items-center gap-[10px] py-[5px] text-[14px] text-[#14291c]">
          <Eye />
          বর্তমান পাসওয়ার্ড থেকে আলাদা হতে হবে
        </div>
      </Card>

      <div className="px-4 pb-5 pt-3 bg-[linear-gradient(to_top,#f4f8f5_70%,rgba(244,248,245,0))]">
        <Button type="button" size="lg" fullWidth>
          পাসওয়ার্ড পরিবর্তন করুন
        </Button>
      </div>
    </>
  );
}
