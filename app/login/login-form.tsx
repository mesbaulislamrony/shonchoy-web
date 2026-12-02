import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import { AuthHeader } from '@/components/ui/AuthHeader';
import { Card } from '@/components/ui/Card';
import { Field } from '@/components/ui/Field';

/** Login screen — pure presentational UI (no API / auth logic). */
export function LoginForm() {
  return (
    <>
      <AuthHeader title="স্বাগতম" subtitle="সঞ্চয়-এ আপনার অ্যাকাউন্টে লগইন করুন" />

      <Card className="-mt-12 mx-5">
        <form noValidate>
          <Field
            className=""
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

          <div className="flex justify-end">
            <span className="pt-2 font-semibold text-emerald-700">পাসওয়ার্ড ভুলে গেছেন?</span>
          </div>
        </form>
        <div className="mt-4 flex flex-col items-center justify-center gap-3 pb-4">
          <Link
            href={ROUTES.home}
            className="w-full rounded-xl bg-emerald-700 px-4 py-3 text-center text-white font-semibold transition-colors hover:bg-emerald-600">
            লগইন করুন
          </Link>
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
