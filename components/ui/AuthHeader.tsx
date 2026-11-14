import * as React from 'react';
import { Icon } from './Icon';

export function AuthHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="rounded-b-[28px] bg-[linear-gradient(160deg,#0b8a45,#0a6e38)] px-6 pt-11 pb-[84px] text-white">
      <div className="flex h-[60px] w-[60px] items-center justify-center rounded-[18px] bg-white/[0.18]">
        <Icon name="auth-header-icon" />
      </div>
      <h1 className="mt-2 text-3xl font-bold">{title}</h1>
      <p className="mt-1 text-sm opacity-95">{subtitle}</p>
    </div>
  );
}
