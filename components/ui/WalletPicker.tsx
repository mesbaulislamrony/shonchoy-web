"use client";

import * as React from "react";

type Wallet = {
  name: string;
  balance: string;
};

type WalletPickerProps = {
  items: Wallet[];
  tone?: "green" | "rose";
};

/** Row of wallet buttons (name + balance), one selected. */
export function WalletPicker({ items, tone = "green" }: WalletPickerProps) {
  const [selected, setSelected] = React.useState<number | null>(null);

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((wallet, index) => {
        const isSelected = selected === index;
        return (
          <button
            key={wallet.name}
            onClick={() => setSelected(index)}
            className={`min-h-[56px] w-[calc(50% - 4px)] rounded-[12px] border px-[14px] py-[12px] text-left transition-all ${
              isSelected
                ? tone === "rose"
                  ? "border-[#c2334d] bg-[#fdeedd] shadow-[0_2px_12px_rgba(10,60,30,0.08)]"
                  : "border-[#0b8a45] bg-[#e2effa] shadow-[0_2px_12px_rgba(10,60,30,0.08)]"
                : "border-[#d5e0d9] bg-[#f4f8f5]"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-[600] text-[#14291c]">
                {wallet.name}
              </span>
              <span className="text-[12px] font-[500] text-[#44574b]">
                {wallet.balance}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}