# UI Design Guideline (Shonchoy, mobile finance app)

Audience: any AI coding assistant (GitHub Copilot, Cline, Cursor, ChatGPT, Claude) and any developer.
Stack: Next.js (App Router), TypeScript, Tailwind CSS 3.4+ or 4. Static UI, mobile first.
Goal: very few styles, repeated everywhere, so every page looks the same.

## 0. Instructions for the AI (read first, follow exactly)

1. Use ONLY the Tailwind classes listed in this document. If a class is not listed here, do not use it.
2. NEVER use arbitrary values. No square brackets in className. Wrong: arbitrary height, minimum height, text size, radius, background or shadow values. Right: `h-14`, `text-base`, `rounded-2xl`, `bg-emerald-700`, `shadow-sm`.
3. NEVER use gradients, hover: classes, transition classes, dark: classes, or inline style. Only exception: the width of a progress bar fill (`style={{ width: "74%" }}`).
4. Write complete class names as plain strings. Never build class names with template strings (`bg-${color}-100` breaks Tailwind). Use the lookup object in section 8.
5. Put ALL styling inside the shared components in section 7. Pages may only use layout classes (section 6). If a page needs a new look, add a prop or variant to the component. Do not style it in the page.
6. Do not use `rounded`, `rounded-sm`, `shadow`, or `min-h-<number>`. Their meaning differs between Tailwind 3 and 4, or they do not exist.
7. Keep the UI text exactly as provided by the design or content source. Do not translate or rewrite it.

## 1. Design tokens (the complete list)

| Token                      | Allowed values                                                                                                                                                                |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Text sizes (5)             | `text-xs` 12px, `text-sm` 14px, `text-base` 16px, `text-xl` 20px, `text-4xl` 36px                                                                                             |
| Font weights (2)           | `font-normal`, `font-semibold`                                                                                                                                                |
| Neutral colors (5 + white) | `slate-50` page background, `slate-100` fills, tracks, borders and dividers, `slate-600` secondary text, `slate-900` main text, `white`                                       |
| Primary green (3 shades)   | `emerald-700` main, `emerald-100` soft fill, `emerald-50` selected background                                                                                                 |
| Expense / negative         | `red-600`                                                                                                                                                                     |
| Payable (money I owe)      | `rose-600` main, `rose-100` soft fill, `rose-700` text on soft fill                                                                                                           |
| Radius (3)                 | `rounded-xl` controls, `rounded-2xl` cards and sheets, `rounded-full` pills and circles                                                                                       |
| Border (1)                 | `border border-slate-100`, always 1px. Use slate-100 for every border.                                                                                                        |
| Shadow (1)                 | `shadow-sm`, cards only                                                                                                                                                       |
| Spacing (4)                | 1, 2, 3, 4 (4px, 8px, 12px, 16px)                                                                                                                                             |
| Control heights (4)        | `h-12` (inputs, chips, tabs, secondary buttons, icon buttons use `size-12`), `h-14` (primary button, amount input), `h-16` (wallet chip, bottom nav), `size-10` (letter icon) |
| Page width                 | `max-w-sm` (384px), centered with `mx-auto`                                                                                                                                   |

Fixed layout values (only these, only here): `pb-16` header bottom padding, `-mt-10` header overlap, `pb-24` page with a fixed bottom bar, `top-16` bottom sheet top.
Component internals (only inside their component): toggle `h-7 w-12` with knob `size-5`, progress `h-2`, sheet handle `h-1 w-12`.
All touch targets are at least 48px (`h-12` or `size-12`).

## 2. Color usage

| Meaning                                              | Classes                                           |
| ---------------------------------------------------- | ------------------------------------------------- |
| Page background                                      | `bg-slate-50`                                     |
| Card, input, bar background                          | `bg-white`                                        |
| Main text                                            | `text-slate-900`                                  |
| Secondary text, label, caption, placeholder, time    | `text-slate-600`                                  |
| Primary button, active tab, header, progress fill    | `bg-emerald-700 text-white`                       |
| Positive amount, link, active nav                    | `text-emerald-700`                                |
| Selected chip or wallet                              | `border-slate-100 bg-emerald-50 text-emerald-700` |
| Negative amount, delete button text                  | `text-red-600`                                    |
| Payable flow (primary, header, active tab, progress) | `bg-rose-600 text-white`                          |
| Chip group, segmented, progress track background     | `bg-slate-100`                                    |

Status tags: Active `bg-sky-100 text-sky-700`, Partial `bg-amber-100 text-amber-700`, Paid `bg-emerald-100 text-emerald-700`.
Rose is only for the payable flow. Red is only for expenses and delete. Do not mix their meaning.

## 3. Typography

| Use                          | Classes                                                                          |
| ---------------------------- | -------------------------------------------------------------------------------- |
| Hero balance                 | `text-4xl font-semibold`                                                         |
| Page title, amount input     | `text-xl font-semibold`                                                          |
| Section title                | `text-base font-semibold`                                                        |
| Row title, button, tab, body | `text-base font-semibold` (title, button, tab) or `text-base font-normal` (body) |
| Label, chip, subtitle        | `text-sm font-normal`                                             |
| Caption, hint, time          | `text-xs font-normal`                                             |
| Tag                          | `text-xs font-semibold`                                                          |

Font: Hind Siliguri, loaded with `next/font/google` in `app/layout.tsx` (weights 400, 600, 700). Apply `hind.className` on `<body>` and set `<html lang="bn">`.

## 4. Spacing rules

- Page side padding: `px-4`. Card padding: `p-4`.
- Space between cards, and between fields in a form: `gap-4` (parent is `flex flex-col gap-4`).
- Space between icon and text in a row: `gap-3`. Between chips or side-by-side buttons: `gap-2`.
- Label to input: `mb-2`. Title to subtitle: `mt-1` is not allowed, use a parent with `flex flex-col gap-1`.
- Space between siblings comes from the parent (`gap-*`), not from margins on children. Allowed margins: `mb-2` (label), `mt-4`, `-mt-10`, `mx-auto`, `ml-auto`.

## 5. Page template

```tsx
<main className="mx-auto min-h-screen max-w-sm bg-slate-50 pb-8 text-slate-900">
  <Header title="..." backHref="..." />
  <div className="-mt-10 flex flex-col gap-4 px-4">
    <Card>...</Card>
    <Card>...</Card>
  </div>
</main>
```

Use `pb-24` instead of `pb-8` when the page has FixedCTA or BottomNav.

## 6. What pages may use (layout classes only)

`flex flex-col flex-1 flex-wrap items-center justify-between justify-center gap-1 gap-2 gap-3 gap-4 px-4 py-3 mb-2 mt-4 -mt-10 mx-auto ml-auto w-full text-center`
Pages must not contain any color, text size, font weight, radius, border or shadow classes. Those live in components.

## 7. Shared components (copy these class strings exactly)

Create each as a component in `components/ui`. Variants are props.

```text
Header         rounded-b-2xl bg-emerald-700 px-4 pb-16 pt-4 text-white     (tone rose: bg-rose-600)
  inner row    flex items-center gap-3
  back button  flex size-12 items-center justify-center rounded-xl bg-white/20   (aria-label "Back")
  title        flex-1 text-xl font-semibold
  subtitle     mt-4 text-sm font-normal
  hero amount  text-4xl font-semibold

Card           rounded-2xl bg-white p-4 shadow-sm
  card title   text-base font-semibold

Button (base)  inline-flex w-full items-center justify-center rounded-xl px-4 text-base font-semibold
  size lg      h-14                                   size md   h-12
  primary      bg-emerald-700 text-white
  payable      bg-rose-600 text-white
  secondary    border border-slate-100 bg-white text-slate-900
  danger       border border-slate-100 bg-white text-red-600
  Two buttons in a row: parent "flex gap-2", each button "flex-1".

Field label    mb-2 block text-sm font-normal
Input          h-12 w-full rounded-xl border border-slate-100 bg-white px-4 text-base font-normal text-slate-900 placeholder:text-slate-600
  locked       same as Input plus bg-slate-100
  amount       h-14 w-full rounded-xl border border-slate-100 bg-white px-4 text-xl font-semibold text-slate-900
  hint         text-xs font-normal
  password     wrapper "relative"; input gets "pr-12"; eye button "absolute right-0 top-0 flex size-12 items-center justify-center"

Chip           inline-flex h-12 items-center rounded-xl border border-slate-100 bg-white px-4 text-sm font-normal
  selected     border-slate-100 bg-emerald-50 text-emerald-700      (use the same selected classes everywhere)
  row          flex flex-wrap gap-2
WalletChip     flex h-16 flex-1 flex-col items-center justify-center rounded-xl border border-slate-100 bg-white text-sm font-semibold text-slate-900
  balance line text-xs font-normal     (selected: same selected classes as Chip)

Segmented      container: flex gap-1 rounded-xl bg-slate-100 p-1
  tab          flex h-12 flex-1 items-center justify-center rounded-xl text-base font-semibold
  active tab   bg-emerald-700 text-white                (payable: bg-rose-600)

Toggle         button: relative h-7 w-12 rounded-full  + (on: bg-emerald-700, off: bg-slate-300)
  knob         absolute left-1 top-1 size-5 rounded-full bg-white  + (on: translate-x-5)

Tag            inline-flex items-center rounded-full px-2 py-1 text-xs font-semibold  + tone classes
LetterIcon     flex size-10 items-center justify-center rounded-xl text-base font-semibold  + tone icon classes
Avatar         flex size-12 items-center justify-center rounded-full text-base font-semibold  + tone icon classes
ProgressBar    track: h-2 w-full rounded-full bg-slate-100   fill: h-2 rounded-full bg-emerald-700 (payable: bg-rose-600) + style width

ListRow        flex items-center gap-3 border-t border-slate-100 py-3 first:border-t-0
  title        text-base font-semibold text-slate-900         subtitle  text-xs font-normal
  amount       text-base font-semibold + (text-emerald-700 or text-red-600)
  Title and time on one line: parent "flex items-center justify-between gap-2".
SummaryRow     same as ListRow; label text-base font-normal, value text-base font-semibold text-slate-900
Notification   Card; unread: bg-emerald-50 instead of bg-white, title font-semibold, plus a "size-2 rounded-full bg-emerald-700" dot

BottomNav      fixed inset-x-0 bottom-0 mx-auto flex h-16 max-w-sm border-t border-slate-100 bg-white
  item         flex flex-1 items-center justify-center text-sm font-normal
  active item  font-semibold text-emerald-700      (decide with usePathname)
FixedCTA       fixed inset-x-0 bottom-0 mx-auto max-w-sm border-t border-slate-100 bg-white p-4     (holds one lg Button)
BottomSheet    scrim: fixed inset-0 bg-black/50
  sheet        fixed inset-x-0 bottom-0 top-16 mx-auto max-w-sm overflow-y-auto rounded-t-2xl bg-white p-4 pb-24
  handle       mx-auto mb-4 h-1 w-12 rounded-full bg-slate-100
  close button flex size-12 items-center justify-center rounded-xl bg-slate-100  (aria-label "Close")
  The sheet page also uses FixedCTA.
```

Focus style: add this once to `app/globals.css` instead of focus classes on every element:

```css
:focus-visible {
  outline: 2px solid var(--color-emerald-700);
  outline-offset: 2px;
}
```

## 8. Tones for icons (lookup object, no dynamic class names)

Keep in `lib/tones.ts`:

```ts
export const TONES = {
  emerald: 'bg-emerald-100 text-emerald-700',
  orange: 'bg-orange-100 text-orange-700',
  sky: 'bg-sky-100 text-sky-700',
  violet: 'bg-violet-100 text-violet-700',
  red: 'bg-red-100 text-red-700',
  teal: 'bg-teal-100 text-teal-700',
  pink: 'bg-pink-100 text-pink-700',
  slate: 'bg-slate-100',
} as const;
```

Use tones only for LetterIcon and Avatar. Progress bars are always emerald (or rose in the payable flow).
Suggested mapping: food = emerald, bills = orange, transport = sky, shopping = violet, health = red, education = teal, entertainment = pink, other = slate. Wallets: pink, orange, violet, sky. Person avatars cycle: sky, violet, orange, teal.

## 9. Screen patterns

| Pattern         | Screens                                                           | Structure                                                                                                                    |
| --------------- | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Header + cards  | most pages                                                        | page template + Header + Cards                                                                                               |
| With bottom bar | home, profile                                                     | page template with `pb-24` + BottomNav                                                                                       |
| Form page       | deposit, withdraw, transfer, add and edit pages, budget, password | Header + Card(s) with fields (`gap-4`) + FixedCTA                                                                            |
| Auth            | login, signup                                                     | Header (no back button) + Card with fields + primary Button + centered text link line (`text-sm font-normal`) |
| Bottom sheet    | add debt, record payment                                          | BottomSheet + fields + FixedCTA                                                                                              |

## 10. Final checklist (run before finishing any file)

- [ ] No `[` or `]` inside any className. No `#` colors, no gradients, no `hover:`, no `style` (except progress width).
- [ ] Text sizes only from section 1. Font weights only normal, semibold, bold.
- [ ] Radius only `rounded-xl`, `rounded-2xl`, `rounded-b-2xl`, `rounded-t-2xl`, `rounded-full`. Shadow only `shadow-sm` on cards.
- [ ] Spacing only 1, 2, 3, 4 plus the fixed layout values.
- [ ] Pages contain layout classes only. All colors, sizes, borders live in `components/ui`.
- [ ] Icon-only buttons have an `aria-label` and are at least `size-12`.

## 11. Prompt to paste into Copilot, Cline or any AI

```text
Follow DESIGN_GUIDELINE.md exactly. Use only the listed Tailwind classes. Do not use any value in square brackets, gradients, hover classes or inline styles. Pages may contain layout classes only; put all styling in the shared components from section 7. If a style is missing, add a component variant, not a new class in the page.
```
