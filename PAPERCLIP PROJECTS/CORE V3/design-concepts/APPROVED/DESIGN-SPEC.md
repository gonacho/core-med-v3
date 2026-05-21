# DESIGN-SPEC — Editorial Luxury Design System
*(Approved and implemented — COR-110. Supersedes Concept 3: Full-Bleed Immersive.)*

## Aesthetic Direction

Editorial authority meets clinical warmth. The system draws from luxury print publishing — DM Serif Display headlines at large scale, generous white space, a restrained two-accent color system (navy + brick red), and an alternating section rhythm that creates breathing room without visual monotony. The hero uses a full-viewport dark navy field with an editorial headline at optical-center, a stats bar anchored at the bottom, and a photography overlay at reduced opacity for depth without distraction. Every interaction is purposeful: GSAP entrance reveals are quick and confident, not theatrical. The result reads as authoritative to both patients and referring physicians — premium without being cold.

## Typography

- **Display font:** DM Serif Display (Google Fonts) — `ital@0;1` — weight 400 (the font has no variable weight; italic variant used for pull-quotes and accent headings)
- **Body font:** DM Sans (Google Fonts) — opsz 9..40 — weights 300 / 400 / 500 / 600
- **Type scale (rem):** 0.6875 / 0.75 / 0.875 / 1.0 / 1.125 / 1.5 / 2.0 / 3.0 / 4.0 / 5.0
- **Hero H1 class:** `.hero-h1` — DM Serif Display — weight 400 — `font-size: clamp(48px, 6vw, 80px)` — `line-height: 1.1` — `letter-spacing: -0.01em` — no uppercase transform
- **Section H2 class:** `.section-h2` — DM Serif Display — weight 400 — `font-size: clamp(30px, 4vw, 52px)` — `line-height: 1.15` — color `#004A98`
- **H3:** DM Serif Display — weight 400 — `font-size: clamp(22px, 2.5vw, 32px)`
- **Body:** DM Sans — weight 400 — 18px — `line-height: 1.65` — color `#414A4C`
- **Eyebrow class:** `.eyebrow` — DM Sans — weight 500 — 11px — `letter-spacing: 0.2em` — ALL CAPS — color `#DB504A`
- **Letter-spacing:** `-0.01em` hero / `0` H2 and body / `0.2em` eyebrow / `0.01em` buttons
- **Font smoothing:** `-webkit-font-smoothing: antialiased`

## Color System

- **Brand primary:** `#004A98` — navy blue — primary buttons, H2 color, left-border accents, schema sameAs link color
- **Brand accent:** `#DB504A` — brick red — eyebrow labels, CTA buttons, star fills, category accent lines
- **Brand soft:** `#C5D5E4` — powder blue — dividers, card borders, muted metadata text
- **Brand dark:** `#1A2332` — dark navy — hero background, dark section backgrounds, nav scrolled state
- **Brand body:** `#414A4C` — warm charcoal — all body text on light backgrounds
- **Section light:** `#F5F5F5` — warm off-white — alternating light section background
- **Section white:** `#FFFFFF` — card backgrounds, alternating pure-white sections
- **Section dark:** `#1A2332` — dark section bg, white text on dark
- **Color-emphasis pattern:** primary-heavy — navy dominates structural elements; brick red is the attention accent used sparingly (eyebrows, stars, CTA buttons)
- **CSS custom properties:**
  ```css
  --brand-primary: #004A98;
  --brand-accent: #DB504A;
  --brand-soft: #C5D5E4;
  --brand-dark: #1A2332;
  --brand-body: #414A4C;
  --color-primary-rgb: 0, 74, 152;
  --color-accent-rgb: 219, 80, 74;
  --header-height: 72px;
  --stats-bar-height: 72px;
  ```

## Motion Vocabulary (emilkowalski-inspired, GSAP-implemented)

- **Hero entrance:** H1 words enter from `y: 48, autoAlpha: 0` → target, `stagger: 0.07`, `ease: 'power4.out'`, `duration: 0.8`, `delay: 0.3`. Subtitle/eyebrow: `y: 24, autoAlpha: 0` → target, `delay: 0.7`. CTA buttons: `y: 20, autoAlpha: 0` → target, `stagger: 0.1`, `delay: 0.9`. Stats bar: `y: 32, autoAlpha: 0` → target, `duration: 0.6`, `delay: 1.1`.
- **Scroll reveals:** `.section-reveal` / `.reveal-item` elements — `y: 30, autoAlpha: 0` → target, `duration: 0.65`, `ease: 'power3.out'`, `scrollTrigger: { start: 'top 88%' }`. Card grids stagger `0.08`. Section headings `0.04`.
- **Page transitions:** Blue iris — `clip-path: circle(0% at 50% 50%) → circle(150%)` on navigate, `duration: 0.5`, `ease: 'power4.inOut'`. Handled by `.page-transition-iris` div with `background: #004A98`.
- **Nav scroll behavior:** Header starts transparent. After 80px scroll, transitions to `rgba(26, 35, 50, 0.95)` + `backdrop-filter: blur(16px)` via ScrollTrigger or scroll listener. Class `.scrolled` applied to `#site-header`.
- **Hover micro-interactions:**
  - Primary buttons (`.btn-primary`): `background: #003a7a` + `box-shadow: 0 4px 20px rgba(0,74,152,0.3)`, `transition: 0.25s ease`.
  - CTA buttons (`.btn-cta`): `background: #c2403a` + `box-shadow: 0 4px 20px rgba(219,80,74,0.3)`.
  - Service cards: scale `1.0 → 1.02` + `box-shadow` depth increase, `ease: 'power2.out'`, `duration: 0.3`.
  - Image-backed cards: subtle `y: -4` lift, `duration: 0.25`.
- **Mobile menu:** Drawer slides in from right — `x: '100%' → 0`, `ease: 'power3.inOut'`, `duration: 0.45`. Overlay fades `autoAlpha: 0 → 1`. Nav links stagger from `x: 20, autoAlpha: 0` → target, `stagger: 0.06`, `delay: 0.3`.
- **Form success toast:** Enters from bottom `y: 80, autoAlpha: 0` → `y: 0, autoAlpha: 1`, `ease: 'back.out(1.7)'`.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` — all GSAP tweens skipped, elements shown at `opacity: 1, transform: none` immediately.

## Section Spacing Rules

- **Base grid:** 8px
- **Hero:** `100svh` or `min-h-[100svh]` — no top padding (nav is fixed and transparent)
- **Section padding:** `py-24` (96px) desktop standard / `py-20` (80px) for tighter sections / `py-32` (128px) for feature sections
- **Container max-width:** `.container-lg` → `max-w-[1280px] mx-auto px-6 lg:px-8` for grids / `.container-prose` → `max-w-[700px]` for body copy
- **Card gap:** `gap-6` (24px) standard / `gap-8` (32px) for feature card grids
- **Stats bar:** Fixed height `72px` (`--stats-bar-height`), anchored to hero bottom or below hero, `z-index: 50`
- **Section alternation rhythm:** dark (hero) → light → white → dark → light → white → ... Sections never repeat the same background consecutively

## Component Pattern Library

- **Standard cards (`.card`):** `background: #FFFFFF; border: 1px solid #C5D5E4; box-shadow: 0 2px 20px rgba(0,74,152,0.08); border-radius: 16px`
- **Glass cards (`.glass-card`):** Used on dark section backgrounds — `background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12); backdrop-filter: blur(8px); border-radius: 16px`
- **Accent-border cards:** `border-left: 4px solid #004A98` on white background — used for testimonials and feature highlights
- **Primary buttons (`.btn-primary`):** `background: #004A98; color: #fff; border-radius: 9999px; padding: 14px 32px; font: 600 15px DM Sans`
- **CTA buttons (`.btn-cta`):** `background: #DB504A; color: #fff; border-radius: 9999px; padding: 14px 32px; font: 600 15px DM Sans`
- **Secondary buttons (`.btn-secondary`):** Outline, `border: 1.5px solid rgba(255,255,255,0.6)` — for use on dark backgrounds
- **Secondary on light (`.btn-secondary-blue`):** `border: 1.5px solid #004A98; color: #004A98` → hover fills navy
- **Stats bar (`.stats-bar`):** `background: rgba(26,35,50,0.95); backdrop-filter: blur(12px); height: 72px` — stat number in `font-display text-white text-3xl`, label in `text-xs uppercase text-white/60`
- **Service category cards:** Image-backed hero at `min-h-[280px]` with `linear-gradient(to top, #1A2332 25%, transparent 70%)` overlay — service name at bottom, icon top-right
- **Provider cards:** Headshot at `aspect-[3/4]`, `object-fit: cover`, name + credentials overlay slides from `y: 20` on hover
- **FAQ accordion:** Height animates open/close via GSAP. Question turns navy on open, chevron rotates 180°. Answer fades in `delay: 0.1` after height animates.
- **Section dividers (`.SectionDivider`):** SVG wave variant (`variant="wave"`) — `fromDark` prop controls wave color for clean light↔dark transitions
- **At-a-glance bar:** Horizontal row of 4–5 stats below hero — icon + label + value, separated by vertical `|` dividers, `background: #1A2332`

## Anti-patterns for Editorial Luxury

1. **No uppercase hero H1** — DM Serif Display is designed for mixed-case editorial headlines; all-caps kills the serif character.
2. **No gradient buttons** — solid navy (`#004A98`) and solid brick red (`#DB504A`) are the button system; gradient buttons belong to Concept 3 (Full-Bleed Immersive) and must not bleed in.
3. **No teal or electric-cyan accents** — the `#0A7E9A` / `#14D4EE` palette is Concept 3. Only `#004A98` (navy) and `#DB504A` (brick red) are the two-accent palette.
4. **No fabricated testimonials** — testimonials section only renders when real GBP reviews are injected via content frontmatter (COR-112 HF-1).
5. **No `src/utils/schema.ts`** — schemas are individual `.astro` components in `src/components/schemas/`.
6. **No motion/react or framer-motion** — GSAP only for all animations.
