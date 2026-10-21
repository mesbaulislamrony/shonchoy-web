/** Wallets screen — pure presentational UI (no API / data logic). */
export function WalletsContent() {
  const wallets = [
    { name: "বিকাশ", last4: "০১৩৪", balance: "২৮,৪০০", letter: "ব", boxBg: "#fde7ee", boxColor: "#d12053", principal: true },
    { name: "নগদ", last4: "২৪৬৭", balance: "১৯,২৫০", letter: "ন", boxBg: "#fdeedd", boxColor: "#c25f00", principal: false },
    { name: "রকেট", last4: "৭৮৯০", balance: "৯,৩০০", letter: "র", boxBg: "#efe6f8", boxColor: "#7a4bb0", principal: false },
    { name: "ব্যাংক অ্যাকাউন্ট", last4: "৪৫২১", balance: "৬,৫০০", letter: "ব", boxBg: "#e2effa", boxColor: "#1a6fb5", principal: false },
  ];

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
          <span className="text-[20px] font-bold">আমার ওয়ালেট</span>
        </div>
        <div className="mt-[14px] text-[14px] opacity-95">মোট ব্যালেন্স</div>
        <div className="text-[36px] font-bold leading-[1.2]">৬৩,৪৫০ টাকা</div>
        <div className="mt-[2px] text-[13px] opacity-95">৪টি ওয়ালেট যুক্ত আছে</div>
      </header>

      <div className="h-0 -mt-[52px]" />

      {wallets.map((w) => (
        <div
          key={w.name}
          className="mx-4 mt-3 flex items-center gap-[14px] rounded-[20px] bg-white px-4 py-[14px] shadow-[0_2px_12px_rgba(10,60,30,0.08)]"
        >
          <div
            className="flex h-12 w-12 items-center justify-center rounded-[14px] text-[20px] font-bold"
            style={{ background: w.boxBg, color: w.boxColor }}
          >
            {w.letter}
          </div>
          <div className="flex-1">
            <div className="text-[16px] font-semibold">
              {w.name}
              {w.principal && (
                <span className="ml-2 rounded-[8px] bg-[#e3f4e9] px-2 py-[1px] text-[12px] font-semibold text-[#0a6e38]">
                  প্রধান
                </span>
              )}
            </div>
            <div className="text-[13px] text-[#44574b]">•••• {w.last4}</div>
          </div>
          <div className="text-right">
            <div className="text-[12px] text-[#44574b]">ব্যালেন্স</div>
            <b className="text-[17px]">{w.balance}</b>
          </div>
          <button
            type="button"
            aria-label="আরও অপশন"
            className="flex h-11 w-9 items-center justify-center border-0 bg-transparent text-[22px] text-[#44574b]"
          >
            ⋮
          </button>
        </div>
      ))}

      <div className="mx-4 mt-3 flex min-h-[56px] items-center justify-center gap-2 rounded-[20px] border border-dashed border-[#9db3a5] px-4 text-[15px] text-[#44574b]">
        অন্য ওয়ালেট বা ব্যাংক যোগ করতে নিচের বাটনে চাপুন
      </div>

      <div className="absolute bottom-0 left-0 right-0 px-4 pb-5 pt-3 bg-[linear-gradient(to_top,#f4f8f5_70%,rgba(244,248,245,0))]">
        <button
          type="button"
          className="flex min-h-[54px] w-full items-center justify-center rounded-[14px] border-0 bg-[#0b8a45] text-[18px] font-semibold text-white"
        >
          + নতুন ওয়ালেট যোগ করুন
        </button>
      </div>
    </div>
  );
}