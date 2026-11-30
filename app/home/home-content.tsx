import Link from 'next/link';
import { ArrowRightLeft, ArrowUpToLine, ChevronRight } from 'lucide-react';
import { ROUTES } from '@/lib/routes';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';

const categories = [
  { letter: 'খ', name: 'খাবার', amount: '৬,৮০০', tone: 'emerald' as const, progress: 68 },
  { letter: 'ব', name: 'বিল ও রিচার্জ', amount: '৫,২০০', tone: 'orange' as const, progress: 52 },
  { letter: 'য', name: 'যাতায়াত', amount: '৩,৫৪০', tone: 'sky' as const, progress: 35 },
  { letter: '+৫', name: 'আরও ৫টি বিষয়', amount: '৩,০০০', tone: 'slate' as const, progress: 30 },
];

const transactions = [
  { title: 'বেতন (জমা)', amount: '+৩০,০০০', details: 'বিকাশ • ১৮ অক্টোবর ২০২৬, ১০:০০ AM', positive: true },
  { title: 'দুপুরের খাবার (খরচ)', amount: '−২৫০', details: 'খাবার • ১৮ অক্টোবর ২০২৬, ০১:৩০ PM', positive: false },
  { title: 'নগদ-এ ট্রান্সফার', amount: '−৫,০০০', details: 'বিকাশ • ১৭ অক্টোবর ২০২৬, ০৪:১০ PM', positive: false },
  { title: 'টাকা উত্তোলন', amount: '−২,০০০', details: 'নগদ • ১৫ অক্টোবর ২০২৬, ১১:২০ AM', positive: false },
];

export function HomeContent() {
  return (
    <>
      <Header title="মোট ব্যালেন্স" subtitle="৬৩,৪৫০ টাকা" />
      <div className="-mt-12 mx-5">
        <Card>
          <h2 className="font-semibold">আজকের হিসাব</h2>
          <div className="mt-4 flex text-center items-center justify-between gap-3">
            <div className="">
              <div className="">আয়</div>
              <div className="text-sm font-semibold text-emerald-700">৩০,০০০</div>
            </div>
            <div className="">
              <div className="">খরচ</div>
              <div className="text-sm font-semibold text-red-600">২৫০</div>
            </div>
            <div className="">
              <div className="">সঞ্চয়</div>
              <div className="text-sm font-semibold text-red-600">২৯,৪৬০</div>
            </div>
          </div>
        </Card>

        <div className="mt-4 flex gap-3">
          <Link
            href={ROUTES.deposit}
            className="flex h-16 flex-1 flex-col items-center justify-center gap-3 rounded-xl bg-white shadow-sm">
            <ArrowUpToLine /> টাকা জমা
          </Link>
          <Link
            href={ROUTES.deposit}
            className="flex h-16 flex-1 flex-col items-center justify-center gap-3 rounded-xl bg-white shadow-sm">
            <ArrowUpToLine /> টাকা তুলুন
          </Link>
          <Link
            href={ROUTES.transfer}
            className="flex h-16 flex-1 flex-col items-center justify-center gap-3 rounded-xl bg-white shadow-sm">
            <ArrowRightLeft /> ট্রান্সফার
          </Link>
        </div>

        <div className="mt-4">
          <Card>
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">এই মাসের খরচ</h2>
              <span className="rounded-xl bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-700">
                বাজেটের ৭৪%
              </span>
            </div>
            <div className="mt-1">৳ ১৮,৫৪০ / ২৫,০০০</div>
            <div className="mt-2">
              <ProgressBar percent={74} />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {categories.map((category) => (
                <div key={category.name} className="rounded-xl">
                  <div className="font-semibold">{category.name}</div>
                  <div className="">{category.amount}</div>
                  <div className="mt-1">
                    <ProgressBar percent={category.progress} />
                  </div>
                </div>
              ))}
            </div>
            <Link
              href={ROUTES.expense}
              className="mt-4 flex h-12 items-center justify-center gap-3 font-semibold text-emerald-700">
              সব বিষয় দেখুন <ChevronRight />
            </Link>
          </Card>
        </div>

        <section aria-labelledby="recent-transactions" className="mt-4">
          <div className="mb-2 flex items-center justify-between">
            <h2 id="recent-transactions" className="font-semibold">
              লেনদেনের ইতিহাস
            </h2>
            <span className="font-semibold text-emerald-700">সব দেখুন</span>
          </div>
          <div className="flex flex-col gap-3">
            {transactions.map((transaction) => (
              <article key={transaction.title} className="rounded-xl bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-semibold">{transaction.title}</span>
                  <strong
                    className={transaction.positive ? 'font-semibold text-emerald-700' : 'font-semibold text-red-600'}>
                    {transaction.amount}
                  </strong>
                </div>
                <div className="mt-1 text-xs">{transaction.details}</div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
