import Link from "next/link";
import { AuthHeader } from "@/components/auth-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field } from "@/components/ui/field";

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
          <Field
            className="mt-4"
            label="পাসওয়ার্ড"
            type="password"
            name="password"
            autoComplete="new-password"
            placeholder="••••••••"
          />
          <p className="mt-2 text-[12px] text-[#5d6f64]">কমপক্ষে ৬টি অক্ষর দিন</p>

          <Button type="button" size="lg" fullWidth className="mt-[22px]">
            সাইন আপ করুন
          </Button>
        </form>
      </Card>

      <p className="mt-[22px] mb-8 px-5 text-center text-[15px] text-[#44574b]">
        আগে থেকেই অ্যাকাউন্ট আছে?{" "}
        <Link href="/login" className="font-bold text-[#0b8a45]">
          লগইন করুন
        </Link>
      </p>
    </div>
  );
}
