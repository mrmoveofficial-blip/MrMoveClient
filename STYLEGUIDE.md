# Mr.Move — Style Guide

LEGO-inspired moving marketplace for Israel. RTL-first (Hebrew default), supports EN.

---

## 1. Color Palette

All tokens are defined in `src/app/globals.css` via `@theme` and available as Tailwind classes.

| Token | Hex | Class | Usage |
|---|---|---|---|
| Brand Blue | `#1B5BAE` | `bg-brand-blue` / `text-brand-blue` | Header bg, primary buttons, headings |
| Brand Blue Light | `#2570D4` | `bg-brand-blue-light` | Button hover state |
| Brand Blue Dark | `#123D7A` | `bg-brand-blue-dark` | Active/pressed state |
| Brand Red | `#C4222A` | `bg-brand-red` | CTA buttons, tender timer, alerts |
| Brand Red Light | `#E03038` | `bg-brand-red-light` | Red button hover |
| Brand Yellow | `#F5C400` | `bg-brand-yellow` | Logo text, selected state, rating badges, highlights |
| Brand Yellow Light | `#FFD633` | `bg-brand-yellow-light` | Yellow hover |
| Brand Black | `#1A1A1A` | `bg-brand-black` | Footer bg, LEGO outlines, body text |
| Brand White | `#FFFFFF` | `bg-brand-white` | Page background |
| Brand Gray | `#F4F4F4` | `bg-brand-gray` | Section backgrounds, card bg |
| Brand Gray Dark | `#E0E0E0` | `bg-brand-gray-dark` | Dividers, muted text |

### Colour Rules
- **Blue** — navigation, trust elements, carrier cards
- **Red** — urgency only (CTA "Order Now", countdown timer, error states)
- **Yellow** — active/selected state, star ratings, hover glow on 3D items
- **Never** use red and yellow together at large scale (too aggressive)

---

## 2. Typography

Fonts are loaded via `next/font/google` in `src/app/[locale]/layout.tsx`.

| Variable | Font | Weights | Usage |
|---|---|---|---|
| `--font-brand` → `font-brand` | **Nunito** | 400 / 600 / 700 / 800 / 900 | Logo, nav links, headings, button labels, any Latin/Cyrillic brand text |
| `--font-body` → `font-body` | **Heebo** | 400 / 500 / 600 / 700 / 800 | Body copy, descriptions, Hebrew UI text |

### Scale

```
text-xs    — 12px  — legal footnotes, meta labels
text-sm    — 14px  — nav links, badges, table cells
text-base  — 16px  — body paragraph
text-lg    — 18px  — card subtitle, section lead
text-xl    — 20px  — section title
text-2xl   — 24px  — page heading h2
text-3xl   — 30px  — hero h1
text-4xl   — 36px  — homepage hero
```

### Conventions
- **Logo / Brand name**: `font-brand font-black uppercase tracking-tight text-brand-yellow`
- **Section headings**: `font-brand font-bold` or `font-extrabold`
- **Body text**: `font-body font-normal` — Heebo renders Hebrew natively
- **CTA labels**: `font-brand font-bold uppercase tracking-wide`

---

## 3. LEGO 3D Shadow System

Defined in `@theme` as CSS custom props; use as Tailwind arbitrary values.

```css
--shadow-lego:       4px 4px 0px #1A1A1A   /* default card/button depth */
--shadow-lego-sm:    2px 2px 0px #1A1A1A   /* small badges, tags */
--shadow-lego-hover: 6px 6px 0px #1A1A1A   /* hover: element "lifts" */
```

Usage pattern for a LEGO-style button:
```tsx
<button className="
  bg-brand-red text-brand-white
  font-brand font-bold uppercase
  border-2 border-brand-black rounded-lego
  [box-shadow:var(--shadow-lego)]
  hover:[box-shadow:var(--shadow-lego-hover)] hover:-translate-y-0.5
  active:[box-shadow:var(--shadow-lego-sm)] active:translate-y-0.5
  transition-all
">
  Order Now
</button>
```

Usage pattern for a LEGO-style card:
```tsx
<div className="
  bg-brand-white
  border-2 border-brand-black rounded-lego
  [box-shadow:var(--shadow-lego)]
  hover:[box-shadow:var(--shadow-lego-hover)] hover:-translate-y-1
  transition-all p-4
">
```

---

## 4. Border & Radius

| Token | Value | Usage |
|---|---|---|
| `rounded-lego` | `0.375rem` | All cards, buttons, badges |
| `border-2 border-brand-black` | 2px solid #1A1A1A | Card/element outline (LEGO stud effect) |
| `border-4 border-brand-black` | 4px solid #1A1A1A | Header/footer thick border |
| `border-4 border-brand-yellow` | 4px solid #F5C400 | Footer top accent border |

---

## 5. RTL / LTR Rules

The `dir` attribute is set on `<html>` in `src/app/[locale]/layout.tsx`:
- `he` → `dir="rtl"`
- `en` → `dir="ltr"`

### Tailwind logical property classes to use instead of physical ones

| Avoid (physical) | Use instead (logical) |
|---|---|
| `ml-*` / `mr-*` | `ms-*` / `me-*` (margin-start / margin-end) |
| `pl-*` / `pr-*` | `ps-*` / `pe-*` (padding-start / padding-end) |
| `left-*` / `right-*` | `start-*` / `end-*` |
| `text-left` / `text-right` | `text-start` / `text-end` |
| `border-l-*` / `border-r-*` | `border-s-*` / `border-e-*` |

### Header exception
The `<header>` has `dir="ltr"` pinned to it. This prevents the logo-nav-switcher layout from flipping when the page direction changes. Text inside still renders in the correct script.

### Phone number
Always wrap phone numbers in `dir="ltr"` to prevent digit reversal in RTL context:
```tsx
<span dir="ltr">+972 53 929 0370</span>
```

---

## 6. Spacing System

Standard Tailwind scale. Key values used throughout:

| Class | Value | Common use |
|---|---|---|
| `gap-1` | 4px | Language switcher button gap |
| `gap-4` | 16px | Footer items, form fields |
| `gap-6` | 24px | Nav links spacing |
| `p-4` | 16px | Card inner padding |
| `px-4 sm:px-6 lg:px-8` | responsive | Page container horizontal padding |
| `max-w-7xl mx-auto` | 1280px centered | All page-level containers |

---

## 7. Component Inventory

| Component | Location | Type |
|---|---|---|
| `<Header>` | `src/widgets/header/` | Server Component |
| `<Footer>` | `src/widgets/footer/` | Server Component |
| `<LocaleSwitch>` | `src/features/locale-switch/` | **Client** Component |
| `cn()` utility | `src/shared/lib/cn.ts` | Helper (`clsx` + `tailwind-merge`) |

---

## 8. File / Import Conventions (FSD)

```
src/
  app/          Next.js routing only — thin layer
  widgets/      Composite blocks: Header, Footer, TenderCard
  features/     User interactions: LocaleSwitch, OrderForm, BidButton
  entities/     Business models: Order, Mover, Bid
  shared/
    ui/          Primitive UI: Button, Card, Badge
    lib/         Utilities: cn, formatPrice
    config/      Constants: siteConfig
    navigation   next-intl createNavigation export
```

Import order within a file:
1. React / Next.js
2. Third-party libraries
3. `@/widgets/…`
4. `@/features/…`
5. `@/entities/…`
6. `@/shared/…`

Cross-layer rule: **lower layers cannot import from higher layers.**
`shared` → `entities` → `features` → `widgets` → `app` (one direction only).
