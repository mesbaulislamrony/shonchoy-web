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

  return (
    <header className="rounded-b-xl bg-emerald-700 px-4 pb-24 pt-4 text-white">
      <div className="flex items-center gap-3">
        {backHref && <BackLinkComponent href={backHref} />}
        <h1 className="flex-1 text-xl font-semibold">{title}</h1>
        {right}
      </div>
      {subtitle && <p className="mt-3 text-3xl font-bold">{subtitle}</p>}
    </header>
  );
}
