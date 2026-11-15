import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

type BackLinkProps = {
  href: string;
};

export function BackLink({ href }: BackLinkProps) {
  return (
    <Link
      href={href}
      aria-label="Back"
      className="flex size-12 items-center justify-center rounded-xl bg-white/20">
      <ArrowLeft />
    </Link>
  );
}
