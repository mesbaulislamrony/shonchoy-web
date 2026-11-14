import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { AuthHeader } from "@/components/ui/AuthHeader";
import { Card } from "@/components/ui/card";
import { Field } from "@/components/ui/field";

/** Login screen — pure presentational UI (no API / auth logic). */
export function LoginForm() {
  return (
    <div className="mx-auto min-h-screen w-full max-w-[390px] bg-[#f4f8f5] text-[#14291c]">
      <AuthHeader
        title="স্বাগতম"
        subtitle="সঞ্চয়-এ আপনার অ্যাকাউন্টে লগইন করুন"
      />

      <Card className="-mt-12 mx-5">
        <form noValidate>
          <Field
            className="mt-1.5"
            label="ইমেইল"
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            placeholder="name@example.com"
          />
          <Field
            className="mt-4"
            label="পাসওয়ার্ড"
            type="password"
            name="password"
            autoComplete="current-password"
            placeholder="••••••••"
          />

          <div className="mt-1 flex justify-end">
            <span className="p-2 text-[14px] font-semibold text-[#0b8a45]">
              পাসওয়ার্ড ভুলে গেছেন?
            </span>
          </div>
        </form>
        <div className="mt-5 flex flex-col items-center justify-center gap-3 pb-[18px]">
          <Link
            href={ROUTES.home}
            className="w-full rounded-[14px] bg-[#0b8a45] px-[18px] py-[14px] text-center text-[16px] font-[600] text-white transition-colors hover:bg-[#0a6e38]"
          >
            লগইন করুন
          </Link>
          <p className="px-5 text-center text-[15px] text-[#44574b]">
            অ্যাকাউন্ট নেই? <Link href={ROUTES.signup} className="font-bold text-[#0b8a45]">সাইন আপ করুন</Link>
          </p>
        </div>
      </Card>
    </div>
  );
}
