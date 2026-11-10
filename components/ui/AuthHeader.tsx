import * as React from "react";

/** Auth screen header: green gradient, bottom radius 28, wallet icon box, title + subtitle.
 *  (design-guidelines §4 — auth variant, no back button.) */
export function AuthHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="rounded-b-[28px] bg-[linear-gradient(160deg,#0b8a45,#0a6e38)] px-6 pt-11 pb-[84px] text-white">
      <div className="flex h-[60px] w-[60px] items-center justify-center rounded-[18px] bg-white/[0.18]">
        <svg
          width="34"
          height="34"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#fff"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 7a2 2 0 0 1 2-2h12v4"></path>
          <path d="M3 7v11a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1V10a1 1 0 0 0-1-1H5a2 2 0 0 1-2-2z"></path>
          <circle cx="16.5" cy="14.5" r="1.2" fill="#fff"></circle>
        </svg>
      </div>
      <h1 className="mt-[18px] text-[28px] leading-tight font-bold">{title}</h1>
      <p className="mt-1 text-[15px] opacity-95">{subtitle}</p>
    </div>
  );
}