import * as React from "react";
import { BackLink as BackLinkComponent } from "./BackLink";

type HeaderTone = "green" | "rose";

type HeaderProps = {
  title: string;
  subtitle?: string;
  backHref?: string;
  right?: React.ReactNode;
  tone?: HeaderTone;
};

/** Green/rose gradient header with rounded bottom, 44px back button, optional title/subtitle and right node. */
export function Header({
  title,
  subtitle,
  backHref,
  right,
  tone = "green",
}: HeaderProps) {
  const gradient =
    tone === "rose"
      ? "linear-gradient(160deg,#c2334d,#8f1f36)"
      : "linear-gradient(160deg,#0b8a45,#0a6e38)";

  return (
    <header className={`rounded-b-[28px] bg-[${gradient}] px-6 pb-[84px] pt-11 text-white`}>
      {backHref && <BackLinkComponent href={backHref} />}
      <h1 className="mt-[18px] text-[28px] leading-tight font-bold">{title}</h1>
      {subtitle && <p className="mt-1 text-[15px] opacity-95">{subtitle}</p>}
      {right && <div className="ml-auto">{right}</div>}
    </header>
  );
}