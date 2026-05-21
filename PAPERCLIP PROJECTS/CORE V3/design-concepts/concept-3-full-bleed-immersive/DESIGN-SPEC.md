# DESIGN-SPEC — Concept 3: Full-Bleed Immersive

## Aesthetic Direction

Maximum visual presence — the hero is the entire viewport, medical photography blown up edge-to-edge with a deep gradient overlay ensuring text legibility. The headline is centered, oversized, and placed at optical-center vertical. A horizontal stats bar locks to the bottom of the viewport, creating a natural anchor and reducing scroll anxiety. This is a kinetic, cinematic concept: every scroll interaction reveals something new — parallax image layers, sticky section headers that pin and swap, counter animations that feel like scoreboard reveals. It makes an immediate visual statement that works especially well for patients searching on mobile who encounter it mid-scroll on Google. The immersive photography tells the "this is real care, with real people" story before a single word is read.

## Typography

- **Display font:** Barlow Condensed (Google Fonts) — weight 700/800/900 — uppercase tracking for hero
- **Body font:** Inter (Google Fonts) — weight 400/500
- **Type scale (rem):** 0.75 / 0.875 / 1.0 / 1.125 / 1.5 / 2.0 / 3.0 / 4.0 / 6.0 / 8.0
- **Hero H1 size class:** `text-8xl` (96px desktop, 48px mobile) — Barlow Condensed — weight 900 — ALL CAPS — `letter-spacing: 0.04em`
- **Section H2 size class:** `text-5xl` (48px desktop, 28px mobile) — Barlow Condensed — weight 800
- **H3:** 26px — Barlow 700
- **Body:** 18px — Inter 400 — line-height 1.65
- **Letter-spacing:** `0.04em` hero (positive tracking, expansive) / `0.01em` H2 / `0` body / `0.15em` uppercase eyebrow labels
- **Line-height:** `1.0` hero / `1.65` body
- **Eyebrow:** All caps, Inter 500, 12px, 0.15em spacing — appears above every H2 in teal

## Color System

- **Hero overlay gradient:** `linear-gradient(to top, #0A0F1E 25%, rgba(10, 15, 30, 0.7) 60%, rgba(10, 15, 30, 0.3) 100%)` — lets photography breathe at top, anchors text at bottom
- **Dark background:** `#0A0F1E` — for scroll sections below hero
- **Primary teal accent:** `#0A7E9A` — CTAs, stat highlights, icon accents
- **Bright electric accent:** `#14D4EE` — stat numbers, hover states, underline reveals, progress indicators
- **Card overlay background:** `rgba(10, 15, 30, 0.85)` + `backdrop-blur-md` — glass-morphism cards on photography sections
- **Light section background:** `#F5F8FA` — alternating sections to give visual relief from dark
- **Text on dark:** `#FFFFFF`
- **Text on light:** `#0A0F1E`
- **Muted text:** `#94A3B8`
- **Stats bar background:** `#0A0F1E/95 backdrop-blur-lg` — the bottom anchored stats ribbon
- **Brand-colored shadow:** `rgba(10, 126, 154, 0.2)` / `rgba(20, 212, 238, 0.15)` electric variant for hover glow
- **Color-emphasis pattern:** accent-led — photography dominates visually; teal + electric are the guiding accent system

## Motion Vocabulary (emilkowalski-inspired, GSAP-implemented)

- **Hero entrance:** Parallax layer — background image begins at `scale: 1.08` → `1.0` as page loads (`duration: 1.2`, `ease: 'power2.out'`). H1 words enter simultaneously from `y: 48, autoAlpha: 0` → target, `stagger: 0.07`, `ease: 'power4.out'`, `duration: 0.8`, `delay: 0.3`. CTA buttons enter from `y: 24, autoAlpha: 0`, `stagger: 0.1`, `delay: 0.8`. Stats bar slides up from `y: 40, autoAlpha: 0` → `y: 0, autoAlpha: 1`, `duration: 0.6`, `delay: 1.0`.
- **Hero scroll parallax:** `gsap.to('.hero-bg-image', { y: '30%', ease: 'none', scrollTrigger: { start: 'top top', end: 'bottom top', scrub: true } })` — image moves slower than scroll speed creating depth.
- **Scroll reveals:** Glass-morphism cards enter from `y: 40, autoAlpha: 0` → target, `duration: 0.6`, `ease: 'power3.out'`, `scrollTrigger: { start: 'top 85%', stagger: 0.08 }`. Section headings enter with `y: 24, autoAlpha: 0`, slightly faster.
- **Pinned section headers:** Category section headings use `ScrollTrigger` pin — H2 sticks to viewport top while service cards scroll beneath it (`pin: true`, `pinSpacing: false`, `end: 'bottom top+=64'`).
- **Hover micro-interactions:**
  - Primary buttons: Glow pulse on hover — `gsap.to('.btn-glow', { boxShadow: '0 0 30px rgba(14, 212, 238, 0.5)', duration: 0.3, ease: 'power2.out' })`. Also magnetic: `gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3' })` and `gsap.quickTo(el, 'y', ...)` respond to cursor proximity.
  - Cards: Scale `1.0 → 1.025` + electric border glow `box-shadow: 0 0 0 2px #14D4EE` on hover.
  - Stat numbers: On hover, bounce to `scale: 1.1 → 1.0`, `ease: 'back.out(2)'`, `duration: 0.35`.
- **Section transitions:** Full-bleed gradient fade between photography sections and dark content sections. SVG wave divider (gentle, not diagonal) between light alternating sections.
- **Modal / Drawer:** Mobile menu — cinematic reveal: overlay expands from top-right corner `clip-path: circle(0% at 95% 5%) → circle(150% at 95% 5%)`, `duration: 0.55`, `ease: 'power4.inOut'`. Nav links stagger in from `y: 30, autoAlpha: 0` → target, `stagger: 0.06`, `delay: 0.4`.
- **Toast / Notification:** Form success — enters from bottom `y: 100, autoAlpha: 0` → `y: 0, autoAlpha: 1`, `ease: 'back.out(1.7)'`. Stack of cards positioning (like Sonner).
- **Page transitions:** Cinematic iris — teal circle expands from click point to fill screen `clip-path: circle(0% at X Y) → circle(150%)` on `before-swap`, contracts `circle(150%) → circle(0%)` on `after-swap`. `duration: 0.5`, `ease: 'power4.inOut'`.
- **Stats counter:** Count up with prefix/suffix (`20+`, `5,000+`) — `gsap.to(counter, { textContent: targetNum, snap: { textContent: 1 }, duration: 2.0, ease: 'power2.out' })`.

## Section Spacing Rules

- **Base grid:** 8px
- **Hero:** 100svh height — no padding, image fills edge to edge
- **Section padding:** `py-32` (128px) desktop / `py-20` (80px) tablet / `py-14` (56px) mobile — generous, cinematic
- **Container max-width:** `max-w-[1280px]` for grids / `max-w-[700px]` for body copy / `max-w-[900px]` for hero H1
- **Card gap:** `gap-6` (24px) — glass-morphism cards should breathe
- **Stats bar:** Fixed height 72px, full-width, `z-index: 50`
- **Photography section overlay:** minimum `py-40` (160px) padding inside gradient-overlaid sections

## Component Pattern Library

- **Glass-morphism cards:** `bg-white/10 backdrop-blur-xl border border-white/20` on photography backgrounds. `bg-[#111827]/90 backdrop-blur-md` on dark solid backgrounds. On hover: border brightens to `border-white/40`, subtle inner glow.
- **Primary buttons (magnetic):** `bg-gradient-to-r from-[#0A7E9A] to-[#14D4EE]` — sharp corners, electric glow on hover. GSAP `quickTo` magnetic tracking responds to cursor within 80px radius.
- **Secondary buttons (outline):** `border-2 border-white/50` → hover: `border-white` + `bg-white/5`. No magnetic effect on secondary.
- **Stats bar component:** 4 stats inline — `|` separator — number in `text-3xl font-900 text-[#14D4EE]`, label in `text-sm text-white/60 uppercase`.
- **Nav:** Fixed, starts transparent over hero image, transitions to `bg-[#0A0F1E]/95 backdrop-blur-xl` after 80px scroll via ScrollTrigger. Logo brightens when background appears.
- **Footer:** Full-bleed dark, teal gradient bar at very top. Two-column locations block. Social links with hover glow.
- **FAQ accordion:** Height animation with GSAP. On open: question text turns teal, plus rotates to minus, content fades in with `delay: 0.2` after height opens.
- **Service cards:** Photography background with gradient overlay — service name, icon, 1-line desc, "Learn More →". Glass-morphism card style over imagery.
- **Provider grid:** Headshots at 3:4 portrait ratio. On hover: electric border glow, name/credentials overlay slides up from bottom via GSAP `y: 100% → 0`.

## Anti-patterns for Concept 3

1. **No static hero** — this concept requires motion at load time (parallax scale + word reveal). A static hero without GSAP entrance animations kills the immersive premise.
2. **No solid color buttons without gradient** — the electric teal-to-bright gradient is the signature button system; flat buttons or outline-only buttons feel static and break the energy.
3. **No centered card grids without photography** — glass-morphism cards require a photography or gradient background to read correctly; placed on a flat dark background without imagery they look unfinished.
