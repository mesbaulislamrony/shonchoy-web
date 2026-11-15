"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ROUTES } from "@/lib/routes";
import { House, ReceiptText, WalletCards, UserRound } from "lucide-react";

type NavKey = "home" | "expense" | "wallets" | "profile";

const ITEMS: { key: NavKey; label: string; href: string; icon: typeof House }[] = [
  { key: "home", label: "হোম", href: ROUTES.home, icon: House },
  { key: "expense", label: "খরচ", href: ROUTES.expense, icon: ReceiptText },
  { key: "wallets", label: "ওয়ালেট", href: ROUTES.wallets, icon: WalletCards },
  { key: "profile", label: "প্রোফাইল", href: ROUTES.profile, icon: UserRound },
];

/** A tab is active on its own route and on any nested route below it
 *  (e.g. /expense/create still highlights খরচ). */
function isActiveRoute(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Bottom navigation: 72px high with icon-and-label tabs and route-aware active state. */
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
            aria-current={isActive ? "page" : undefined}
            className={`flex min-h-[48px] min-w-[64px] flex-col items-center justify-center gap-1 border-0 bg-transparent transition-colors ${
              isActive ? "font-bold text-[#0b8a45]" : "text-[#44574b]"
            }`}
          >
            <item.icon size={20} aria-hidden="true" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
