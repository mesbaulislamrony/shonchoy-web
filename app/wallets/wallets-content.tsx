import { ROUTES } from '@/lib/routes';
import Link from 'next/link';
import { Header } from '@/components/ui/Header';

/** Wallets screen — pure presentational UI (no API / data logic). */
export function WalletsContent() {
  const wallets = [
    {
      name: 'বিকাশ',
      last4: '০১৩৪',
      balance: '২৮,৪০০',
      letter: 'ব',
      boxBg: '#fde7ee',
      boxColor: '#d12053',
      principal: true,
    },
    {
      name: 'নগদ',
      last4: '২৪৬৭',
      balance: '১৯,২৫০',
      letter: 'ন',
      boxBg: '#fdeedd',
      boxColor: '#c25f00',
      principal: false,
    },
    {
      name: 'রকেট',
      last4: '৭৮৯০',
      balance: '৯,৩০০',
      letter: 'র',
      boxBg: '#efe6f8',
      boxColor: '#7a4bb0',
      principal: false,
    },
    {
      name: 'ব্যাংক অ্যাকাউন্ট',
      last4: '৪৫২১',
      balance: '৬,৫০০',
      letter: 'ব',
      boxBg: '#e2effa',
      boxColor: '#1a6fb5',
      principal: false,
    },
  ];

  return (
    <>
      <Header title="আমার ওয়ালেট" subtitle="৬৩,৪৫০ টাকা" />
      <div className="-mt-12 mx-5">
        {wallets.map((w) => (
          <div
            key={w.name}
            className="mt-3 flex items-center gap-3 rounded-xl bg-white px-4 py-[14px] shadow-[0_2px_12px_rgba(10,60,30,0.08)]">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold"
              style={{ background: w.boxBg, color: w.boxColor }}>
              {w.letter}
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold">
                {w.name}
                {w.principal && (
                  <span className="ml-2 rounded-xl bg-emerald-100 px-2 py-[1px] text-xs font-semibold text-emerald-700">
                    প্রধান
                  </span>
                )}
              </div>
              <div className="text-xs text-slate-600">•••• {w.last4}</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-600">ব্যালেন্স</div>
              <b className="text-lg">{w.balance}</b>
            </div>
            <Link
              href={ROUTES.walletEdit}
              aria-label="আরও অপশন"
              className="flex h-11 w-9 items-center justify-center border-0 bg-transparent text-lg text-slate-600">
              ⋮
            </Link>
          </div>
        ))}

        <div className="mt-4 flex">
          <Link
            href={ROUTES.walletCreate}
            className="w-full rounded-xl bg-emerald-700 px-4 py-3 text-center text-white font-semibold transition-colors hover:bg-emerald-600">
            + নতুন ওয়ালেট যোগ করুন
          </Link>
        </div>
      </div>
    </>
  );
}
