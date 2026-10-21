import Link from "next/link";

type BackLinkProps = {
  href: string;
  className?: string;
};

/** Standard screen-header back button (design-guidelines §4): 44×44,
 *  `rgba(255,255,255,.18)` background, radius 14, white chevron. */
export function BackLink({ href, className }: BackLinkProps) {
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
