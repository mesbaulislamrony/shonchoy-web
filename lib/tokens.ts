// ── Bengali numerals & money ──────────────────────────────────────────
const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBnNumber(value: number | string): string {
  return String(value).replace(/[0-9]/g, (d) => BN_DIGITS[Number(d)]);
}

/** Format a number with thousand separators and convert to Bengali digits. */
export function formatBnAmount(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  const withSeparators = rounded.toLocaleString('en-US', {
    minimumFractionDigits: Number.isInteger(rounded) ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return toBnNumber(withSeparators);
}

/** "৫,০০০ টাকা" — the canonical money string used everywhere in the UI. */
export function money(value: number): string {
  return `${formatBnAmount(value)} টাকা`;
}
