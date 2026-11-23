import * as React from 'react';
import { Wallet } from 'lucide-react';

export function AuthHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <header className="rounded-b-xl bg-emerald-700 px-4 pb-24 pt-4 text-white">
      <div className="flex items-center gap-3">
        <Wallet aria-hidden="true" />
        <h1 className="flex-1 text-xl font-bold">{title}</h1>
      </div>
      <p className="mt-3 font-normal">{subtitle}</p>
    </header>
  );
}
