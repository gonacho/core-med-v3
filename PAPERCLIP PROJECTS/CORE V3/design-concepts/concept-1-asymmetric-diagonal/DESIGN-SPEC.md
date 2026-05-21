# DESIGN-SPEC — Concept 1: Asymmetric Diagonal

## Aesthetic Direction

A high-tension composition built on diagonal energy. The hero splits along a sharp diagonal clip-path: the left two-thirds hold the headline and CTAs against a deep navy field (#0A0F1E), while the medical photography bleeds off the right edge — physically breaking the grid. This is a deliberate compositional imbalance that forces the eye to read left-to-right with intent. Every structural element — section dividers, card borders, stat blocks — repeats the diagonal motif. The result is a site that feels engineered and purposeful, not templated. Best for converting patients who have been through multiple providers and want to feel they've found something genuinely different.

## Typography

- **Display font:** Space Grotesk (Google Fonts) — weight 700/800/900
- **Body font:** Inter (Google Fonts) — weight 400/500
- **Type scale (rem):** 0.75 / 0.875 / 1.0 / 1.125 / 1.5 / 2.0 / 3.0 / 4.0 / 6.0 / 8.0
- **Hero H1 size class:** `text-8xl` (96px desktop, 48px mobile) — weight 900
- **Section H2 size class:** `text-5xl` (48px desktop, 30px mobile) — weight 800
- **H3:** 28px — weight 700
- **Body:** 17px — weight 400 — line-height 1.65
- **Letter-spacing:** `-0.04em` hero / `-0.02em` H2-H3 / `0` body / `0.08em` uppercase eyebrow labels
- **Line-height:** `1.0` hero (tight, aggressive) / `1.65` body
- **Uppercase eyebrow:** All caps, 11px, letter-spacing 0.12em, teal color — precedes every section H2

## Color System

- **Dark background:** `#0A0F1E` — dominant (60%+ of every screen)
- **Primary teal accent:** `#0A7E9A` — CTAs, highlights, diagonal slash element, links
- **Secondary accent (electric teal):** `#0DE3F7` — hover states, stat numbers, underline reveals
- **Mid-dark surface:** `#111827` — card backgrounds, nav dropdowns, footer
- **Text on dark:** `#FFFFFF` — pure white (no off-white)
- **Text on light:** `#0A0F1E`
- **Muted text:** `#94A3B8` — captions, meta, breadcrumbs
- **Gradient overlay:** `linear-gradient(135deg, #0A0F1E 55%, transparent 100%)` — for image sections
- **Brand-colored shadow:** `rgba(10, 126, 154, 0.15)` for `shadow-brand` / `rgba(10, 126, 154, 0.30)` for `shadow-brand-lg`
- **Color-emphasis pattern:** primary-heavy — dark navy 60%+, teal as the single focal accent

## Motion Vocabulary (emilkowalski-inspired, GSAP-implemented)

- **Hero entrance:** Headline split by word — each word translates from `y: 40, autoAlpha: 0` → `y: 0, autoAlpha: 1` with stagger `0.06s`, `ease: 'power3.out'`, `duration: 0.65`. Diagonal slash draws in via `clipPath` from `inset(0 100% 0 0)` → `inset(0 0% 0 0)`, `duration: 0.8`, `ease: 'power4.inOut'`, triggers after word reveal. CTAs fade up with `y: 20, autoAlpha: 0` → target, `duration: 0.5`, `stagger: 0.08`, `delay: 0.6`.
- **Scroll reveals:** `gsap.from(el, { y: 30, autoAlpha: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: { start: 'top 80%', toggleActions: 'play none none reverse' } })`
- **Hover micro-interactions:**
  - Primary buttons: GSAP shine sweep — `gsap.to('.shine', { x: '200%', duration: 0.6, ease: 'power2.in' })` on mouseenter; reset on mouseleave
  - Cards: `gsap.to(card, { y: -6, duration: 0.3, ease: 'power2.out' })` + box-shadow grow via CSS custom property transition
  - Text links: pseudo-element underline `scaleX: 0 → 1`, `transformOrigin: left`, `duration: 0.3`, `ease: 'power2.out'`
  - Nav links: teal `backgroundColor` line slides up from bottom via CSS clip-path, GSAP-triggered
- **Section transitions:** Diagonal SVG divider (same 135deg angle) between every section pair. Dark→ light uses `clip-path: polygon(0 0, 100% 0, 100% 85%, 0 100%)`.
- **Modal / Drawer:** Mobile menu slides in from right — `x: '100%' → 0`, `duration: 0.45`, `ease: 'power4.out'`; scrim fades `autoAlpha: 0 → 0.7` in parallel. Close reverses.
- **Toast / Notification:** Contact form success — card enters from `y: 60, autoAlpha: 0` → `y: 0, autoAlpha: 1`, `ease: 'back.out(1.7)'`, `duration: 0.5`.
- **Page transitions:** Full-screen navy overlay — `scaleY: 0 → 1` (origin bottom) on `astro:before-swap`, `scaleY: 1 → 0` (origin top) on `astro:after-swap`, `duration: 0.4`, `ease: 'power4.inOut'`.
- **Stats counter:** `gsap.from(counter, { textContent: 0, duration: 1.5, ease: 'power2.out', snap: { textContent: 1 }, scrollTrigger: { start: 'top 85%' } })`

## Section Spacing Rules

- **Base grid:** 8px
- **Section padding:** `py-24` (96px) desktop / `py-16` (64px) tablet / `py-12` (48px) mobile
- **Container max-width:** `max-w-[1280px]` for grids / `max-w-[720px]` for body text / `max-w-[900px]` for section intros
- **Card gap:** `gap-6` (24px) — no gapless bento for this concept (diagonal cards have defined edges)
- **Between section headline and content:** `mt-16` (64px)
- **Diagonal clip overhang:** `-mt-12` negative margin to overlap adjacent section

## Component Pattern Library

- **Cards:** Dark surface `bg-[#111827]` + `border-l-4 border-teal-500` + `shadow-brand-lg` + subtle diagonal top-right corner clip via `clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)`. On hover: `y: -6` + shadow growth.
- **Primary buttons:** `bg-teal-600` + gradient `from-[#0A7E9A] to-[#0DE3F7]` + GSAP shine sweep overlay. Sharp corners (`border-radius: 0`). Uppercase text, 13px, `letter-spacing: 0.1em`, `font-weight: 700`.
- **Secondary buttons:** Outline only — `border-2 border-white/40` → `border-white` on hover + `bg-white/5 → bg-white/10`. No shine, just border fill.
- **Ghost / text links:** Teal with underline reveal from left on hover.
- **Nav:** Fixed, `bg-[#0A0F1E]/95 backdrop-blur-xl`. Logo left. Services / Conditions dropdowns center-left. "Schedule Now" CTA button right. Diagonal accent bar at very bottom of nav (2px, teal gradient).
- **Footer:** Dark `bg-[#050810]` — two-column layout on desktop. Teal diagonal divider above.
- **FAQ accordion:** Plus icon → minus via `rotation: 0 → 45deg`, `duration: 0.3`. Content height `0 → auto` via GSAP height animation. Text fades in with `duration: 0.2`, `delay: 0.15`.
- **Service cards:** Icon in teal circle + service name in H3 + 1-2 line desc + "Learn More →" link with underline reveal.
- **Stat blocks:** Large number in `text-8xl`, `color: #0DE3F7`, counter animation. Label in `text-sm`, uppercase, muted.

## Anti-patterns for Concept 1

1. **No centered hero text** — this concept is asymmetric-left only; centering breaks the compositional tension.
2. **No rounded corners on structural elements** — cards, buttons, dividers use sharp angles and clip-paths; `border-radius > 4px` is forbidden on major UI surfaces.
3. **No CSS @keyframes for main animations** — every entrance, transition, and hover effect is GSAP. CSS `@keyframes` only for micro-utilities (shimmer, draw-check on form success icon).
