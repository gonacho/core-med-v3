# DESIGN-SPEC — Concept 2: Split-Screen Editorial

## Aesthetic Direction

A rigorous editorial split: the hero divides 50/50 along a clean vertical seam — left panel is absolute dark navy with high-density typography at its most deliberate, right panel is a full-bleed photography field with no overlay softening it. The vertical divide is a hard rule, not a gradient, and it repeats as the design language throughout: service cards use a two-column editorial structure, provider bios alternate text-left/image-right. This concept borrows from high-end legal and financial brand aesthetics — the kind of restraint that signals institutional confidence. Works especially well for OWCP/workers comp patients and attorney referral channels who need to trust the brand immediately. The editorial density communicates depth; the photography communicates care.

## Typography

- **Display font:** Barlow (Google Fonts) — weight 600/700/800/900 — condensed variant for H1
- **Body font:** DM Sans (Google Fonts) — weight 400/500
- **Type scale (rem):** 0.75 / 0.875 / 1.0 / 1.125 / 1.5 / 2.0 / 3.0 / 4.0 / 6.0 / 8.0
- **Hero H1 size class:** `text-7xl` (80px desktop, 42px mobile) — Barlow Condensed — weight 900 — tracking -0.02em
- **Section H2 size class:** `text-5xl` (48px desktop, 28px mobile) — Barlow — weight 800
- **H3:** 26px — Barlow — weight 700
- **Body:** 17px — DM Sans — weight 400 — line-height 1.7
- **Letter-spacing:** `-0.02em` hero H1 / `-0.01em` H2 / `0` body / `0.1em` uppercase eyebrow labels
- **Line-height:** `1.05` hero / `1.7` body
- **Eyebrow:** All caps, Barlow 600, 11px, 0.12em spacing, teal — used above every section headline

## Color System

- **Dark panel background:** `#0D1420` — slightly warmer than pure navy (approachable authority)
- **Primary teal accent:** `#0A7E9A` — CTAs, icons, eyebrow labels, divider line
- **Secondary accent (warm gold):** `#D4A853` — stat number highlights, featured badges, "Revenue Driver" service callouts
- **Mid-dark surface:** `#131E2E` — card backgrounds, nav dropdowns, footer columns
- **Text on dark:** `#FFFFFF`
- **Text on light:** `#0D1420`
- **Muted text:** `#6B8CA3` — captions, dates, meta
- **Vertical divider line:** `#0A7E9A` at 2px — appears in hero and section splits
- **Light section background:** `#F0F4F8` — alternating sections (max 20% of pages)
- **Brand-colored shadow:** `rgba(10, 126, 154, 0.12)` / `rgba(10, 126, 154, 0.25)` for large variant
- **Color-emphasis pattern:** neutral-with-pops — dark panels dominate; gold + teal appear at deliberate focal points

## Motion Vocabulary (emilkowalski-inspired, GSAP-implemented)

- **Hero entrance:** Typography-first sequence — eyebrow label fades in (`autoAlpha: 0 → 1`, `duration: 0.4`), then H1 lines animate in staggered (`y: 32 → 0`, `autoAlpha: 0 → 1`, `stagger: 0.08`, `ease: 'power3.out'`, `duration: 0.7`), then subheadline + CTAs (`y: 20 → 0`, `autoAlpha: 0 → 1`, `stagger: 0.1`, `delay: 0.5`). Right panel image fades from slight scale `1.05 → 1.0` with `autoAlpha: 0.3 → 1`, `duration: 1.0`, `ease: 'power2.out'` — simultaneous with H1 animation. Vertical divider line draws from top to bottom via `scaleY: 0 → 1`, `transformOrigin: top`, `duration: 0.6`, `delay: 0.2`.
- **Scroll reveals:** Section content enters from `x: -24, autoAlpha: 0` (left-aligned text blocks) or `x: 24, autoAlpha: 0` (right-aligned image panels) → target. `duration: 0.65`, `ease: 'power3.out'`, `scrollTrigger: { start: 'top 80%' }`.
- **Hover micro-interactions:**
  - Primary buttons: gold shimmer sweep on hover — `gsap.to('.btn-shimmer', { x: '200%', duration: 0.55, ease: 'power2.in' })` then reset.
  - Cards: Vertical teal divider line on left extends `scaleY: 0.3 → 1` on hover, `duration: 0.3`.
  - Provider headshots: Warm light scrim `opacity: 0 → 0.15` on card hover.
  - Text links: Underline scaleX reveal from left, `duration: 0.25`.
- **Section transitions:** Hard horizontal rule — 1px line in teal/30% opacity between sections. No clip-path curves. Section background alternation uses instant background-color swap, not gradient blends.
- **Modal / Drawer:** Mobile menu panel slides from right — `x: '100%' → 0`, `duration: 0.4`, `ease: 'expo.out'`; backdrop `autoAlpha: 0 → 1`. Drawer content staggers in after panel arrives: nav items from `x: 20, autoAlpha: 0` → target, `stagger: 0.04`, `delay: 0.35`.
- **Toast / Notification:** Sonner-style stack — form success card enters from `y: 80, autoAlpha: 0`, `ease: 'back.out(1.4)'`, `duration: 0.45`. Stacks if multiple.
- **Page transitions:** Horizontal wipe — teal bar sweeps right `x: '-100%' → '0%'` on `astro:before-swap`, then continues `x: '0%' → '100%'` on `astro:after-swap`. `duration: 0.35`, `ease: 'power4.inOut'`.
- **Stats counter:** Triggered by ScrollTrigger. Numbers count up via `textContent` animation, `duration: 1.8`, `ease: 'power2.out'`. Gold color on the number, white label below.

## Section Spacing Rules

- **Base grid:** 8px
- **Section padding:** `py-28` (112px) desktop / `py-20` (80px) tablet / `py-14` (56px) mobile
- **Container max-width:** `max-w-[1280px]` for grids / `max-w-[680px]` for body copy / `max-w-[1000px]` for hero text panel
- **Card gap:** `gap-8` (32px) — generous breathing room, editorial density not card density
- **Split ratio:** `60/40` for services section (text-heavy left, image right) / `50/50` for hero
- **Typography rhythm:** H2 → 24px spacer → body paragraph → 48px spacer → next element

## Component Pattern Library

- **Cards:** Clean `bg-[#131E2E]` surface + `border-l-2 border-teal-600` + `padding: 32px`. No clip-path. On hover: left border grows to `border-l-4`, card lifts `y: -4`, shadow deepens.
- **Primary buttons:** `bg-[#0A7E9A]` solid, square corners. Gold shimmer overlay on hover. Text: DM Sans 600, 14px, uppercase, `letter-spacing: 0.08em`. Height: 48px. Padding: `px-8`.
- **Secondary buttons (ghost):** `border-2 border-[#0A7E9A]` + `color: #0A7E9A` → on hover `bg-[#0A7E9A] color: white`. Smooth color fill.
- **Featured service callout:** `border-t-4 border-[#D4A853]` gold top border. Gold badge "Featured" in top-right corner. Larger card format.
- **Nav:** Fixed, `bg-[#0D1420]/98 backdrop-blur-lg`. Gold "Schedule Now" CTA button on right. Dropdown menus open with GSAP `y: -8 → 0`, `autoAlpha: 0 → 1`.
- **Footer:** Three-column. Dark `bg-[#080E1A]`. Teal horizontal rule at top. Location columns with address, phone, hours.
- **FAQ accordion:** Clean plus/minus toggle. Line draws in `height: 0 → auto` via GSAP. `ease: 'power2.inOut'`, `duration: 0.4`.
- **Provider card:** Headshot (square crop) + name + credentials + specialty. Editorial two-column layout on desktop, single column mobile.

## Anti-patterns for Concept 2

1. **No diagonal elements** — this concept uses strict verticals/horizontals only; diagonal clip-paths, angled dividers, or skewed blocks break the editorial character.
2. **No more than 2 accent colors visible at once** — teal for interactive elements, gold only for featured/revenue callouts. Do not mix both on the same card.
3. **No blurred glass-morphism cards** — backdrop-blur and translucent surfaces conflict with the editorial clarity; all surfaces are solid, opaque dark panels.
