import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import { Bell, ArrowUpToLine, ArrowRightLeft, ChevronRight } from 'lucide-react';

const categories = [
  { letter: 'খ', name: 'খাবার', amount: '৬,৮০০', letterClass: 'bg-[#e3f4e9] text-[#0b8a45]', progressClass: 'w-[68%] bg-[#0b8a45]' },
  { letter: 'ব', name: 'বিল ও রিচার্জ', amount: '৫,২০০', letterClass: 'bg-[#fdeedd] text-[#a85200]', progressClass: 'w-[52%] bg-[#a85200]' },
  { letter: 'য', name: 'যাতায়াত', amount: '৩,৫৪০', letterClass: 'bg-[#e2effa] text-[#1a6fb5]', progressClass: 'w-[35%] bg-[#1a6fb5]' },
  { letter: '+৫', name: 'আরও ৫টি বিষয়', amount: '৩,০০০', letterClass: 'bg-[#e3f4e9] text-[#44574b]', progressClass: 'w-[30%] bg-[#44574b]' },
];

const transactions = [
  { title: 'বেতন (জমা)', amount: '+৩০,০০০', details: 'বিকাশ • ১৮ অক্টোবর ২০২৬, ১০:০০ AM', amountClass: 'text-[#0a6e38]' },
  { title: 'দুপুরের খাবার (খরচ)', amount: '−২৫০', details: 'খাবার • ১৮ অক্টোবর ২০২৬, ০১:৩০ PM', amountClass: 'text-[#b3261e]' },
  { title: 'নগদ-এ ট্রান্সফার', amount: '−৫,০০০', details: 'বিকাশ • ১৭ অক্টোবর ২০২৬, ০৪:১০ PM', amountClass: 'text-[#b3261e]' },
  { title: 'টাকা উত্তোলন', amount: '−২,০০০', details: 'নগদ • ১৫ অক্টোবর ২০২৬, ১১:২০ AM', amountClass: 'text-[#b3261e]' },
];

/** Home screen — overview, quick actions, budget, and recent transactions. */
export function HomeContent() {
  return (
    <>
      <header className="rounded-b-3xl bg-[linear-gradient(160deg,#0b8a45,#0a6e38)] px-5 pt-6 pb-24 text-white">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-sm font-medium opacity-95">মোট ব্যালেন্স</div>
            <div className="text-4xl font-bold leading-tight">৬৩,৪৫০ টাকা</div>
          </div>
          <Link
            href={ROUTES.notifications}
            aria-label="নোটিফিকেশন"
            className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-white/20">
            <Bell />
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full border-2 border-emerald-700 bg-amber-300" />
          </Link>
        </div>
      </header>

      <section
        aria-labelledby="today-summary"
        className="mx-4 -mt-16 rounded-2xl bg-white p-4 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <h2 id="today-summary" className="mb-3 text-lg font-bold">আজকের হিসাব</h2>
        <div className="flex">
          <div className="flex-1">
            <div className="text-sm text-[#44574b]">আয়</div>
            <div className="mt-1 text-xl font-bold text-[#0a6e38]">+৩০,০০০</div>
          </div>
          <div className="flex-1 border-l border-[#e8efea] pl-4">
            <div className="text-sm text-[#44574b]">খরচ</div>
            <div className="mt-1 text-xl font-bold text-[#b3261e]">−২৫০</div>
          </div>
        </div>
      </section>

      <div className="mx-4 mt-4 flex gap-3">
        <Link
          href={ROUTES.deposit}
          className="flex min-h-20 flex-1 flex-col items-center justify-center gap-2 rounded-2xl bg-white px-2 text-sm font-semibold text-[#14291c] shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
          <ArrowUpToLine />
          টাকা জমা দিন
        </Link>
        <Link
          href={ROUTES.transfer}
          className="flex min-h-20 flex-1 flex-col items-center justify-center gap-2 rounded-2xl bg-white px-2 text-sm font-semibold text-[#14291c] shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
          <ArrowRightLeft />
          ট্রান্সফার
        </Link>
      </div>

      <section
        aria-labelledby="monthly-expenses"
        className="mx-4 mt-5 rounded-2xl bg-white p-4 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
        <div className="flex items-center justify-between">
          <h2 id="monthly-expenses" className="text-lg font-bold">এই মাসের খরচ</h2>
          <span className="rounded-lg bg-[#fdeedd] px-2.5 py-1 text-xs font-semibold text-[#a85200]">
            বাজেটের ৭৪%
          </span>
        </div>
        <div className="mt-1 text-sm text-[#44574b]">৳ ১৮,৫৪০ / ২৫,০০০</div>
        <div className="mb-4 mt-3 h-2.5 rounded-md bg-[#e3ece6]">
          <div className="h-full w-[74%] rounded-md bg-[#0b8a45]" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {categories.map((category) => (
            <div key={category.name} className="rounded-xl bg-slate-50 p-3">
              <div className="flex items-center gap-2">
                <div className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold ${category.letterClass}`}>
                  {category.letter}
                </div>
                <span className="text-sm font-semibold">{category.name}</span>
              </div>
              <div className="mt-2 text-lg font-bold">{category.amount}</div>
              <div className="mt-2 h-1 rounded bg-slate-200">
                <div className={`h-full rounded ${category.progressClass}`} />
              </div>
            </div>
          ))}
        </div>
        <Link
          href={ROUTES.expense}
          className="mt-4 flex min-h-11 items-center justify-center gap-1 text-sm font-semibold text-[#0b8a45]">
          সব বিষয় দেখুন
          <ChevronRight />
        </Link>
      </section>

      <section aria-labelledby="recent-transactions" className="mx-4 mt-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 id="recent-transactions" className="text-lg font-bold">লেনদেনের ইতিহাস</h2>
          <span className="text-sm font-semibold text-[#0b8a45]">সব দেখুন</span>
        </div>
        <div className="space-y-2.5">
          {transactions.map((transaction) => (
            <article
              key={transaction.title}
              className="rounded-2xl bg-white px-4 py-3 shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-base font-semibold">{transaction.title}</span>
                <strong className={`text-base font-bold ${transaction.amountClass}`}>
                  {transaction.amount}
                </strong>
              </div>
              <div className="mt-1 text-xs text-[#44574b]">{transaction.details}</div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
