import * as React from 'react';
import { BackLink as BackLinkComponent } from './BackLink';

type HeaderTone = 'green' | 'rose';

type HeaderProps = {
  title: string;
  subtitle?: string;
  backHref?: string;
  right?: React.ReactNode;
  tone?: HeaderTone;
};

export function Header({ title, subtitle, backHref, right, tone = 'green' }: HeaderProps) {
  const headerClasses = {
    green: 'rounded-b-2xl bg-emerald-700 px-4 pb-16 pt-4 text-white',
    rose: 'rounded-b-2xl bg-rose-600 px-4 pb-16 pt-4 text-white',
  };

  return (
    <header className={headerClasses[tone]}>
      <div className="flex items-center gap-3">
        {backHref && <BackLinkComponent href={backHref} />}
        <h1 className="flex-1 text-xl font-bold">{title}</h1>
        {right}
      </div>
      {subtitle && <p className="mt-4 text-sm font-normal">{subtitle}</p>}
    </header>
  );
}
