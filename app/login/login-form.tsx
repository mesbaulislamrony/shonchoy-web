import Link from 'next/link';
import { LinkButton } from '@/components/ui/LinkButton';
import { ROUTES } from '@/lib/routes';
import { Wallet } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { InputField } from '@/components/ui/InputField';

/** Login screen — pure presentational UI (no API / auth logic). */
export function LoginForm() {
  return (
    <>
      <header className="rounded-b-xl bg-emerald-700 px-4 pb-24 pt-4 text-white">
        <div className="flex items-center gap-3">
          <Wallet aria-hidden="true" />
          <h1 className="flex-1 text-lg font-bold">স্বাগতম</h1>
        </div>
        <p className="mt-3 font-normal">সঞ্চয়-এ আপনার অ্যাকাউন্টে লগইন করুন</p>
      </header>

      <Card className="-mt-12 mx-5">
        <form noValidate>
          <InputField
            className=""
            label="ইমেইল"
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            placeholder="name@example.com"
          />
          <InputField
            className="mt-4"
            label="পাসওয়ার্ড"
            type="password"
            name="password"
            autoComplete="current-password"
            placeholder="••••••••"
          />

          <div className="flex justify-end">
            <span className="pt-2 font-semibold text-emerald-700">পাসওয়ার্ড ভুলে গেছেন?</span>
          </div>
        </form>
        <div className="mt-4 flex flex-col items-center justify-center gap-3 pb-4">
          <LinkButton href={ROUTES.home}>
            লগইন করুন
          </LinkButton>
          <p className="px-4 text-center text-emerald-700">
            অ্যাকাউন্ট নেই?{' '}
            <Link href={ROUTES.signup} className="font-semibold">
              সাইন আপ করুন
            </Link>
          </p>
        </div>
      </Card>
    </>
  );
}
