import { ROUTES } from '@/lib/routes';
import Link from 'next/link';
import { LinkButton } from '@/components/ui/LinkButton';
import { Header } from '@/components/ui/Header';

/** Wallets screen — pure presentational UI (no API / data logic). */
export function WalletsContent() {
  const wallets = [
    {
      name: 'বিকাশ',
      last4: '০১৩৪',
      balance: '২৮,৪০০',
      letter: 'ব',
      tone: 'bg-rose-100 text-rose-700',
      principal: true,
    },
    {
      name: 'নগদ',
      last4: '২৪৬৭',
      balance: '১৯,২৫০',
      letter: 'ন',
      tone: 'bg-orange-100 text-orange-700',
      principal: false,
    },
    {
      name: 'রকেট',
      last4: '৭৮৯০',
      balance: '৯,৩০০',
      letter: 'র',
      tone: 'bg-violet-100 text-violet-700',
      principal: false,
    },
    {
      name: 'ব্যাংক অ্যাকাউন্ট',
      last4: '৪৫২১',
      balance: '৬,৫০০',
      letter: 'ব',
      tone: 'bg-sky-100 text-sky-700',
      principal: false,
    },
  ];

  return (
    <>
      <Header title="আমার ওয়ালেট" subtitle="৬৩,৪৫০ টাকা" />
      <div className="-mt-12 mx-5">
        {wallets.map((w) => (
          <div key={w.name} className="mt-3 flex items-center gap-3 rounded-xl bg-white px-4 py-[14px] shadow-md">
            <div className={`flex h-12 w-12 items-center justify-center rounded-full text-lg font-semibold ${w.tone}`}>{w.letter}</div>
            <div className="flex-1">
              <div className="font-semibold">
                {w.name}
                {w.principal && <span className="ml-2 rounded-xl bg-emerald-100 px-2 py-[1px] text-xs font-semibold text-emerald-700">প্রধান</span>}
              </div>
              <div className="text-xs">•••• {w.last4}</div>
            </div>
            <div className="text-right">
              <div className="text-xs">ব্যালেন্স</div>
              <b className="text-lg">{w.balance}</b>
            </div>
            <Link href={ROUTES.walletEdit} aria-label="আরও অপশন" className="flex h-11 w-9 items-center justify-center border-0 bg-transparent text-lg">
              ⋮
            </Link>
          </div>
        ))}

        <LinkButton href={ROUTES.walletCreate}>+ নতুন ওয়ালেট যোগ করুন</LinkButton>
      </div>
    </>
  );
}
