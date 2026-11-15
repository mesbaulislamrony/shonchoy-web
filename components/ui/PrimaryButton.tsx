import Link from 'next/link';

type PrimaryButtonTone = 'green' | 'rose';
type PrimaryButtonSize = 'lg' | 'md';

type PrimaryButtonProps = {
  href: string;
  children: React.ReactNode;
  tone?: PrimaryButtonTone;
  size?: PrimaryButtonSize;
};

export function PrimaryButton({ href, children, tone = 'green', size = 'lg' }: PrimaryButtonProps) {
  const buttonClasses = {
    green: {
      lg: 'inline-flex h-14 w-full items-center justify-center rounded-xl bg-emerald-700 px-4 text-base font-semibold text-white',
      md: 'inline-flex h-12 w-full items-center justify-center rounded-xl bg-emerald-700 px-4 text-base font-semibold text-white',
    },
    rose: {
      lg: 'inline-flex h-14 w-full items-center justify-center rounded-xl bg-rose-600 px-4 text-base font-semibold text-white',
      md: 'inline-flex h-12 w-full items-center justify-center rounded-xl bg-rose-600 px-4 text-base font-semibold text-white',
    },
  };

  return (
    <Link
      href={href}
      className={buttonClasses[tone][size]}>
      {children}
    </Link>
  );
}
