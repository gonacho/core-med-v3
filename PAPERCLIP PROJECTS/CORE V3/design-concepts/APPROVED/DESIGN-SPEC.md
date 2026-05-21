# DESIGN-SPEC — Concept 3: Full-Bleed Immersive

## Aesthetic Direction

Maximum visual presence — the hero is the entire viewport, with the existing Core Medical Center brand video playing edge-to-edge beneath a dark opacity overlay, giving way to the headline layer above. The video plays silently on autoplay/loop, creating ambient motion that no static photograph can match. A deep gradient sits between the video and the text to ensure legibility at all lighting conditions in the footage. The headline is centered, oversized, and placed at optical-center vertical. A horizontal stats bar locks to the bottom of the viewport, creating a natural anchor and reducing scroll anxiety. This is a kinetic, cinematic concept: every scroll interaction reveals something new — sticky section headers that pin and swap, counter animations that feel like scoreboard reveals. It makes an immediate visual statement that works especially well for patients searching on mobile who encounter it mid-scroll on Google. The video tells the "this is real care, with real people" story before a single word is read.

**Hero video asset:** `https://clinicboom.co/wp-content/uploads/2025_CoreMedicalCenter_Video_Header_v7.mp4`
**Self-host path (Phase 2):** `/public/video/hero-background.mp4` — download and self-host; do not load from external CDN in production.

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

- **Hero video opacity:** video element at `opacity: 0.65` — Bobbee confirmed video plays beneath an opacity overlay. Adjust between `0.55–0.75` based on footage brightness; target: text readable at WCAG AA without needing to darken the gradient further.
- **Hero overlay gradient:** `linear-gradient(to top, #0A0F1E 30%, rgba(10, 15, 30, 0.55) 65%, rgba(10, 15, 30, 0.2) 100%)` — stacks on top of the video layer; bottom-heavy anchor ensures stats bar and headline legibility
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

- **Hero video implementation:**
  ```html
  <div class="hero-video-wrap" style="position:absolute;inset:0;overflow:hidden;z-index:0">
    <video autoplay muted loop playsinline preload="auto"
           style="width:100%;height:100%;object-fit:cover;opacity:0.65">
      <source src="/video/hero-background.mp4" type="video/mp4">
    </video>
    <!-- gradient overlay sits on top of video -->
    <div class="hero-overlay" style="position:absolute;inset:0;
      background:linear-gradient(to top,#0A0F1E 30%,rgba(10,15,30,.55) 65%,rgba(10,15,30,.2) 100%);
      z-index:1"></div>
  </div>
  ```
  Content (headline, CTAs, stats bar) sits at `z-index: 2` above both layers.
- **Hero entrance:** Video is already playing on load (no scale animation needed — avoid fighting the video motion). Overlay gradient fades in from `opacity: 0 → 1`, `duration: 0.6`, `ease: 'power2.out'`. H1 words enter from `y: 48, autoAlpha: 0` → target, `stagger: 0.07`, `ease: 'power4.out'`, `duration: 0.8`, `delay: 0.4`. CTA buttons: `y: 24, autoAlpha: 0` → target, `stagger: 0.1`, `delay: 0.9`. Stats bar slides up: `y: 40, autoAlpha: 0` → target, `duration: 0.6`, `delay: 1.1`.
- **Hero scroll:** Video stays fixed — no parallax on the video itself (parallax + video = jank). Instead: headline text gets a gentle `y: '15%'` parallax scrub on scroll via `gsap.to('.hero-content', { y: '15%', ease: 'none', scrollTrigger: { start: 'top top', end: 'bottom top', scrub: true } })`.
- **Reduced motion fallback:** `@media (prefers-reduced-motion: reduce)` — pause video, disable all GSAP entrance tweens, show content at full opacity immediately.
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
