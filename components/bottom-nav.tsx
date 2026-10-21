"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ROUTES } from "@/lib/routes";

type NavKey = "home" | "expense" | "wallets" | "profile";

const ITEMS: { key: NavKey; label: string; href: string }[] = [
  { key: "home", label: "হোম", href: ROUTES.home },
  // The expense list page lives at /expenses (ROUTES.expense points at the
  // planned singular path, which has no page yet).
  { key: "expense", label: "খরচ", href: "/expenses" },
  { key: "wallets", label: "ওয়ালেট", href: ROUTES.wallets },
  { key: "profile", label: "প্রোফাইল", href: ROUTES.profile },
];

/** A tab is active on its own route and on any nested route below it
 *  (e.g. /expenses/create still highlights খরচ). */
function isActiveRoute(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Bottom navigation (design-guidelines §4): 72px high, white, 1px top border
 *  `#e0e9e3`, four text items (হোম, খরচ, ওয়ালেট, প্রোফাইল). Active item
 *  uses the primary color at weight 700. */
export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-1/2 z-20 flex h-[72px] w-full max-w-[390px] -translate-x-1/2 items-center justify-around border-t border-[#e0e9e3] bg-white text-[12px]">
      {ITEMS.map((item) => {
        const isActive = isActiveRoute(pathname, item.href);
        return (
          <Link
            key={item.key}
            href={item.href}
            className={`min-h-[48px] min-w-[64px] border-0 bg-transparent ${
              isActive ? "font-bold text-[#0b8a45]" : "text-[#44574b]"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
