// Design tokens shared across every screen.
// Source of truth: rules/design-guidelines.md + the "Wallet & Expense Manager" prototype.

export const colors = {
  bg: "#f4f8f5",
  surface: "#ffffff",
  text: "#14291c",
  textSecondary: "#44574b",
  textMuted: "#5d6f64",

  primary: "#0b8a45",
  primaryDark: "#0a6e38",

  income: "#0a6e38",
  expense: "#b3261e",
  rose: "#c2334d",
  roseDark: "#8f1f36",

  border: "#d5e0d9",
  divider: "#e8efea",
  track: "#e3ece6",
  chipBg: "#f1f4f2",
} as const;

export const headerGradient = "linear-gradient(160deg,#0b8a45,#0a6e38)";
export const headerGradientRose = "linear-gradient(160deg,#c2334d,#8f1f36)";
export const cardShadow = "0 2px 12px rgba(10,60,30,.08)";

// The 5 wallet colors used by the wallet color picker and letter icon boxes.
export const walletColors = ["#0b8a45", "#1a6fb5", "#a85200", "#c2334d", "#6b4bc2"] as const;

// Category colors (categoryColors in the prototype).
export const categoryColors = [
  "#0b8a45",
  "#1a6fb5",
  "#a85200",
  "#c2334d",
  "#6b4bc2",
  "#0e9aa7",
  "#b3261e",
  "#5d6f64",
] as const;

// Status badge palette: চালু / আংশিক / পরিশোধিত.
export const statusBadge = {
  chalu: { bg: "#e2effa", fg: "#1a6fb5" },
  angshik: { bg: "#fdeedd", fg: "#a85200" },
  porishodhito: { bg: "#e3f4e9", fg: "#0a6e38" },
} as const;

// ── Bengali numerals & money ──────────────────────────────────────────
const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function toBnNumber(value: number | string): string {
  return String(value).replace(/[0-9]/g, (d) => BN_DIGITS[Number(d)]);
}

/** Format a number with thousand separators and convert to Bengali digits. */
export function formatBnAmount(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  const withSeparators = rounded.toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(rounded) ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return toBnNumber(withSeparators);
}

/** "৫,০০০ টাকা" — the canonical money string used everywhere in the UI. */
export function money(value: number): string {
  return `${formatBnAmount(value)} টাকা`;
}