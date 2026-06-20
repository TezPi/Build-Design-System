# TezPi Design System

A personal design system built on three principles — **empathy, simplicity, consistency**. It is a token-first, accessibility-led foundation for building well-branded interfaces, prototypes, and assets. Everything here is driven by CSS custom properties so a single re-point re-themes whole component families (including Light ↔ Dark).

> **Scope.** This is a *personal* system with no pre-existing product or proprietary brand. The visual direction (Cobalt primary, Geist type, cool-neutral grays, layered shadows) was authored to satisfy a strict technical spec, not to recreate an existing company.

---

## Sources & references

This system was assembled while studying the **`DESIGN.md`** documentation pattern popularised by Google Stitch and curated by VoltAgent. If you have access, explore these to build richer brand-specific designs:

- **VoltAgent / awesome-design-md** — https://github.com/VoltAgent/awesome-design-md
  A curated collection of 70+ real-world `DESIGN.md` files (Claude, Linear, Stripe, Apple, Notion, …). Each documents a brand's color, type, components, layout, elevation, do's/don'ts, and responsive behavior. Excellent reference for *how to describe* a design language to an AI agent. Browse it to inform any brand-specific work that extends this system.

No proprietary assets, fonts, or brand identities were copied from those files; they informed structure and documentation depth only.

---

## Design token architecture

Tokens are organised in **three tiers** (`tokens/`), all reachable from `styles.css`:

1. **Primitive** — raw, context-free values (`--primary-500`, `--neutral-200`, `--space-4`). Never used directly in components.
2. **Semantic** — meaning + theme awareness (`--surface-page`, `--text-heading`, `--brand`, `--danger`). These flip between Light and `[data-theme="dark"]`.
3. **Component** — narrow, component-scoped aliases (`--button-primary-bg`, `--input-border-focus`, `--card-shadow`). Components read *only* these.

**Rule: never hard-code a hex or a pixel.** Always reference a token.

| Concern | File | Highlights |
|---|---|---|
| Fonts | `tokens/fonts.css` | Geist + Geist Mono (Google-hosted — see *Caveats*) |
| Colors | `tokens/colors.css` | 5 ranges × 50–950, semantic roles, dark theme |
| Typography | `tokens/typography.css` | 16px base, Perfect-Fourth (1.333), fluid `clamp()` |
| Spacing/Grid | `tokens/spacing.css` | 4/8 scale, radii, breakpoints, 12-col, motion, z-index |
| Layout | `tokens/layout.css` | `.ds-container` + 12-col `.ds-grid` / `.ds-col-*` utilities |
| Shadows | `tokens/shadows.css` | Layered 3–6-layer elevation, sm→2xl |
| Components | `tokens/components.css` | Button/Input/Card/Badge/Switch/Alert tokens |
| Base reset | `tokens/base.css` | Element defaults wired to tokens |

---

## VISUAL FOUNDATIONS

**Overall vibe.** Calm, confident, and quiet. A light, airy, document-like canvas with one decisive brand color used sparingly. Nothing shouts; hierarchy comes from type scale and whitespace, not decoration. Think "considered product UI," not "marketing splash."

**Color.** A single exclusive brand hue — **Cobalt** (`--primary-600 #1a3df5`, reference 500 `#2f5cff`) — carries all primary action and focus. Neutrals are a *cool* grayscale (very slight blue cast) so surfaces read crisp rather than warm/muddy. Three status ranges (Danger red, Warning amber, Success green) appear only to communicate state. Color is used in small, intentional doses against generous neutral space. All text/icon pairings meet WCAG **4.5:1**; UI borders/backgrounds meet **3:1**.

**Surfaces & backgrounds.** Flat, solid surfaces — **no gradients, no images, no textures, no patterns** in the foundation. Page = `--surface-page` (near-white gray 50), cards = white `--surface-base` with a hairline `--border-subtle` (200) and a soft layered shadow. Sunken wells (code, inputs-at-rest) use the 100 tint. Dark theme inverts to near-black `neutral-950` page / `neutral-900` cards.

**Typography.** One family does the work: **Geist** (UI + display), **Geist Mono** (code, data, eyebrows). Base body 16px / line-height 1.5. Headings climb the **Perfect Fourth** ratio and scale fluidly via `clamp()`. Headings are bold (700), tight tracking (−0.02em, −0.04em on H1); body is regular with comfortable measure (~68ch). Monospace lowercase-uppercase eyebrows (`// 01 — label`) add a quiet technical accent.

**Corner radii.** Soft, not pill-y. Controls/cards sit at 8–12px (`--radius-md`/`--radius-lg`); small chips 6px; only badges and switches go fully round. Radius is consistent within a component family.

**Cards.** White surface + 1px subtle border + `--shadow-sm`. Interactive cards lift to `--shadow-md` and translate −2px on hover. No colored left-border accents, no heavy outlines.

**Elevation / shadows.** Never a single flat shadow. Every depth stacks **3–6 overlapping layers** at ~5–6% opacity with a desaturated blue-black hue (`220 40% 11%`) to mimic one realistic light source. Five depths: `sm` (resting cards) → `md` (dropdowns) → `lg` (popovers) → `xl` (drawers) → `2xl` (modals).

**Borders.** Hairline 1px is the default. `--border-subtle` (200) for dividers, `--border-default` (300) for inputs/cards, `--border-strong` (400) for emphasis. Focus borders switch to the brand.

**Animation & motion.** Subtle and quick. Default transition **150ms** ("Smart Animate") on an ease-standard curve `cubic-bezier(0.2,0,0,1)`. Used for hover/press background changes, focus rings, card lift, switch thumb travel. No bounces, no infinite loops, no parallax. All motion respects `prefers-reduced-motion`.

**Hover / press states.** Hover = **one token level brighter** (e.g. brand 600 → 500) plus, on cards, a lift. Press = **darker** (brand 600 → 700) **and shadow removed** for a "pushed-in" feel. Ghost/secondary hover = a faint neutral wash (`--surface-card`).

**Focus.** Always visible for keyboard users (`:focus-visible`): a 2px brand outline with 2px offset, or a 3px translucent brand ring (`--shadow-focus`) on inputs/buttons. Focus is never removed.

**Transparency & blur.** Used rarely. Modal overlay is `hsl(220 40% 11% / 0.45)`. Dark-theme subtle fills use `color-mix(... / 16%)`. No glassmorphism/backdrop-blur in the foundation.

**Layout.** Content respects a 12-column grid with a 24px gutter and a `--container-max` of 1280px. Use the opt-in utilities in `tokens/layout.css`: wrap in `.ds-container`, lay out with `.ds-grid` (`repeat(12, minmax(0,1fr))`), and span with `.ds-col-6` / responsive `.ds-col-md-4` / `.ds-col-lg-3`. Columns stack to full width below sm. Breakpoints: sm 640 / md 768 / lg 1024 / xl 1280 / 2xl 1536. **Flexbox/Grid with `gap` only** — never margin-based inline spacing. Fixed chrome (sidebars, topbars) is common in app surfaces.

**Imagery.** None shipped in the foundation — this is a UI system, not a marketing identity. When imagery is added, keep it cool-toned and uncluttered to match the neutral canvas.

---

## CONTENT FUNDAMENTALS

**Voice.** Plain-spoken, warm, and direct — a calm expert, never a hype machine. Empathy first: explain *why*, reduce anxiety, never blame the user.

**Person.** Address the reader as **"you"**; the product/brand is **"we"** sparingly. "You've shipped 24 designs." "We never share it."

**Casing.** **Sentence case** for everything — headings, buttons, labels, menu items. ("Save changes", not "Save Changes".) Reserve UPPERCASE only for small mono eyebrows/labels with wide tracking.

**Tone by context.**
- *Buttons* — short verb phrases: "Save changes", "Invite", "Delete workspace".
- *Helper text* — reassuring and specific: "We never share it."
- *Errors* — human and actionable, no codes: "That name is taken." / "Couldn't connect — check your network and retry."
- *Empty/positive states* — encouraging: "Welcome back. Press ⌘K to jump between projects."

**Numbers & punctuation.** Real numerals for data (24, 3, 5). Use the proper ellipsis (…) and en/em dashes. Avoid exclamation marks except genuine celebration.

**Emoji.** **Not used** in product UI. Iconography is SVG (see below).

**Anti-patterns.** No jargon, no filler stats, no "Lorem ipsum" in delivered work, no Title Case, no exclamation-heavy marketing tone.

---

## ICONOGRAPHY

- **Style.** Outline / stroked icons, **1.75px stroke**, round caps and joins, on a 24×24 grid — the [Lucide](https://lucide.dev) visual language. Rendered as inline `<svg>` with `stroke="currentColor"` so they inherit text color and theme automatically.
- **Why inline SVG.** No icon font, no sprite, no raster icons. Inline SVG keeps icons crisp, recolorable, and accessible (`aria-hidden` on decorative ones).
- **Sizing & spacing.** 16px in dense UI, 18–20px default, 24px for primary nav. Icon↔label gap is **10–12px** in buttons. Adjacent small (16px) icons keep a **≥8px** gap (WCAG 2.5.8).
- **Substitution flag.** The system does not ship a bundled icon set. For production, install **`lucide-react`** (or copy the SVGs you need into `assets/icons/`) and keep the 1.75 stroke. The Console UI kit hand-codes a handful of Lucide-style paths inline as a demonstration.
- **Emoji / unicode.** Emoji are not used as icons. A few unicode glyphs appear as typographic accents only (⌘, ×, ◦).

---

## Components

Reusable React primitives (read tokens, import only React). Public API = the PascalCase export, reachable on the compiled bundle namespace.

| Component | Dir | Summary |
|---|---|---|
| `Button` | `components/core/` | 4 intents × 3 sizes, 5 interaction states, icon slots |
| `Input` | `components/core/` | Label, helper/error, prefix/suffix, invalid state |
| `Card` | `components/core/` | Elevated surface + `Title`/`Body`/`Footer` slots |
| `Badge` | `components/core/` | Soft/solid status & category labels |
| `Switch` | `components/core/` | Accessible on/off toggle |
| `Alert` | `components/feedback/` | Inline contextual message banner |

Each ships `<Name>.jsx`, `<Name>.d.ts` (props + JSDoc), `<Name>.prompt.md` (usage), and a directory `@dsCard` showcase. See **Button** (`components/core/Button.prompt.md`) for the full anatomy: hug-contents sizing, 16/10px (balanced) or 32/24px (CTA) padding, 10–12px icon gap, and the five states.

## UI kits

- **`ui_kits/console/`** — *Settings Console*. An interactive account/workspace screen (sidebar + topbar + forms + cards + dark-mode toggle) composing every primitive. Open `ui_kits/console/index.html`.

## Foundation specimen cards

Small token specimens live in `guidelines/` and populate the **Design System** tab: color scales (primary, neutral, status, semantic), type (headings, body/weights, mono), spacing (scale, radii, ergonomics, elevation, 12-column grid).

---

## Root index / manifest

```
styles.css                  ← consumers link THIS (just @imports)
tokens/                     fonts, colors, typography, spacing, shadows, components, base
components/core/            Button, Input, Card, Badge, Switch (+ .d.ts, .prompt.md, card)
components/feedback/        Alert (+ .d.ts, .prompt.md, card)
guidelines/                 foundation specimen cards (Design System tab)
ui_kits/console/            interactive Settings Console kit
README.md                   this guide
SKILL.md                    Agent-Skills wrapper
```

*(The compiler generates `_ds_bundle.js`, `_ds_manifest.json`, `_adherence.oxlintrc.json` — do not edit.)*

---

## Caveats / substitutions

- **Fonts are Google-hosted** (`@import` of Geist / Geist Mono) — no self-hosted `@font-face` binaries are shipped, so the compiler reports "0 fonts." They render fine online. For offline/production use, self-host the woff2 files and replace the `@import` in `tokens/fonts.css` with `@font-face` rules.
- **No bundled icon set** — Lucide-style SVGs are referenced/inlined; install `lucide-react` or copy SVGs for production.
- **No real brand/product** — direction is original, authored to the spec.
