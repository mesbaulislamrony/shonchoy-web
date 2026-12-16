# Project Design & Engineering Guideline

## 1. Scope & Safety

- Modify ONLY the files directly relevant to the requested task unless explicitly asked to refactor across the repository.
- Keep existing business logic, copy, routes, and layouts intact during targeted refactors.
- Do not change unrelated functionality or introduce silent database triggers for business/balance logic.

## 2. UI, Styling & Icons

- Use standard Tailwind utility classes and the approved design tokens below.
- Global defaults (`text-sm`, `font-normal`, base background, and text color) are defined in `app/globals.css`; do NOT re-declare them in pages or components unless a specific override is needed.
- Do NOT use arbitrary bracket values (such as `min-h-[48px]`, `px-[14px]`, `-mt-[38px]`, `bg-white/[0.18]`), inline `style` attributes (except dynamic progress width if needed), or template-string class names (such as `bg-${color}-100`).
- Use `lucide-react` icons directly (such as `<Calendar />`, `<X />`, `<ArrowLeft />`) without extra `className` props unless layout alignment strictly requires it.
- Do NOT write inline `<svg>` blocks in feature components.

## 3. Code Quality & Formatting

- Write clean, typed, maintainable code matching existing project conventions.
- Follow project formatting rules (Prettier configuration and `npm run format`) without making unrelated edits.
- When updating UI, standardize inconsistent classes to match the tokens below instead of inventing new variants.

## 4. Approved Design Tokens & Usage

### Typography & Text Sizes

- **Allowed text sizes:** `text-xs`, `text-sm` (default in `globals.css`), `text-lg`, `text-2xl`
- **Allowed font weights:** `font-normal` (default in `globals.css`), `font-semibold` (use for emphasis, titles, buttons, and active states)

### Colors (Semantic & Neutral)

- **Primary / Positive:** `emerald-700`, `emerald-100` (use for primary actions, active states, and positive amounts/text)
- **Negative / Destructive:** `red-600` (use for negative amounts, errors, and destructive actions)
- **Neutral Surface & Text:** `white`, `slate-100` (page/subtle background & borders), `slate-300` (inactive/disabled controls), `slate-600` (secondary text/labels), `slate-900` (primary text)

### Radius, Border & Shadow

- **Radius:** `rounded-xl` (default for cards and controls), `rounded-full` (pills, circles, avatars); avoid bare `rounded`
- **Border:** `border border-slate-100` as the standard border
- **Shadow:** `shadow-md` as the standard elevation shadow; avoid mixing shadow levels or bare `shadow`

### Spacing & Sizing Scale

- **Spacing scale:** `1`, `2`, `3`, `4`, and `24` (for `gap-*`, `p-*`, `px-*`, `py-*`, `m-*`, `mt-*`, `mb-*`, `pb-*`)
- **Control sizing:** `h-12` / `size-12` for interactive targets and inputs, `h-16` for bottom navigation/large tiles

## 5. AI Instruction for UI Correction

When reviewing or updating UI files, apply the rules and tokens above consistently across the project. Rely on global defaults from `globals.css` instead of repeating them in pages, remove arbitrary bracket values and conflicting classes, and use `lucide-react` icons while keeping existing behavior and text intact.
