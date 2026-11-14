# UI Design Guideline — Shonchoy Frontend

**Version:** 1.0
**Mobile-first:** 390px design frame
**Font:** Hind Siliguri (400/500/600/700) • Fallback: system sans-serif
**Source of truth:** `lib/tokens.ts` for colors, this guideline for usage patterns

---


## 1. Color Palette

All colors must be referenced from `lib/tokens.ts` or mapped to standard Tailwind colors. Eliminate arbitrary hex codes in favor of named tokens.

### 1.1 Core Colors (from `lib/tokens.ts`)

| Token | Hex | Usage |
|---|---|---|
| `bg` | `#f4f8f5` | Page background |
| `surface` | `#ffffff` | Card/surface color |
| `text` | `#14291c` | Primary text color |
| `textSecondary` | `#44574b` | Secondary text (labels, captions) |
| `textMuted` | `#5d6f64` | Muted/placeholder text |
| `primary` | `#0b8a45` | Primary accent (green) — buttons, active states, headers |
| `primaryDark` | `#0a6e38` | Primary dark — gradients, hover states |
| `border` | `#d5e0d9` | Input borders, dividers |
| `divider` | `#e8efea` | Section dividers |
| `track` | `#e3ece6` | Progress bar track |
| `chipBg` | `#f1f4f2` | Chip/group background |

### 1.2 Semantic Colors

| Semantic | Hex | Usage |
|---|---|---|
| `income` | `#0a6e38` | Income amounts/labels |
| `expense` | `#b3261e` | Expense amounts/labels |
| `rose` | `#c2334d` | Rose accent — payable/দেবো only |
| `roseDark` | `#8f1f36` | Rose dark — gradients |
| `statusChalu` | `#e2effa` / `#1a6fb5` | Status: চালু (running) |
| `statusAngshik` | `#fdeedd` / `#a85200` | Status: আংশিক (partial) |
| `statusPorishodhito` | `#e3f4e9` / `#0a6e38` | Status: পরিশোধিত (paid) |

### 1.3 Hardcoded Arbitrary Colors → Map to Tokens

The following arbitrary hex codes found in components **must be mapped** to the tokens above:

| Current Arbitrary Hex | Mapped Token | Location |
|---|---|---|
| `#[0b8a45]` | `primary` | button.tsx, primary-button.tsx, header.tsx, wallet chips |
| `#[0a6e38]` | `primaryDark` / `income` | header-gradient, toggle, status badges |
| `#[c2334d]` | `rose` | primary-button (rose tone), wallet picker, rose-status |
| `#[8f1f36]` | `roseDark` | header-gradient-rose |
| `#[d5e0d9]` | `border` | input fields, secondary button, chip borders |
| `#[e8efea]` | `divider` | — (if used) |
| `#[e3ece6]` | `track` | progress-bar |
| `#[f1f4f2]` | `chipBg` | chip-group, unselected wallet chips |
| `#[f4f8f5]` | `bg` | globals.css body bg, page bg |
| `#[14291c]` | `text` | globals.css body color |
| `#[44574b]` | `textSecondary` | labels, captions |
| `#[5d6f64]` | `textMuted` | placeholder text |

> **Rule:** No arbitrary `#[...]` hex colors in component className strings. Use the token names from `lib/tokens.ts` (e.g., `bg-primary`, `text-textSecondary`) or standard Tailwind color names.

### 1.4 Tailwind Color Mapping

Map the project's core colors to Tailwind's default palette for consistency:

| Project Token | Tailwind Equivalent |
|---|---|
| `primary` `#0b8a45` | `emerald-600` (or `green-700`) |
| `primaryDark` `#0a6e38` | `emerald-700` (or `green-800`) |
| `rose` `#c2334d` | `rose-500` |
| `roseDark` `#8f1f36` | `rose-600` |
| `bg` `#f4f8f5` | `slate-50` (very light gray-green) |
| `surface` `#ffffff` | `white` |
| `text` `#14291c` | `slate-900` |
| `textSecondary` `#44574b` | `slate-500` |
| `textMuted` `#5d6f64` | `slate-400` |
| `border` `#d5e0d9` | `slate-300` |

> **Note:** You may keep the custom token names (`primary`, `surface`, etc.) in `lib/tokens.ts` and reference them via `bg-[var(--primary)]` / `text-[var(--textSecondary)]`, OR map them directly to Tailwind utility classes. The guideline recommends mapping to standard Tailwind colors so that `bg-primary` → `bg-emerald-600` works out-of-the-box.

## 2. Typography

All text sizes must use standard Tailwind classes. Eliminate arbitrary text-[xxpx] where a standard size exists.

### 2.1 Font Size & Weight Scale

| Usage | Tailwind Class | Equivalent px |
|---|---|---|
| Page title (header) | text-2xl font-bold | ~20px / 700 |
| Hero balance / large display | text-4xl font-bold | ~40px / 700 |
| Section title | text-xl font-bold | ~20px / 700 (design says 18px) - use text-xl |
| Card title | text-lg font-bold | ~18px / 700 |
| List title | text-base font-semibold | ~15px / 600 |
| Body text | text-base font-normal | ~15px / 400 |
| Secondary label | text-sm font-medium text-textSecondary | ~13px / 500 |
| Caption / placeholder | text-xs text-textMuted | ~12px / 400 |
| Amount input | text-2xl font-bold | ~26px / 700 -> use text-2xl font-bold |
| Primary button | text-lg font-semibold | ~18px / 600 -> use text-lg font-semibold |
| Chip label | text-sm font-medium | ~13px / 600 |
| Tag text | text-xs font-semibold | ~12px / 600 |

### 2.2 Standard Tailwind Typography Classes

Use these directly in JSX - do NOT use text-[px] arbitrary values:

- text-xs -> 12px
- text-sm -> 14px
- text-base -> 16px
- text-lg -> 18px
- text-xl -> 20px
- text-2xl -> 24px
- text-3xl -> 30px
- text-4xl -> 36px

### 2.3 Font Family

- Primary: font-hind-siliguri (imported via next/font in layout.tsx)
- Apply via class: font-hind-siliguri or the variable var(--font-hind-siliguri)
- Weights: light, normal, medium, bold -> map to Hind Siliguri weights 400/500/600/700

## 3. Spacing & Sizing

All padding, margin, gap, and height values must use Tailwind's spacing scale (1 = 4px). Eliminate arbitrary pixel values.

### 3.1 Spacing Scale

| Tailwind | px | Usage |
|---|---|---|
| p-1 | 4px | minimal padding |
| p-2 | 8px | standard spacing |
| p-3 | 12px | card padding, section gap |
| p-4 | 16px | page side padding, major gaps |
| p-5 | 20px | screen padding (auth screens) |
| p-6 | 24px |

### 3.2 Standard Dimension Values

| Property | Tailwind Class | px |
|---|---|---|
| Touch targets (minimum) | h-12 w-12 / min-h-[44px] | 44px |
| Input height | h-12 | 48px |
| Button height | min-h-[54px] (md) / min-h-[44px] (sm) | 54px / 44px |
| Chip height | min-h-[36px] / min-h-[56px] | 36px / 56px |
| Segmented control height | py-[8px] with rounded-[14px] | - |
| Fixed CTA button | min-h-[54px] | 54px |
| Page max-width | max-w-[390px] | 390px |
| Page side padding | px-4 (screen) / px-6 (header) | 16px / 24px |
| Bottom nav height | h-20 | 64px (design says 72px) |
| Header height | pt-12 pb-24 | 36px / 64px (approx) |
| Bottom CTA pad | px-4 | 16px |

### 3.3 Recommended Standardized Spacing

| Element | Standardized Tailwind |
|---|---|
| Page container padding | px-4 |
| Header top/bottom padding | pt-12 pb-24 |
| Card padding | p-3 (12px) or p-4 (16px) |
| Section gap | gap-3 (12px) |
| List item gap | gap-2 (8px) |
| Input padding | px-4 py-3 (or px-4 py-2 for shorter) |
| Button horizontal padding | px-6 (md) / px-4 (sm) |
| Bottom nav padding | pb-8 (72px) or pb-12 (if including gradient) |

## 4. Border Radius & Shapes

All border-radius values must use standard Tailwind radius classes. Eliminate arbitrary `rounded-[xxpx]`.

### 4.1 Radius Scale

| Tailwind Class | px | Usage |
|---|---|---|
| rounded | 4px | minor borders |
| rounded-sm | 6px | subtle corners |
| rounded | 8px | general use |
| rounded | 12px | inputs, chips, tags |
| rounded | 16px | cards, sections |
| rounded-xl | 22px | - |
| rounded-2xl | 28px | - |
| rounded-3xl | 36px | - |

### 4.2 Standardized Radius Values

| Component | Standardized Tailwind Class |
|---|---|
| Input fields | rounded (8px) - currently rounded-[12px], standardize to rounded |
| Buttons | rounded (8px) - currently rounded-[14px], standardize to rounded |
| Cards | rounded-2xl (28px) - currently rounded-[20px], standardize to rounded-2xl |
| Chips | rounded (2xl) - currently rounded-[10px]/[12px], standardize to rounded |
| Tags | rounded-sm - currently rounded-[10px], standardize to rounded-sm |
| Avatars | rounded-full |
| Header bottom curve | rounded-b-2xl - currently rounded-b-[28px], standardize to rounded-b-2xl |
| Segmented control | rounded-md - currently rounded-[14px]/[12px], standardize to rounded-md |
| Toggle switch | rounded-full (with h-[28px] w-[48px]) |

> **Rule:** Replace all rounded-[xxpx] with standard Tailwind classes: rounded, rounded-sm, rounded-md, rounded-lg, rounded-xl, rounded-2xl, rounded-3xl, or rounded-full.

## 5. Common Component Patterns

### 5.1 Buttons

| Variant | Tailwind Classes | px |
|---|---|---|
| Primary | bg-emerald-600 text-white rounded font-semibold transition-colors hover:bg-emerald-700 min-h-[54px] (md) / min-h-[44px] (sm) | |
| Secondary | bg-white border border-slate-300 text-slate-900 rounded font-bold transition-colors hover:bg-slate-50 min-h-[54px] / min-h-[44px] | |
| Danger | bg-rose-500 text-white rounded font-bold transition-colors min-h-[54px] / min-h-[44px] | |
| Ghost | text-slate-500 rounded hover:bg-slate-100 font-semibold min-h-[44px] | |
| Full-width | w-full | - |

> **Base font:** font-hind-siliguri

#### 5.1.1 Button Component

The shared Button component uses:
- base: font-hind-siliguri rounded font-semibold (standardize from rounded-[14px])
- sizes: sm: min-h-[44px] text-sm px-4, md: min-h-[54px] text-base px-6, lg: min-h-[54px] text-lg px-6

### 5.2 Input Fields

| Pattern | Tailwind Classes |
|---|---|
| Standard input | w-full bg-slate-50 border border-slate-300 rounded px-4 py-3 text-base text-slate-900 outline-none hover:bg-white |
| Filled input | w-full bg-white border border-slate-300 rounded px-4 py-3 text-base text-slate-900 outline-none |
| Password field | Same as standard + absolute eye button absolute top-1/2 right-6 h-11 w-11 -translate-y-1/2 |
| Amount field | w-full text-2xl font-bold text-slate-900 outline-none (standardize from w-full bg-transparent text-[26px] font-bold text-[14291c]) |
| Date field | relative flex min-h-[48px] items-center border border-slate-300 rounded bg-slate-50 px-4 py-3 |
| Field label | mb-1.5 block text-sm font-medium text-slate-500 |

#### 5.2.1 Field Component

Current: rounded-[12px] px-[14px] py-[13px] text-[16px] text-[#14291c] -> standardize to rounded px-4 py-3 text-base text-slate-900

### 5.3 Cards

| Pattern | Tailwind Classes |
|---|---|
| Standard card | bg-white rounded-xl shadow-sm shadow-slate-100/80 p-4 |
| Card with shadow | bg-white rounded-2xl shadow-[0_2px_12px_rgba(10,60,30,0.08)] (or use shadow-sm) |
| Card header | p-4 rounded-xl or p-4 rounded-2xl |

#### 5.3.1 Card Component

Current: rounded-[20px] bg-white px-[18px] pt-[18px] pb-5 shadow-[0_2px_12px_rgba(10,60,30,0.08)] -> standardize to rounded-2xl bg-white p-4 pt-4 pb-5 shadow

### 5.4 Modals / Drawers / Bottom Sheets

| Pattern | Tailwind Classes |
|---|---|
| Bottom sheet scrim | bg-slate-900/55 or bg-[rgba(20,41,28,0.55)] |
| Bottom sheet sheet | bg-white rounded-2xl max-w-[390px] p-4 pt-6 |
| Sheet handle | h-5 w-5 rounded-full bg-slate-300 mx-auto my-2 |
| Modal overlay | fixed inset-0 bg-black/45 backdrop-blur-sm |
| Modal content | bg-white rounded-3xl p-6 max-w-md mx-4 |

#### 5.4.1 Standard Bottom Sheet

> "scrim rgba(20,41,28,.55), white sheet with top radius 24, a 44x5 handle, title 20/700 with a x close button (44x44), form content, and a pinned CTA"

### 5.5 Tabs / Segmented Control

| Pattern | Tailwind Classes |
|---|---|
| Segmented control container | inline-flex rounded-md bg-slate-100 p-2 gap-2 |
| Segmented tab | rounded-md px-4 py-2 text-sm font-semibold transition-all active:bg-emerald-600 text-white active:shadow-sm |
| Two-option segmented | inline-flex rounded-2xl bg-slate-100 p-2 gap-2 with rounded-2xl px-4 py-2 text-sm font-medium |

#### 5.5.1 Segmented Component

Current: inline-flex rounded-[14px] bg-[#f1f4f2] p-[4px] gap-[4px] -> standardize to inline-flex rounded-md bg-slate-100 p-2 gap-2

### 5.6 Status Badges / Tags

| Status | Tailwind bg | Tailwind text |
|---|---|---|
| Chalu (running) | bg-slate-100 | text-slate-800 |
| Angshik (partial) | bg-amber-100 | text-amber-800 |
| Porishodhito (paid) | bg-emerald-100 | text-emerald-800 |

#### 5.6.1 Tag Component

Current: inline-flex rounded-[10px] px-[8px] py-[4px] text-[12px] font-[600] leading-tight -> standardize to inline-flex rounded-sm px-2 py-1 text-xs font-medium

### 5.7 Avatar

| Pattern | Tailwind Classes |
|---|---|
| Round avatar | flex items-center justify-center rounded-full w-14 h-14 |
| Letter avatar | bg-slate-100 text-slate-700 font-bold |

#### 5.7.1 Avatar Component

Current: rounded-full with width: size, height: size -> standardize to rounded-full w-14 h-14

### 5.8 Bottom Navigation

| Pattern | Tailwind Classes |
|---|---|
| Bottom nav container | fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-slate-200 px-2 py-2 |
| Nav item | flex-1 items-center justify-center text-xs font-medium text-slate-500 active:text-emerald-600 |
| Active item | text-emerald-600 font-semibold |

#### 5.8.1 Bottom Nav

Standardize to h-20 (64px) or keep as h-24 if the design requires extra space for the gradient area.

### 5.9 Fixed CTA Bar

| Pattern | Tailwind Classes |
|---|---|
| Fixed CTA container | fixed bottom-0 left-1/2 -translate-x-1/2 rounded-2xl bg-slate-50 p-4 pt-2 shadow |
| CTA button | w-full min-h-[54px] rounded bg-emerald-600 text-white font-semibold |

#### 5.9.1 FixedCTA Component

Current: fixed bottom-0 left-1/2 w-full max-w-[390px] -translate-x-1/2 rounded-[20px] bg-[#f4f8f5] px-[18px] pb-[18px] pt-[14px] shadow-[0_2px_12px_rgba(10,60,30,0.08)] -> standardize to fixed bottom-0 left-1/2 w-full max-w-[390px] -translate-x-1/2 rounded-2xl bg-slate-50 p-4 pt-2

### 5.10 Header

| Pattern | Tailwind Classes |
|---|---|
| Green gradient header | rounded-b-2xl bg-[linear-gradient(160deg,emerald-600,emerald-700)] px-6 pb-24 pt-12 text-white |
| Rose gradient header | rounded-b-2xl bg-[linear-gradient(160deg,rose-500,rose-600)] px-6 pb-24 pt-12 text-white |
| Back button | w-14 h-14 rounded bg-white/[0.18] items-center justify-center |
| Header title | mt-2 text-2xl font-bold |
| Header subtitle | mt-1 text-sm opacity-95 |

## 6. Design Tokens Reference (`lib/tokens.ts`)

The following is the current token structure. This file should remain as the source of truth, but component classNames should reference Tailwind utilities instead of arbitrary hex codes.

```typescript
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
```

**After standardization:** Components should use `bg-emerald-600` instead of `bg-[#0b8a45]`, `text-slate-500` instead of `text-[#44574b]`, etc. The token file can keep the hex values for reference, but the JSX should use Tailwind color names.

## 7. Migration Checklist

When updating components to follow this guideline:

- [ ] Replace all `#[xxxxx]` hex codes with Tailwind color names (emerald-600, slate-500, etc.)
- [ ] Replace all `rounded-[xxpx]` with standard Tailwind radius classes (rounded, rounded-md, rounded-2xl, etc.)
- [ ] Replace all `text-[xxpx]` with standard Tailwind text sizes (text-xs, text-sm, text-base, text-lg, text-xl, text-2xl, etc.)
- [ ] Replace spacing values with Tailwind scale (p-1 through p-6, m-1 through m-6, gap-1 through gap-6)
- [ ] Standardize button heights: min-h-[44px] (sm), min-h-[54px] (md/lg)
- [ ] Standardize input height: h-12 (48px)
- [ ] Use max-w-[390px] for page containers
- [ ] Map semantic colors to Tailwind: income -> emerald-600, expense -> rose-500, status badges -> appropriate slate/emerald/amber tones

---
