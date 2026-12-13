import { Eye } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { InputField } from '@/components/ui/InputField';
import { ROUTES } from '@/lib/routes';
import { Header } from '@/components/ui/Header';

/** Change Password screen — pure presentational UI. */
export function ChangePasswordContent() {
  return (
    <>
      <Header
        title="পাসওয়ার্ড পরিবর্তন"
        subtitle="নিরাপত্তার জন্য নতুন পাসওয়ার্ড বেছে নিন"
        backHref={ROUTES.profile}
      />
      <div className="-mt-12 mx-5">
        <Card className="">
          <InputField
            className="mt-[6px]"
            label="বর্তমান পাসওয়ার্ড"
            type="password"
            name="currentPassword"
            autoComplete="current-password"
            defaultValue="••••••••"
          />
          <div className="mt-[6px] flex justify-end">
            <span className="py-2 text-xs font-semibold text-emerald-700">পাসওয়ার্ড ভুলে গেছেন?</span>
          </div>
        </Card>

        <Card className="mt-4">
          <InputField
            className="mt-[14px]"
            label="নতুন পাসওয়ার্ড"
            type="password"
            name="newPassword"
            autoComplete="new-password"
            defaultValue="••••••••••"
          />
          <InputField
            className="mt-[14px]"
            label="নতুন পাসওয়ার্ড আবার দিন"
            type="password"
            name="confirmPassword"
            autoComplete="new-password"
            defaultValue="••••••••••"
          />
        </Card>

        <Card className="mt-4">
          <div className="mb-1 text-sm font-semibold">পাসওয়ার্ডে যা থাকতে হবে</div>
          <div className="flex items-center gap-3 py-[5px] text-sm text-slate-700">
            <Eye />
            কমপক্ষে ৬টি অক্ষর
          </div>
          <div className="flex items-center gap-3 py-[5px] text-sm text-slate-700">
            <Eye />
            নতুন ও আবার দেওয়া পাসওয়ার্ড মিলতে হবে
          </div>
          <div className="flex items-center gap-3 py-[5px] text-sm text-slate-700">
            <Eye />
            বর্তমান পাসওয়ার্ড থেকে আলাদা হতে হবে
          </div>
        </Card>

        <div className="mt-4">
          <Button type="button">
            পাসওয়ার্ড পরিবর্তন করুন
          </Button>
        </div>
      </div>
    </>
  );
}
