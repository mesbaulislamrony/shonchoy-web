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

const ITEM_CLASSES = {
  active: 'flex flex-1 flex-col items-center justify-center gap-3 text-sm font-bold text-emerald-700',
  inactive: 'flex flex-1 flex-col items-center justify-center gap-3 text-sm font-normal text-slate-600',
};

/** Bottom navigation: 72px high with icon-and-label tabs and route-aware active state. */
export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed inset-x-0 bottom-0 mx-auto flex h-16 max-w-sm border-t border-slate-300 bg-white">
      {ITEMS.map((item) => {
        const isActive = isActiveRoute(pathname, item.href);
        return (
          <Link
            key={item.key}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={isActive ? ITEM_CLASSES.active : ITEM_CLASSES.inactive}
          >
            <item.icon size={20} aria-hidden="true" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
