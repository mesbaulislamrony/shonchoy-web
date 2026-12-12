import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import { Wallet } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Field } from '@/components/ui/Field';
import { PasswordField } from '@/components/ui/PasswordField';

/** Sign Up screen — pure presentational UI (no API / auth logic). */
export function SignUpForm() {
  return (
    <>
      <header className="rounded-b-xl bg-emerald-700 px-4 pb-24 pt-4 text-white">
        <div className="flex items-center gap-3">
          <Wallet aria-hidden="true" />
          <h1 className="flex-1 text-lg font-bold">অ্যাকাউন্ট খুলুন</h1>
        </div>
        <p className="mt-3 font-normal">নাম, ইমেইল আর পাসওয়ার্ড দিন</p>
      </header>

      <Card className="-mt-12 mx-5">
        <form noValidate>
          <Field
            className=""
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
          <p className="mt-2 text-xs">কমপক্ষে ৬টি অক্ষর দিন</p>
        </form>

        <div className="mt-4 flex flex-col items-center justify-center gap-3 pb-4">
          <Link
            href={ROUTES.home}
            className="w-full rounded-xl bg-emerald-700 px-4 py-3 text-center text-white font-semibold transition-colors hover:bg-emerald-600">
            সাইন আপ করুন
          </Link>

          <p className="px-4 text-center text-emerald-700">
            অ্যাকাউন্ট আছে?{' '}
            <Link href={ROUTES.login} className="font-semibold">
              লগইন করুন
            </Link>
          </p>
        </div>
      </Card>
    </>
  );
}
