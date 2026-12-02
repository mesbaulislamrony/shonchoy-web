import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import { AuthHeader } from '@/components/ui/AuthHeader';
import { Card } from '@/components/ui/Card';
import { Field } from '@/components/ui/Field';
import { PasswordField } from '@/components/ui/PasswordField';

/** Sign Up screen — pure presentational UI (no API / auth logic). */
export function SignUpForm() {
  return (
    <>
      <AuthHeader title="অ্যাকাউন্ট খুলুন" subtitle="নাম, ইমেইল আর পাসওয়ার্ড দিন" />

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
