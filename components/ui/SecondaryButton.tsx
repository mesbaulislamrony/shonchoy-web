import Link from "next/link";

type SecondaryButtonProps = {
  href: string;
  children: React.ReactNode;
  danger?: boolean;
};

/** White background + border button (design/debts.html). Red text/border when danger. */
export function SecondaryButton({
  href,
  children,
  danger = false,
}: SecondaryButtonProps) {
  return (
    <Link
      href={href}
      className={`rounded-[14px] border bg-white px-[18px] py-[14px] font-bold transition-colors ${
        danger
          ? "text-[#c2334d] border-[#c2334d]"
          : "text-[#14291c] border-[#d5e0d9]"
      }`}
    >
      {children}
    </Link>
  );
}