# VISUAL-CASCADE-CHECKLIST.md — Core Medical Center (COR-40)
## Design Quality Checklist for Tech Builder

**Generated:** 2026-05-18
**Design Personality:** Bold & Modern
**Framework:** Astro + Cloudflare Pages
**Motion Library:** GSAP only (never Framer Motion)

> This checklist is the Tech Builder's design contract. Every item must be checked before Gate 3 (launch QA). The QA Auditor will verify each item independently.

---

## Design Axis: Bold & Modern

Core visual principles:
- **High contrast:** Dark backgrounds (#0A0F1E or equivalent deep navy) with white text and 1 accent color
- **Sharp geometry:** Diagonal clip-paths, sharp angles, no rounded corners on structural elements
- **Typographic aggression:** Heavy weights (700-900), large tracking on headings, tight leading
- **Aggressive hover states:** Color shifts, scale transforms, underline draws, border reveals
- **Heavier shadows:** `box-shadow: 0 20px 60px rgba(0,0,0,0.4)` style depth — not flat
- **Motion:** GSAP entrance animations, scroll triggers, staggered reveals — never static

---

## Section 1: Global Foundations

### Typography
- [ ] Google Fonts or local font: minimum 2 typefaces (display + body). Recommended: Inter or Geist (body) + one display serif or geometric sans for headings
- [ ] H1: 60px+ desktop, 36px+ mobile, weight 800-900
- [ ] H2: 42px+ desktop, 28px+ mobile, weight 700-800
- [ ] H3: 28px desktop, 22px mobile, weight 600-700
- [ ] Body: 17-18px, weight 400, line-height 1.6-1.7
- [ ] All heading letter-spacing: -0.02em to -0.04em (tight, not loose)
- [ ] Font loading: `font-display: swap` on all custom fonts
- [ ] No system font fallback visible after load

### Color System
- [ ] Brand colors extracted from existing coremedcenter.com (screenshot DevTools to get hex values)
- [ ] Primary dark background: deep navy or dark teal (confirm brand direction)
- [ ] Primary accent: 1 high-energy color (likely Core brand blue or teal — extract from existing)
- [ ] Secondary accent: gold, warm orange, or light blue for highlights
- [ ] Text on dark: pure white #FFFFFF (not off-white)
- [ ] Text on light: near-black #0A0F1E or #111827
- [ ] Link color: accent color with hover underline
- [ ] Focus ring: 3px accent color, visible (accessibility)
- [ ] Color contrast ratios: all body text ≥ 4.5:1, all large text ≥ 3:1

### Spacing System
- [ ] 8px base grid: all spacing values multiples of 8 (8, 16, 24, 32, 48, 64, 80, 96, 128px)
- [ ] Section padding: 80-120px vertical on desktop, 48-64px mobile
- [ ] Content max-width: 1280px container, centered
- [ ] Reading line max-width: 680px for body text blocks

---

## Section 2: Layout Architecture

### Homepage
- [ ] Hero section: full-viewport height (100svh), background image with gradient overlay, headline + subhead + dual CTA
- [ ] Hero H1 includes "Blue Springs, MO" AND "Overland Park, KS" or references both locations
- [ ] Hero CTA 1 (primary): "Schedule an Appointment" — high contrast button
- [ ] Hero CTA 2 (secondary): "Explore Services" — ghost/outline button
- [ ] Stats bar below hero: 4 stats (years in practice, patients treated, providers, locations) — GSAP counter animation on scroll
- [ ] Category section: H2 = exact GBP secondary category name + city. One H2 section per GBP category. ALL service page cards visible in initial HTML load (no JS gates)
- [ ] Service cards: icon + service name + 1-line description + "Learn More" link. Must be server-side rendered.
- [ ] Featured services (P0/P1): larger card treatment — 2× width, bold badge, featured imagery
- [ ] Testimonial section: 3 reviews minimum, star rating display, patient name visible
- [ ] Provider preview: grid of provider headshots with name + credentials. Links to /providers/
- [ ] Two-location section: address, phone, hours, map embed (or static map image) for each location
- [ ] Blog preview: latest 3 posts
- [ ] Final CTA section: bold, dark background, "Ready to start feeling better?" + appointment button

### Navigation
- [ ] Logo left-aligned
- [ ] Desktop nav: Services mega-menu, Conditions dropdown, Programs dropdown, About, Contact
- [ ] Mega-menu: grouped by GBP category headers. All service pages visible without scrolling
- [ ] Category headers in mega-menu use EXACT GBP category names (no paraphrasing)
- [ ] CTA button "Schedule Now" or "Book Appointment" — always right-aligned in nav
- [ ] Mobile: hamburger, full-screen or slide-in drawer, accordion for service categories
- [ ] Mobile CTA: sticky at bottom of mobile nav
- [ ] Active page: clear active/current state on nav items
- [ ] Scroll behavior: nav transitions from transparent to solid dark on scroll (if hero is full-bleed)

### Footer
- [ ] Two-column location blocks: address, phone, hours for each location
- [ ] Service links: grouped by category (mirrors nav structure)
- [ ] Condition links section
- [ ] Provider hub link
- [ ] Blog link
- [ ] Social media icons (once Bobbee provides handles)
- [ ] BBB badge (if available)
- [ ] Copyright line with current year (dynamic)
- [ ] Privacy Policy + Sitemap links

---

## Section 3: Page-Level Requirements

### Category Hub Pages (6 pages)
- [ ] Page H1: "[GBP Category Name] in Blue Springs, MO & Overland Park, KS"
- [ ] Intro paragraph: 150-200 words, entity-rich
- [ ] Service card grid: all child services with image, title, 2-sentence description, CTA link
- [ ] "Why Core Medical Center" block (3-4 differentiators)
- [ ] Provider(s) who deliver this service category — linked to provider pages
- [ ] FAQ section: 3 questions minimum (FAQPage schema)
- [ ] Breadcrumb: Home > [Category]
- [ ] Bottom CTA: appointment scheduling

### Service Pages (21 pages)
- [ ] H1: "[Service Name] in Blue Springs, MO & Overland Park, KS"
- [ ] Hero section with service-specific image
- [ ] Above-the-fold CTA: visible without scrolling
- [ ] Word count: minimum per priority level (see ARCHITECTURE.md content investment section)
- [ ] Content structure: What is it? → Who needs it? → What to expect? → Why Core? → FAQ
- [ ] At minimum 3 FAQ items (FAQPage schema)
- [ ] Internal links: up to parent category page, sideways to 2-3 related service pages
- [ ] Internal links: DOWN to relevant condition pages (from "Conditions We Treat" section)
- [ ] Provider(s) listed who deliver this service
- [ ] Location availability: which locations offer this service
- [ ] Breadcrumb: Home > [Category] > [Service]
- [ ] Schema: MedicalTherapy + FAQPage + BreadcrumbList + WebPage
- [ ] Bottom CTA with phone number prominent

### Condition Pages (16 pages)
- [ ] H1: "[Condition] Treatment in Blue Springs, MO & Overland Park, KS"
- [ ] Content structure: What is it? → Symptoms → Causes → How we treat it (links UP to services) → Why Core?
- [ ] "How We Treat [Condition]" section: each treatment gets an H3 with a link to its service page
- [ ] 3 FAQ items minimum
- [ ] Word count: 900-1,200 words
- [ ] Condition pages NEVER describe services in detail — they reference and link to service pages
- [ ] Breadcrumb: Home > Conditions > [Condition]
- [ ] Schema: MedicalCondition + FAQPage + BreadcrumbList + WebPage

### Provider Pages (11 pages + hub)
- [ ] Real headshot photo (from Section 1 of IMAGE_MANIFEST.md)
- [ ] Full name + credentials in H1 or immediately below hero
- [ ] Specialties listed
- [ ] Education/training section
- [ ] Services this provider delivers (linked to service pages)
- [ ] Locations this provider practices at
- [ ] Patient-facing bio: warm, first-person or conversational third-person
- [ ] Schema: Person/Physician + BreadcrumbList + WebPage

### Blog Posts (9 posts)
- [ ] Feature image per post
- [ ] Estimated read time displayed
- [ ] Author attribution with link to provider page
- [ ] Published date + last-updated date visible
- [ ] At least 1 internal CTA within body ("Learn more about our [service]" linked to service page)
- [ ] Related posts section (3 posts)
- [ ] FAQ section at end (3 questions from PAA data)
- [ ] Schema: BlogPosting + FAQPage + BreadcrumbList + WebPage

---

## Section 4: Motion & Animation

All animation via **GSAP only**. No Framer Motion. No CSS-only keyframes for scroll-triggered effects.

### Required GSAP Animations
- [ ] Hero headline: fade-up + stagger on load (H1 → subhead → CTAs)
- [ ] Stats counters: CountTo animation triggered on scroll-enter
- [ ] Service cards: staggered fade-up as user scrolls into section
- [ ] Category section H2s: slide-in from left on scroll
- [ ] Provider headshots: scale-up from 0.95 on scroll
- [ ] Testimonial carousel: GSAP-powered auto-advance with manual controls
- [ ] Nav mega-menu: clip-path reveal on open (not simple display:block)
- [ ] CTA buttons: hover — subtle scale + shadow deepening
- [ ] Hero image: subtle Ken Burns pan (GSAP infinite)
- [ ] Page transitions: subtle fade between page loads (Astro View Transitions + GSAP)

### Performance Rules for Animation
- [ ] All GSAP animations use `will-change: transform` sparingly (only on active elements)
- [ ] `ScrollTrigger` instances are killed on component unmount (Astro lifecycle)
- [ ] Animations respect `prefers-reduced-motion` media query (disable all motion if true)
- [ ] No layout-triggering animations (no width/height changes in keyframes — transforms only)

---

## Section 5: Performance & Technical Requirements

### Core Web Vitals Targets
- [ ] LCP (Largest Contentful Paint): < 2.5s
- [ ] CLS (Cumulative Layout Shift): < 0.1
- [ ] INP (Interaction to Next Paint): < 200ms
- [ ] First Contentful Paint: < 1.5s

### Image Optimization
- [ ] All images served as WebP (Astro's built-in `<Image>` component)
- [ ] Hero images: explicit `width` + `height` attributes to prevent CLS
- [ ] Hero image: `fetchpriority="high"` + `loading="eager"`
- [ ] All other images: `loading="lazy"`
- [ ] Provider headshots: srcset with 1x and 2x variants
- [ ] No images above 200KB (hero) or 50KB (card images)

### Astro Configuration
- [ ] Static output (`output: 'static'`)
- [ ] Sitemap integration (`@astrojs/sitemap`)
- [ ] Image optimization integration (`@astrojs/image` or built-in)
- [ ] Cloudflare adapter (`@astrojs/cloudflare`) for edge deployment
- [ ] View Transitions API enabled

### SEO Technical
- [ ] `<title>` on every page: `[Service/Page Name] | Core Medical Center | [City], [State]`
- [ ] Meta description on every page: 140-160 chars, includes primary keyword + location
- [ ] Canonical URL on every page (self-referencing)
- [ ] OG tags: og:title, og:description, og:image, og:url, og:type on every page
- [ ] Twitter card tags
- [ ] Hreflang: not required (English only in Phase 1)
- [ ] robots.txt: allow all except /thank-you/, /privacy-policy/
- [ ] XML sitemap generated at /sitemap.xml — includes all canonical URLs
- [ ] No duplicate content: canonical tags on any paginated content

### 301 Redirects
- [ ] Cloudflare `_redirects` file in /public/ directory
- [ ] ALL redirects from ARCHITECTURE.md URL Redirect Map implemented
- [ ] P0 redirects verified first: /non-medicated-weight-management → /functional-medicine/non-medicated-weight-management/
- [ ] /allergy-testing-and-immunotherapy-core → /functional-medicine/allergy-testing-immunotherapy/
- [ ] /occupational-medicine-dot-physicals → /occupational-medicine/occupational-medicine/
- [ ] Test: every old URL returns 301 to new URL (no 404s for any previously ranked URL)
- [ ] Test: redirect chains do not exceed 1 hop (A→B, not A→B→C)

### Accessibility
- [ ] All images have descriptive alt text (see IMAGE_MANIFEST.md)
- [ ] Heading hierarchy: one H1 per page, H2s for main sections, H3s for subsections (never skip levels)
- [ ] All interactive elements keyboard-navigable
- [ ] Focus visible on all focusable elements
- [ ] Color contrast: all text ≥ WCAG AA minimum
- [ ] Form fields: label elements associated with inputs
- [ ] Skip navigation link at top of page
- [ ] ARIA landmarks: `<main>`, `<nav>`, `<footer>`, `<header>`

---

## Section 6: Schema Validation

- [ ] All schema blocks from SCHEMA-PLAN.md implemented
- [ ] Google Rich Results Test: run on homepage, 1 service page, 1 condition page, 1 blog post
- [ ] Schema.org validator: no critical errors on any page
- [ ] FAQPage schema: all FAQ items from page content included in schema
- [ ] MedicalClinic schema: both location branches included
- [ ] BreadcrumbList: matches visible breadcrumb on page
- [ ] AggregateRating: only include if real review data is available (no fake ratings)

---

## Section 7: Pre-Launch Verification

### Link Integrity
- [ ] All internal links resolve (no 404s)
- [ ] All 301 redirects working
- [ ] All external links (Wikipedia sameAs, BBB, social) open in new tab with `rel="noopener noreferrer"`
- [ ] No broken image references

### Forms
- [ ] Contact form submits successfully
- [ ] Appointment request form submits successfully
- [ ] Form success/thank-you state is clear to user
- [ ] Form spam protection (honeypot or Cloudflare Turnstile)

### Multi-Location
- [ ] Both location addresses visible on homepage
- [ ] Both location phone numbers clickable (tel: links) on mobile
- [ ] Location schema includes both branches
- [ ] Google Maps embed (or static map image) for both locations

### Mobile
- [ ] Tested on iPhone 14 (390px viewport)
- [ ] Tested on Android Chrome (360px viewport)
- [ ] Tested on iPad (768px viewport)
- [ ] No horizontal scroll at any viewport
- [ ] Touch targets: minimum 44×44px for all buttons/links
- [ ] Phone numbers formatted as clickable links (tel:+1XXXXXXXXXX) on all pages

---

## Gate 3 Sign-Off

Before handing off to QA Auditor, Tech Builder must confirm:

- [ ] All Visual-Cascade-Checklist items marked complete
- [ ] Lighthouse score: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO = 100
- [ ] Zero console errors in production build
- [ ] Schema validation passed (Rich Results Test)
- [ ] All 301 redirects implemented and tested
- [ ] Both locations rendering correctly
- [ ] GSAP animations tested across Chrome, Firefox, Safari
- [ ] Reduced-motion media query tested
- [ ] Form submissions tested

**QA Auditor runs independent verification of every item in Section 7 after Tech Builder sign-off.**
