import Link from 'next/link';

type LinkButtonProps = {
  href: string;
  children: React.ReactNode;
};

export function LinkButton({ href, children }: LinkButtonProps) {
  return (
    <Link
      href={href}
      className="w-full block rounded-xl bg-emerald-700 mt-4 px-4 py-3 text-center text-white font-semibold transition-colors hover:bg-emerald-600">
      {children}
    </Link>
  );
}
