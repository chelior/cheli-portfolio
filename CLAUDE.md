# Design System Rules

This is a Vite + React + Tailwind portfolio site (dark theme, `#090D16` canvas).
**User Creation** (`src/pages/CaseStudyUserCreationDoubleDiamond.jsx`) is the visual reference
for spacing and typography — when in doubt, match it. These rules exist so
every page (homepage + 4 case studies) stays visually consistent. Read this
before touching layout, typography, spacing, or adding a new section.

## Grid & layout

- Page container: `max-w-[1400px] mx-auto px-6 md:px-12` (yields 1304px of
  usable content width — see the comment in `src/index.css`).
- Two-column sections use the shared `.cs-split` class (defined in
  `src/index.css`): `grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16`. Always
  use `.cs-split` for a left/right split — never hand-roll `grid md:grid-cols-2`
  for this, so every left column ends and every right column starts on the
  same vertical line across the site.
- Standard section vertical padding: **`py-14 md:py-20`**. This is the one
  scale — don't introduce `py-16 md:py-24` or `py-20 md:py-28` for an ordinary
  content section. The one exception is `StatementBanner` (see below), which
  is deliberately taller (`py-20 md:py-28 min-h-[50vh]`) because it's a
  full-bleed mission-statement moment, not a content section.

## Typography scale

Two font families only: `font-heading` / `font-subheading` (DM Serif Display —
both map to the same CSS variable, so they're interchangeable; prefer
`font-subheading` for new h2/h3 section titles) and `font-body` / `font-label`
(Google Sans Flex). Never add a third.

| Role | Classes | Used for |
|---|---|---|
| Case study H1 | `text-[32px] sm:text-[42px] lg:text-[56px] font-extrabold tracking-tight leading-[1.1]` | The hero title on each case study page (sans, not serif) |
| Homepage H1 | `font-heading text-[9vw] sm:text-[64px] md:text-[112px] lg:text-[148px] leading-[1.05] md:leading-[0.95]` | `HeroSection.jsx` only — a categorically bigger, different treatment, not meant to match case study H1s |
| Section H2 ("standard") | `font-subheading text-[26px] md:text-[32px] leading-[1.2] tracking-[-0.02em]` | Most section titles ("Key Takeaways", "Research & Discovery", "Before & After", etc.) |
| Section H2/H3 ("feature") | `font-subheading text-[26px] md:text-[36px] leading-[1.15] tracking-[-0.02em]` | Narrative/statement subsections: "The Problem", "The Starting Point", "Detailed Design" |
| Card/item title | `font-heading text-[22px] tracking-[-0.02em]` | Titles inside Key Solutions cards, iteration cards |
| Takeaway card title | `font-subheading text-[24px] leading-[1.3] tracking-[-0.02em]` | Specifically the 3 (or 2) cards in `TakeawayGrid` |
| List item title | `font-heading text-base` or `text-[17px]` | Numbered research items, problem-list items |
| Eyebrow / label | `font-label text-[11px] tracking-widest uppercase text-[#F8FAFC]/45` | Small kicker above a "feature" heading |
| Body copy | `font-body text-[#94A3B8]` at `text-base`/`text-[16px]`, `leading-[1.7]` or `leading-relaxed` | Paragraphs |

**Heading levels must nest properly: h1 → h2 → h3 → h4, no skipping.** A
numbered research/challenge item directly under a section's h2 is an **h3**,
not an h4 — h4 is reserved for a heading nested one level deeper (e.g. inside
an h3'd subsection). This was a real bug fixed in Nov 2026 (several h2→h4
skips across DevHub/Sdarim/InSightec) — don't reintroduce it.

## Spacing scale

- Eyebrow → heading: `mb-5` (eyebrow's own margin).
- Heading → subtitle paragraph: `mb-2` on the heading.
- Subtitle paragraph → next block: `mb-12 md:mb-16`.
- Heading with no subtitle → next block: `mb-12` (wrap in a div with that
  className; don't put it on the heading itself).
- Card grids: `gap-8`.

## Shared components (use these, don't duplicate)

These were extracted in Nov 2026 specifically because the same markup was
hand-rolled with small drifts on 3-4 pages each. Always reach for these first;
only hand-roll a header/section if it genuinely doesn't fit.

- **`SectionHeader`** (`src/components/portfolio/SectionHeader.jsx`) — eyebrow
  (optional) + heading + subtitle (optional). `size="standard"` (default) or
  `size="feature"`. `as="h2"` (default) or `as="h3"`. Use this for every plain
  section header on the site.
- **`StatementBanner`** — the full-bleed colored "The Challenge" banner with a
  "How might we…" question. One per case study, at most.
- **`BeforeAfterBlock`** — the "Before & After" section (header + drag slider
  + optional before/after one-line captions).
- **`TakeawayGrid`** — the "Key Takeaways" section. Column count auto-adapts
  to 2 or 3 items; pass `accent` (the case study's hex color) for the hover
  state.
- **`PrototypeSection`** — the "Final Experience" / live-prototype section
  (eyebrow + live badge + heading + subtitle + optional "Try it yourself"
  instructions + expand-to-fullscreen + the embedded prototype). Used by
  every case study with a live embedded prototype.

If you add a 4th/5th case study, start by composing these — don't copy-paste
a `<section>` from an existing page.

## Accent colors (per case study)

Each case study has one accent color used for its CTA, hover states, and
`StatementBanner`/badge backgrounds. Never hardcode another page's accent.

| Case study | Accent |
|---|---|
| User Creation | `#F17E63` |
| DevHub | `#FF4E7E` |
| Sdarim | `#0077FF` |
| InSightec | `#B47AFF` |

For a dynamic hover color inside a shared component, don't write a Tailwind
arbitrary-value class with an interpolated hex (`` `group-hover:text-[${accent}]` ``)
— Tailwind's JIT scanner won't generate CSS for a runtime value. Instead set a
CSS variable via `style={{ "--accent": accent }}` and reference it with a
*literal* class like `group-hover:text-[var(--accent)]` (see `TakeawayGrid.jsx`).
Tailwind 3.4+ supports opacity modifiers on CSS variables (`bg-[var(--accent)]/10`).

## Things to avoid

- **No `whileInView` / scroll-reveal animations.** Removed site-wide in Nov
  2026 per explicit request — every section renders at full opacity
  immediately, no fade-in/slide-up on scroll. Don't reintroduce `initial` +
  `whileInView` + `viewport` on a `motion.*` element. Mount-triggered
  animations (`animate`, used directly, e.g. the hero's entrance) and
  interactive transitions (`whileHover`, `whileTap`, `AnimatePresence` for
  modals/toggles, the before/after slider's drag) are fine and expected —
  the rule is specifically about scroll-triggered reveals.
- **No new font families.** Two families, period (see Typography above).
- **No bespoke section padding.** Use `py-14 md:py-20` unless you're building
  a `StatementBanner`-style full-bleed moment.
- **No duplicated "Before & After" / "Key Takeaways" / "Challenge banner"
  markup.** Use the shared components.
- **Don't drop heading levels** to get a particular font size — if you need a
  smaller/bigger look at the correct semantic level, add a size variant to
  `SectionHeader` rather than, say, using an h4 for what is semantically an
  h3.

## Known remaining drift (not yet unified)

Called out here so it isn't mistaken for "the standard" if you're pattern-matching:

- Hero sections (UserCreation/DevHub/Sdarim hand-roll their hero; InSightec
  uses the shared `CaseStudyHero.jsx`). Not unified — higher risk, out of
  scope for the Nov 2026 pass.
- InSightec's "Key Solutions & Design Decisions" cards use a 20px card title
  with no responsive step, slightly different from the `TakeawayGrid`/Key
  Solutions 22-24px scale elsewhere. Left as-is; low visual impact.
