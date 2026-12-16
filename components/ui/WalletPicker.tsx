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

const COMMON = 'cursor-pointer flex h-16 flex-col items-center justify-center rounded-xl border font-semibold';

const TONE_CLASSES: Record<NonNullable<WalletPickerProps['tone']>, { selected: string; idle: string }> = {
  green: {
    selected: 'border-slate-100 bg-emerald-100 text-emerald-700',
    idle: 'border-slate-100 bg-white',
  },
  rose: {
    selected: 'border-slate-100 bg-red-100 text-red-700',
    idle: 'border-slate-100 bg-white',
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
          <button key={wallet.name} type="button" onClick={() => setSelected(index)} aria-pressed={isSelected} className={`${COMMON} ${isSelected ? toneClasses.selected : toneClasses.idle}`}>
            <span>{wallet.name}</span>
            <span className="text-xs">{wallet.balance}</span>
          </button>
        );
      })}
    </div>
  );
}
