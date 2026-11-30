'use client';

import * as React from 'react';

type Wallet = {
  name: string;
  balance: string;
};

type WalletPickerProps = {
  items: Wallet[];
  tone?: 'green' | 'rose';
  defaultIndex?: number | null;
};

export function WalletPicker({ items, tone = 'green', defaultIndex = null }: WalletPickerProps) {
  const [selected, setSelected] = React.useState<number | null>(defaultIndex);
  const walletClasses = {
    green: {
      selected: 'flex h-16 flex-1 flex-col items-center justify-center rounded-xl border border-emerald-700 bg-emerald-50 text-sm font-semibold text-emerald-700',
      idle: 'flex h-16 flex-1 flex-col items-center justify-center rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900',
    },
    rose: {
      selected: 'flex h-16 flex-1 flex-col items-center justify-center rounded-xl border border-rose-600 bg-rose-100 text-sm font-semibold text-rose-700',
      idle: 'flex h-16 flex-1 flex-col items-center justify-center rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900',
    },
  };

  return (
    <div className="flex gap-3">
      {items.map((wallet, index) => {
        const isSelected = selected === index;
        return (
          <button
            key={wallet.name}
            type="button"
            onClick={() => setSelected(index)}
            aria-pressed={isSelected}
            className={isSelected ? walletClasses[tone].selected : walletClasses[tone].idle}>
            <span>{wallet.name}</span>
            <span className="text-xs font-normal text-slate-600">{wallet.balance}</span>
          </button>
        );
      })}
    </div>
  );
}
