import Link from "next/link";

type PrimaryButtonTone = "green" | "rose";
type PrimaryButtonSize = "lg" | "md";

type PrimaryButtonProps = {
  href: string;
  children: React.ReactNode;
  tone?: PrimaryButtonTone;
  size?: PrimaryButtonSize;
};

/** Big green/rose button, styled as in design/debts.html. */
export function PrimaryButton({
  href,
  children,
  tone = "green",
  size = "lg",
}: PrimaryButtonProps) {
  const isRose = tone === "rose";

  return (
    <Link
      href={href}
      className={`font-hind-siliguri rounded-[14px] font-[600] transition-colors ${
        isRose
          ? "bg-[#c2334d] text-white"
          : "bg-[#0b8a45] text-white"
      } ${size === "lg" ? "min-h-[54px] text-[18px] px-6" : "min-h-[44px] text-[16px] px-5"}`}
    >
      {children}
    </Link>
  );
}