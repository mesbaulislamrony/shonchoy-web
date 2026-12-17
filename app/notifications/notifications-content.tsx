import { BackLink } from '@/components/ui/BackLink';
import { ROUTES } from '@/lib/routes';
import Section from '../section-layout';

type Notif = {
  title: string;
  time: string;
  body: string;
  isNew: boolean;
};

const NOTIFICATIONS: Notif[] = [
  {
    title: 'বাজেট আপডেট',
    time: '১০ মিনিট আগে',
    body: 'মাসের বাজেটের ৭৪% খরচ হয়েছে। বাকি আছে ৬,৪৬০ টাকা।',
    isNew: true,
  },
  {
    title: 'ট্রান্সফার সফল',
    time: '২ ঘণ্টা আগে',
    body: 'বিকাশ থেকে নগদ-এ ৫,০০০ টাকা পাঠানো হয়েছে।',
    isNew: true,
  },
  {
    title: 'খরচ লেখার রিমাইন্ডার',
    time: 'আজ, ৯:০০',
    body: 'আজকের খরচ লিখে রাখুন, মাসের হিসাব ঠিক থাকবে।',
    isNew: false,
  },
  {
    title: 'জমা সফল',
    time: 'গতকাল, ১৪:০২',
    body: 'বিকাশ থেকে ৬,০০০ টাকা জমা হয়েছে।',
    isNew: false,
  },
  {
    title: 'পাসওয়ার্ড পরিবর্তন হয়েছে',
    time: 'গতকাল, ১১:৩০',
    body: 'আপনার পাসওয়ার্ড সফলভাবে বদলানো হয়েছে।',
    isNew: false,
  },
  {
    title: 'নতুন মাসের বাজেট',
    time: '১ অক্টোবর',
    body: 'এই মাসের বাজেট এখনো ঠিক করা হয়নি।',
    isNew: false,
  },
];

export function NotificationsContent() {
  return (
    <>
      <header className="rounded-xl bg-emerald-700 px-4 pt-4 pb-4 text-white">
        <div className="flex items-center gap-3">
          <BackLink href={ROUTES.home} />
          <span className="flex-1 text-lg font-semibold">নোটিফিকেশন</span>
          <button type="button" className="h-12 px-2 font-semibold text-white">
            সব পড়া হয়েছে
          </button>
        </div>
        <div className="mt-3">২টি নতুন নোটিফিকেশন আছে</div>
      </header>

      <Section>
        {NOTIFICATIONS.map((n) => (
          <div key={n.title + n.time} className={`mt-2 rounded-xl px-4 py-4 shadow-md ${n.isNew ? 'bg-emerald-50' : 'bg-white'}`}>
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className={`truncate ${n.isNew ? 'font-semibold' : ''}`}>{n.title}</span>
                {n.isNew && <span aria-label="নতুন" className="size-2 flex-none rounded-full bg-emerald-700" />}
              </div>
              <span className="whitespace-nowrap text-xs">{n.time}</span>
            </div>
            <div className="mt-1 text-xs">{n.body}</div>
          </div>
        ))}
      </Section>
    </>
  );
}
