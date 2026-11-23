import Link from 'next/link';
import { ArrowRightLeft, ArrowUpToLine, ChevronRight } from 'lucide-react';
import { ROUTES } from '@/lib/routes';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { LetterIcon } from '@/components/ui/LetterIcon';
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

      <div className="-mt-10 px-4">
        <Card>
          <h2 className="text-base font-bold">আজকের হিসাব</h2>
          <div className="mt-4 flex">
            <div className="flex-1"><div className="text-sm font-normal text-slate-600">আয়</div><div className="text-xl font-bold text-emerald-700">+৩০,০০০</div></div>
            <div className="flex-1 border-l border-slate-300 px-4"><div className="text-sm font-normal text-slate-600">খরচ</div><div className="text-xl font-bold text-red-600">−২৫০</div></div>
            <div className="flex-1 border-l border-slate-300 px-4"><div className="text-sm font-normal text-slate-600">সঞ্চয়</div><div className="text-xl font-bold text-red-600">২৯,৪৬০</div></div>
          </div>
        </Card>
      </div>

      <div className="mt-4 flex gap-3 px-4">
        <Link href={ROUTES.deposit} className="flex h-16 flex-1 flex-col items-center justify-center gap-2 rounded-2xl bg-white text-sm font-semibold text-slate-900 shadow-sm"><ArrowUpToLine /> টাকা জমা</Link>
        <Link href={ROUTES.deposit} className="flex h-16 flex-1 flex-col items-center justify-center gap-2 rounded-2xl bg-white text-sm font-semibold text-slate-900 shadow-sm"><ArrowUpToLine /> টাকা তুলুন</Link>
        <Link href={ROUTES.transfer} className="flex h-16 flex-1 flex-col items-center justify-center gap-2 rounded-2xl bg-white text-sm font-semibold text-slate-900 shadow-sm"><ArrowRightLeft /> ট্রান্সফার</Link>
      </div>

      <div className="mt-4 px-4">
        <Card>
          <div className="flex items-center justify-between"><h2 className="text-base font-bold">এই মাসের খরচ</h2><span className="rounded-full bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-700">বাজেটের ৭৪%</span></div>
          <div className="mt-4 text-sm font-normal text-slate-600">৳ ১৮,৫৪০ / ২৫,০০০</div>
          <div className="mt-4"><ProgressBar percent={74} /></div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {categories.map((category) => (
              <div key={category.name} className="rounded-xl bg-slate-50 p-3">
                <div className="flex items-center gap-2"><LetterIcon letter={category.letter} tone={category.tone} /><span className="text-sm font-semibold">{category.name}</span></div>
                <div className="mt-4 text-base font-bold">{category.amount}</div>
                <div className="mt-4"><ProgressBar percent={category.progress} /></div>
              </div>
            ))}
          </div>
          <Link href={ROUTES.expense} className="mt-4 flex h-12 items-center justify-center gap-2 text-sm font-semibold text-emerald-700">সব বিষয় দেখুন <ChevronRight /></Link>
        </Card>
      </div>

      <section aria-labelledby="recent-transactions" className="mt-4 px-4">
        <div className="mb-2 flex items-center justify-between"><h2 id="recent-transactions" className="text-base font-bold">লেনদেনের ইতিহাস</h2><span className="text-sm font-semibold text-emerald-700">সব দেখুন</span></div>
        <div className="flex flex-col gap-2">
          {transactions.map((transaction) => (
            <article key={transaction.title} className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between gap-2"><span className="text-base font-semibold">{transaction.title}</span><strong className={transaction.positive ? 'text-base font-bold text-emerald-700' : 'text-base font-bold text-red-600'}>{transaction.amount}</strong></div>
              <div className="mt-4 text-xs font-normal text-slate-600">{transaction.details}</div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
