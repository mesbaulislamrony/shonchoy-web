import Link from 'next/link';

type LinkButtonProps = {
  href: string;
  children: React.ReactNode;
};

export function LinkButton({ href, children }: LinkButtonProps) {
  return (
    <Link href={href} className="mt-4 block w-full rounded-xl bg-emerald-700 px-4 py-3 text-center font-semibold text-white">
      {children}
    </Link>
  );
}
