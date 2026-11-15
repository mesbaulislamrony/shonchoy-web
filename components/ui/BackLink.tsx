import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';

type BackLinkProps = {
  href: string;
  className?: string;
};

export function BackLink({ href, className }: BackLinkProps) {
  return (
    <Link
      href={href}
      aria-label="পিছনে যান"
      className={className ?? 'flex h-11 w-11 items-center justify-center rounded-[14px] border-0 bg-white/[0.18]'}>
      <Icon name="arrow-left" />
    </Link>
  );
}
