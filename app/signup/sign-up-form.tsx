import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { AuthHeader } from "@/components/ui/AuthHeader";
import { Card } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { PasswordField } from "@/components/ui/PasswordField";

/** Sign Up screen — pure presentational UI (no API / auth logic). */
export function SignUpForm() {
  return (
    <div className="mx-auto min-h-screen w-full max-w-[390px] bg-[#f4f8f5] text-[#14291c]">
      <AuthHeader
        title="অ্যাকাউন্ট খুলুন"
        subtitle="নাম, ইমেইল আর পাসওয়ার্ড দিন"
      />

      <Card className="-mt-12 mx-5">
        <form noValidate>
          <Field
            className="mt-1.5"
            label="আপনার নাম"
            type="text"
            name="name"
            autoComplete="name"
            placeholder="যেমন: রাফি আহমেদ"
          />
          <Field
            className="mt-4"
            label="ইমেইল"
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            placeholder="name@example.com"
          />
          <PasswordField
            className="mt-4"
            label="পাসওয়ার্ড"
            name="password"
            autoComplete="new-password"
            placeholder="••••••••"
          />
          <p className="mt-2 text-[12px] text-[#5d6f64]">কমপক্ষে ৬টি অক্ষর দিন</p>
        </form>

        <div className="mt-5 flex flex-col items-center justify-center gap-3 pb-[18px]">
          <Link
            href={ROUTES.home}
            className="w-full rounded-[14px] bg-[#0b8a45] px-[18px] py-[14px] text-center text-[16px] font-[600] text-white transition-colors hover:bg-[#0a6e38]"
          >
            সাইন আপ করুন
          </Link>

          <p className="px-5 text-center text-[15px] text-[#44574b]">
            অ্যাকাউন্ট আছে? <Link href={ROUTES.login} className="font-bold text-[#0b8a45]">লগইন করুন</Link>
          </p>
        </div>
      </Card>
    </div>
  );
}
