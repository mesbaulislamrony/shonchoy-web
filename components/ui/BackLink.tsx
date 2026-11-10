import Link from "next/link";
import { ROUTES } from "@/lib/routes";

type BackLinkProps = {
  href?: string;
  className?: string;
};

/** 44×44 translucent back button: next/link with Bangla aria-label. */
export function BackLink({ href = ROUTES.home, className }: BackLinkProps) {
  return (
    <Link
      href={href}
      aria-label="পিছনে যান"
      className={
        className ??
        "flex h-11 w-11 items-center justify-center rounded-[14px] border-0 bg-white/[0.18]"
      }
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
    </Link>
  );
}