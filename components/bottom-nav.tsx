"use client";

type NavKey = "home" | "expense" | "wallets" | "profile";

const ITEMS: { key: NavKey; label: string }[] = [
  { key: "home", label: "হোম" },
  { key: "expense", label: "খরচ" },
  { key: "wallets", label: "ওয়ালেট" },
  { key: "profile", label: "প্রোফাইল" },
];

/** Bottom navigation (design-guidelines §4): 72px high, white, 1px top border
 *  `#e0e9e3`, four text items (হোম, খরচ, ওয়ালেট, প্রোফাইল). Active item
 *  uses the primary color at weight 700. */
export function BottomNav({ active }: { active: NavKey }) {
  return (
    <nav className="fixed bottom-0 left-1/2 z-20 flex h-[72px] w-full max-w-[390px] -translate-x-1/2 items-center justify-around border-t border-[#e0e9e3] bg-white text-[12px]">
      {ITEMS.map((item) => (
        <button
          key={item.key}
          type="button"
          className={`min-h-[48px] min-w-[64px] border-0 bg-transparent ${
            item.key === active
              ? "font-bold text-[#0b8a45]"
              : "text-[#44574b]"
          }`}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}
