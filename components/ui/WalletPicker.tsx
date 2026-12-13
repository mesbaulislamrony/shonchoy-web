'use client';

import * as React from 'react';

type Wallet = {
  name: string;
  balance: string;
};

export const WALLETS = [
  { name: 'বিকাশ', balance: '২৮,৪০০' },
  { name: 'নগদ', balance: '১৯,২৫০' },
  { name: 'রকেট', balance: '৯,৩০০' },
  { name: 'ব্যাংক', balance: '৬,৫০০' },
];

type WalletPickerProps = {
  items?: Wallet[];
  tone?: 'green' | 'rose';
  defaultIndex?: number | null;
};

const COMMON = 'flex h-16 flex-col items-center justify-center rounded-xl border text-sm font-semibold';

const TONE_CLASSES: Record<NonNullable<WalletPickerProps['tone']>, { selected: string; idle: string }> = {
  green: {
    selected: 'border-emerald-700 bg-emerald-100 text-emerald-700',
    idle: 'border-slate-300 bg-white text-slate-700',
  },
  rose: {
    selected: 'border-red-600 bg-red-100 text-red-700',
    idle: 'border-slate-300 bg-white text-slate-700',
  },
};

export function WalletPicker({ items = WALLETS, tone = 'green', defaultIndex = null }: WalletPickerProps) {
  const [selected, setSelected] = React.useState<number | null>(defaultIndex);
  const toneClasses = TONE_CLASSES[tone];

  return (
    <div className="grid grid-cols-4 gap-3">
      {items.map((wallet, index) => {
        const isSelected = selected === index;
        return (
          <button
            key={wallet.name}
            type="button"
            onClick={() => setSelected(index)}
            aria-pressed={isSelected}
            className={`${COMMON} ${isSelected ? toneClasses.selected : toneClasses.idle}`}>
            <span>{wallet.name}</span>
            <span className="text-xs font-normal text-slate-600">{wallet.balance}</span>
          </button>
        );
      })}
    </div>
  );
}
