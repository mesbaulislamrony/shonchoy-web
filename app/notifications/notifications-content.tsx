type Notif = {
  title: string;
  time: string;
  body: string;
  isNew: boolean;
};

const NOTIFICATIONS: Notif[] = [
  {
    title: "বাজেট আপডেট",
    time: "১০ মিনিট আগে",
    body: "মাসের বাজেটের ৭৪% খরচ হয়েছে। বাকি আছে ৬,৪৬০ টাকা।",
    isNew: true,
  },
  {
    title: "ট্রান্সফার সফল",
    time: "২ ঘণ্টা আগে",
    body: "বিকাশ থেকে নগদ-এ ৫,০০০ টাকা পাঠানো হয়েছে।",
    isNew: true,
  },
  {
    title: "খরচ লেখার রিমাইন্ডার",
    time: "আজ, ৯:০০",
    body: "আজকের খরচ লিখে রাখুন, মাসের হিসাব ঠিক থাকবে।",
    isNew: false,
  },
  {
    title: "জমা সফল",
    time: "গতকাল, ১৪:০২",
    body: "বিকাশ থেকে ৬,০০০ টাকা জমা হয়েছে।",
    isNew: false,
  },
  {
    title: "পাসওয়ার্ড পরিবর্তন হয়েছে",
    time: "গতকাল, ১১:৩০",
    body: "আপনার পাসওয়ার্ড সফলভাবে বদলানো হয়েছে।",
    isNew: false,
  },
  {
    title: "নতুন মাসের বাজেট",
    time: "১ অক্টোবর",
    body: "এই মাসের বাজেট এখনো ঠিক করা হয়নি।",
    isNew: false,
  },
];

export function NotificationsContent() {
  return (
    <div className="relative mx-auto min-h-screen w-full max-w-[390px] overflow-hidden bg-[#f4f8f5] text-[#14291c]">
      <header className="rounded-b-[28px] bg-[linear-gradient(160deg,#0b8a45,#0a6e38)] px-5 pt-6 pb-[70px] text-white">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="পিছনে যান"
            className="flex h-11 w-11 items-center justify-center rounded-[14px] border-0 bg-white/[0.18]"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>
          <span className="flex-1 text-[20px] font-bold">নোটিফিকেশন</span>
          <button
            type="button"
            className="min-h-[44px] border-0 bg-transparent px-1 text-[14px] font-semibold text-white"
          >
            সব পড়া হয়েছে
          </button>
        </div>
        <div className="mt-3 text-[14px] opacity-95">
          ২টি নতুন নোটিফিকেশন আছে
        </div>
      </header>

      <div className="mx-4 -mt-[38px]">
        {NOTIFICATIONS.map((n) => (
          <div
            key={n.title + n.time}
            className="mt-[10px] rounded-[16px] px-4 py-[14px] shadow-[0_2px_12px_rgba(10,60,30,0.08)]"
            style={{ background: n.isNew ? "#f1faf4" : "#fff" }}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className="truncate text-[15px]"
                  style={{ fontWeight: n.isNew ? 700 : 600 }}
                >
                  {n.title}
                </span>
                {n.isNew && (
                  <span
                    aria-label="নতুন"
                    className="h-[10px] w-[10px] flex-none rounded-full bg-[#0b8a45]"
                  />
                )}
              </div>
              <span className="whitespace-nowrap text-[12px] text-[#5d6f64]">
                {n.time}
              </span>
            </div>
            <div className="mt-1 text-[13px] leading-[1.45] text-[#44574b]">
              {n.body}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
