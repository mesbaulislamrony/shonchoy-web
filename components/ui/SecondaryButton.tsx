import Link from 'next/link';

type SecondaryButtonProps = {
  href: string;
  children: React.ReactNode;
  danger?: boolean;
};

export function SecondaryButton({ href, children, danger = false }: SecondaryButtonProps) {
  const buttonClass = danger
    ? 'inline-flex h-12 w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-red-600'
    : 'inline-flex h-12 w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700';
  return (
    <Link
      href={href}
      className={buttonClass}>
      {children}
    </Link>
  );
}
