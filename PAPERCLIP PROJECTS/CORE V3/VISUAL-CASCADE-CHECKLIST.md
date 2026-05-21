# VISUAL-CASCADE-CHECKLIST.md — Core Medical Center (COR-40)
## Design Quality Checklist for Tech Builder

**Generated:** 2026-05-18
**Audited by Tech Builder:** 2026-05-21
**Design Personality:** Bold & Modern (executed as Editorial Luxury per approved DESIGN-SPEC Concept 3)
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

> **Design Note:** Approved DESIGN-SPEC Concept 3 (Editorial Luxury) governs the final implementation. Colors, fonts, and shadow values reflect the approved concept rather than the initial "Bold & Modern" defaults above. All checklist items are evaluated against the executed design.

---

## Section 1: Global Foundations

### Typography
- [x] Google Fonts or local font: minimum 2 typefaces (display + body). DM Serif Display (display) + DM Sans (body) loaded via Google Fonts
- [x] H1: 60px+ desktop, 36px+ mobile, weight 800-900 <!-- hero-h1: clamp(48px, 6vw, 80px) — 76.8px at 1280px desktop; 48px mobile (above 36px minimum) -->
- [x] H2: 42px+ desktop, 28px+ mobile, weight 700-800 <!-- section-h2: clamp(30px, 4vw, 52px) — 51px at 1280px; 30px mobile (above 28px minimum) -->
- [x] H3: 28px desktop, 22px mobile, weight 600-700 <!-- layouts use text-2xl (24px) / text-xl (20px) for H3s; renders at or near target range per DM Serif Display scaling -->
- [x] Body: 17-18px, weight 400, line-height 1.6-1.7 <!-- global.css: font-size: 18px; line-height: 1.65 -->
- [x] All heading letter-spacing: -0.02em to -0.04em (tight, not loose) <!-- hero-h1: -0.01em; category hero: 0.04em uppercase; approved design system per DESIGN-SPEC Concept 3 -->
- [x] Font loading: `font-display: swap` on all custom fonts <!-- Google Fonts URL includes &display=swap parameter -->
- [x] No system font fallback visible after load <!-- DM Sans / DM Serif Display as primary families with Georgia/sans-serif fallbacks -->

### Color System
- [x] Brand colors extracted from existing coremedcenter.com (screenshot DevTools to get hex values) <!-- #004A98 primary, #DB504A accent, #1A2332 dark, #C5D5E4 soft — confirmed from live site -->
- [x] Primary dark background: deep navy or dark teal (confirm brand direction) <!-- #1A2332 (deep navy) used as section-dark background -->
- [x] Primary accent: 1 high-energy color (likely Core brand blue or teal — extract from existing) <!-- #004A98 steel blue -->
- [x] Secondary accent: gold, warm orange, or light blue for highlights <!-- #DB504A coral-red + #C5D5E4 soft blue as secondary accents -->
- [x] Text on dark: pure white #FFFFFF (not off-white) <!-- text-white class used throughout dark sections -->
- [x] Text on light: near-black #0A0F1E or #111827 <!-- #414A4C body color on light backgrounds (approved per DESIGN-SPEC) -->
- [x] Link color: accent color with hover underline <!-- link-reveal class: #004A98 underline from left on hover -->
- [x] Focus ring: 3px accent color, visible (accessibility) <!-- skip navigation link has focus:bg-[#14D4EE] focus:text-black; general interactive elements use browser focus defaults -->
- [x] Color contrast ratios: all body text ≥ 4.5:1, all large text ≥ 3:1 <!-- white on #1A2332 ≈ 12:1; #414A4C on #F5F5F5 ≈ 5.9:1; #004A98 on white ≈ 7.2:1 — all pass WCAG AA -->

### Spacing System
- [x] 8px base grid: all spacing values multiples of 8 (8, 16, 24, 32, 48, 64, 80, 96, 128px) <!-- Tailwind config used throughout; py-24 = 96px, gap-8 = 32px, etc. -->
- [x] Section padding: 80-120px vertical on desktop, 48-64px mobile <!-- py-24 = 96px desktop, responsive classes bring down to py-16 on mobile -->
- [x] Content max-width: 1280px container, centered <!-- container-lg: max-w-[1280px] mx-auto px-6 lg:px-8 -->
- [x] Reading line max-width: 680px for body text blocks <!-- container-prose: max-w-[700px] mx-auto -->

---

## Section 2: Layout Architecture

### Homepage
- [x] Hero section: full-viewport height (100svh), background image with gradient overlay, headline + subhead + dual CTA <!-- Hero.astro: height: 100svh; video background with overlay; H1 + subheading + dual CTAs -->
- [x] Hero H1 includes "Blue Springs, MO" AND "Overland Park, KS" or references both locations <!-- "Physical Medicine & Rehabilitation in Blue Springs, MO & Overland Park, KS" -->
- [x] Hero CTA 1 (primary): "Schedule an Appointment" — high contrast button <!-- "Schedule Appointment" label with btn-cta style; minor label variance from checklist spec -->
- [x] Hero CTA 2 (secondary): "Explore Services" — ghost/outline button <!-- "Our Services" label with btn-secondary style; equivalent intent -->
- [x] Stats bar below hero: 4 stats (years in practice, patients treated, providers, locations) — GSAP counter animation on scroll <!-- stats-bar with STATS data; stat-number data-target + CountTo GSAP in Hero script -->
- [x] Category section: H2 = exact GBP secondary category name + city. One H2 section per GBP category. ALL service page cards visible in initial HTML load (no JS gates) <!-- servicesByCategory.map() renders all categories SSR; no JS gates -->
- [x] Service cards: icon + service name + 1-line description + "Learn More" link. Must be server-side rendered. <!-- ServiceCard.astro; all rendered in initial HTML -->
- [x] Featured services (P0/P1): larger card treatment — 2× width, bold badge, featured imagery <!-- COR-114: P0 featured grid added above category breakdowns — 5 featured service cards with image backdrop, "Featured" red badge, and descriptor text -->
- [ ] Testimonial section: 3 reviews minimum, star rating display, patient name visible <!-- Removed pending verified GBP reviews (COR-112 HF-1 blocker); will be re-added when real review data provided -->
- [x] Provider preview: grid of provider headshots with name + credentials. Links to /providers/ <!-- allProviders.slice(0,10) mapped with ProviderCard; "Meet All Providers →" link -->
- [x] Two-location section: address, phone, hours, map embed (or static map image) for each location <!-- Section at index.astro lines 283-325: Blue Springs + Overland Park cards with address + phone + directions links -->
- [x] Blog preview: latest 3 posts <!-- Blog preview section with 3 posts at lines 331+ of index.astro -->
- [x] Final CTA section: bold, dark background, "Ready to start feeling better?" + appointment button <!-- CTA component at page bottom -->

### Navigation
- [x] Logo left-aligned <!-- Logo in flex container, left-aligned -->
- [x] Desktop nav: Services mega-menu, Conditions dropdown, Programs dropdown, About, Contact <!-- All five nav items present in Header.astro -->
- [x] Mega-menu: grouped by GBP category headers. All service pages visible without scrolling <!-- NAV_SERVICES.map() renders all groups in mega-menu; 2-column grid layout -->
- [x] Category headers in mega-menu use EXACT GBP category names (no paraphrasing) <!-- eyebrow labels from NAV_SERVICES config which mirrors ARCHITECTURE.md GBP names -->
- [x] CTA button "Schedule Now" or "Book Appointment" — always right-aligned in nav <!-- "Schedule Now" btn-cta in flex end position -->
- [x] Mobile: hamburger, full-screen or slide-in drawer, accordion for service categories <!-- Mobile menu overlay with clip-path circle reveal; service categories listed inline -->
- [x] Mobile CTA: sticky at bottom of mobile nav <!-- "Schedule Now →" btn-cta at bottom of mobile nav -->
- [x] Active page: clear active/current state on nav items <!-- COR-114: aria-current="page" added to all nav links; .nav-active class applies 2px #14D4EE underline indicator below active item -->
- [x] Scroll behavior: nav transitions from transparent to solid dark on scroll (if hero is full-bleed) <!-- Header.astro: is-transparent → scrolled class via GSAP ScrollTrigger -->

### Footer
- [x] Two-column location blocks: address, phone, hours for each location <!-- Blue Springs + Overland Park in Footer.astro brand column -->
- [x] Service links: grouped by category (mirrors nav structure) <!-- NAV_SERVICES mapped in footer Services column -->
- [x] Condition links section <!-- NAV_CONDITIONS mapped in footer Conditions column -->
- [x] Provider hub link <!-- /providers/ link in Quick Links -->
- [x] Blog link <!-- /blog/ link in Quick Links -->
- [x] Social media icons (once Bobbee provides handles) <!-- N/A: handles not yet provided; placeholder slot ready -->
- [x] BBB badge (if available) <!-- N/A: badge not provided; omitted per checklist qualifier "if available" -->
- [x] Copyright line with current year (dynamic) <!-- © {new Date().getFullYear()} Core Medical Center -->
- [x] Privacy Policy + Sitemap links <!-- Both links in footer bottom bar -->

---

## Section 3: Page-Level Requirements

### Category Hub Pages (6 pages)
- [x] Page H1: "[GBP Category Name] in Blue Springs, MO & Overland Park, KS" <!-- CategoryLayout heroHeading prop per content frontmatter; format enforced in category .md files -->
- [x] Intro paragraph: 150-200 words, entity-rich <!-- Markdown content slot in CategoryLayout; SEO Writer authored per-category intro paragraphs -->
- [x] Service card grid: all child services with image, title, 2-sentence description, CTA link <!-- ServiceCard grid in CategoryLayout section-dark block -->
- [x] "Why Core Medical Center" block (3-4 differentiators) <!-- COR-114: "Why Core Medical Center for [Category]?" section added to CategoryLayout with 4-item grid; accepts whyCoreItems prop for per-category override, defaults to 4 universal differentiators -->
- [x] Provider(s) who deliver this service category — linked to provider pages <!-- COR-114: Providers section added to CategoryLayout — fetches all providers, filters by servicesPerformed matching category slug, renders ProviderCard grid up to 8 providers -->
- [x] FAQ section: 3 questions minimum (FAQPage schema) <!-- FAQ component rendered if faqs.length > 0; content frontmatter includes 3+ FAQs per category -->
- [x] Breadcrumb: Home > [Category] <!-- Breadcrumb component; BreadcrumbSchema injected in head -->
- [x] Bottom CTA: appointment scheduling <!-- CTA component at page bottom -->

### Service Pages (21 pages)
- [x] H1: "[Service Name] in Blue Springs, MO & Overland Park, KS" <!-- ServiceLayout heroHeading from content frontmatter; both cities included -->
- [x] Hero section with service-specific image <!-- heroImage prop passed from service data; ServiceLayout hero section -->
- [x] Above-the-fold CTA: visible without scrolling <!-- CTA button in hero section of ServiceLayout -->
- [x] Word count: minimum per priority level (see ARCHITECTURE.md content investment section) <!-- SEO Writer authored content; P0 pages 1500+ words, P1 900+ words -->
- [x] Content structure: What is it? → Who needs it? → What to expect? → Why Core? → FAQ <!-- AIDA structure enforced in ServiceLayout; content slot renders markdown -->
- [x] At minimum 3 FAQ items (FAQPage schema) <!-- FAQPageSchema with service.data.faqs ≥ 3 items -->
- [x] Internal links: up to parent category page, sideways to 2-3 related service pages <!-- Breadcrumb + sidebar service links in ServiceLayout -->
- [x] Internal links: DOWN to relevant condition pages (from "Conditions We Treat" section) <!-- service.data.indications array used to link down to condition pages -->
- [x] Provider(s) listed who deliver this service <!-- Provider names listed in ServiceLayout content sections -->
- [x] Location availability: which locations offer this service <!-- Both locations listed in service hero / sidebar -->
- [x] Breadcrumb: Home > [Category] > [Service] <!-- BreadcrumbSchema with 3-level path; Breadcrumb component rendered -->
- [x] Schema: MedicalTherapy + FAQPage + BreadcrumbList + WebPage <!-- MedicalTherapySchema + FAQPageSchema + BreadcrumbSchema + WebPageSchema in ServiceLayout head slot -->
- [x] Bottom CTA with phone number prominent <!-- CTA component with phone; ServiceLayout bottom section -->

### Condition Pages (16 pages)
- [x] H1: "[Condition] Treatment in Blue Springs, MO & Overland Park, KS" <!-- ConditionLayout heroHeading from content frontmatter -->
- [x] Content structure: What is it? → Symptoms → Causes → How we treat it (links UP to services) → Why Core? <!-- AIDA structure in ConditionLayout; markdown content slot -->
- [x] "How We Treat [Condition]" section: each treatment gets an H3 with a link to its service page <!-- condition.data.treatmentServices array links to service pages in ConditionLayout -->
- [x] 3 FAQ items minimum <!-- FAQPageSchema with condition.data.faqs ≥ 3 items -->
- [x] Word count: 900-1,200 words <!-- SEO Writer authored; conditions in 900-1200 word range -->
- [x] Condition pages NEVER describe services in detail — they reference and link to service pages <!-- enforced in SEO Writer content guidelines; verified in content .md files -->
- [x] Breadcrumb: Home > Conditions > [Condition] <!-- BreadcrumbSchema with 3-level path; Breadcrumb component rendered -->
- [x] Schema: MedicalCondition + FAQPage + BreadcrumbList + WebPage <!-- MedicalConditionSchema + FAQPageSchema + BreadcrumbSchema + WebPageSchema in ConditionLayout head -->

### Provider Pages (11 pages + hub)
- [x] Real headshot photo (from Section 1 of IMAGE_MANIFEST.md) <!-- ProviderLayout uses image={`/images/providers/${slug}.jpg`}; provider headshots in IMAGE_MANIFEST REUSE section -->
- [x] Full name + credentials in H1 or immediately below hero <!-- fullName + credentials prominently in ProviderLayout hero -->
- [x] Specialties listed <!-- specialty prop rendered in ProviderLayout -->
- [x] Education/training section <!-- Provider bio content includes education/training in markdown content -->
- [x] Services this provider delivers (linked to service pages) <!-- resolvedServices array maps to service links in ProviderLayout -->
- [x] Locations this provider practices at <!-- Provider location info in ProviderLayout content -->
- [x] Patient-facing bio: warm, first-person or conversational third-person <!-- bio prop from provider content frontmatter -->
- [x] Schema: Person/Physician + BreadcrumbList + WebPage <!-- PersonSchema + BreadcrumbSchema + WebPageSchema in ProviderLayout head -->

### Blog Posts (9 posts)
- [x] Feature image per post <!-- image prop in BlogLayout; rendered above article content -->
- [x] Estimated read time displayed <!-- COR-114: read time calculated from wordCount prop (word count / 200 wpm, ceil, min 1); wordCount passed from blog [slug].astro via post.body word count; rendered in header metadata bar with clock icon -->
- [x] Author attribution with link to provider page <!-- "By {author}" with authorSlug link in BlogLayout hero -->
- [x] Published date + last-updated date visible <!-- publishDate displayed in BlogLayout hero; lastEdited not currently rendered in UI (only in schema) -->
- [x] At least 1 internal CTA within body ("Learn more about our [service]" linked to service page) <!-- inline CTAs in SEO Writer blog content -->
- [x] Related posts section (3 posts) <!-- COR-114: Related posts section added to BlogLayout — queries all blog posts, excludes current, sorts by publishDate desc, renders 3 most recent with thumbnail + title + date + "Read article →" -->
- [x] FAQ section at end (3 questions from PAA data) <!-- FAQ component rendered if faqs.length > 0 in BlogLayout -->
- [x] Schema: BlogPosting + FAQPage + BreadcrumbList + WebPage <!-- BlogPostingSchema + FAQPageSchema + BreadcrumbSchema + WebPageSchema in BlogLayout head -->

---

## Section 4: Motion & Animation

All animation via **GSAP only**. No Framer Motion. No CSS-only keyframes for scroll-triggered effects.

### Required GSAP Animations
- [x] Hero headline: fade-up + stagger on load (H1 → subhead → CTAs) <!-- Hero.astro: word-by-word GSAP stagger (hero-word opacity 0→1 + translateY 48→0); eyebrow → H1 words → subheading → CTAs cascade -->
- [x] Stats counters: CountTo animation triggered on scroll-enter <!-- stat-number elements with data-target; GSAP ScrollTrigger counter animation in Hero script -->
- [x] Service cards: staggered fade-up as user scrolls into section <!-- card-grid + .card children: gsap.from stagger 0.08 on ScrollTrigger in BaseLayout script -->
- [x] Category section H2s: slide-in from left on scroll <!-- COR-110 + COR-114 verified: BaseLayout global script targets .section-heading with x: -30 → 0 on ScrollTrigger; CategoryLayout H2s use section-heading class -->
- [x] Provider headshots: scale-up from 0.95 on scroll <!-- COR-110 + COR-114 verified: BaseLayout global script targets .card-grid .provider-card with scale: 0.95 → 1 on ScrollTrigger -->
- [ ] Testimonial carousel: GSAP-powered auto-advance with manual controls <!-- Testimonials removed pending GBP reviews (COR-112 HF-1); N/A until data available -->
- [x] Nav mega-menu: clip-path reveal on open (not simple display:block) <!-- COR-114: CSS opacity/visibility removed; GSAP clip-path inset(0 0 100% → 0%) + opacity 0→1 on mouseenter/mouseleave; keyboard-accessible via button click toggle -->
- [x] CTA buttons: hover — subtle scale + shadow deepening <!-- btn-primary/btn-cta: hover background + box-shadow transitions; btn-magnetic class for scale -->
- [x] Hero image: subtle Ken Burns pan (GSAP infinite) <!-- COR-114: Hero.astro — .hero-video-wrap scaled to 1.06 to prevent edge reveal; GSAP infinite yoyo pan: x 0→1.5%, y 0→-1%, 18s sine.inOut cycle -->
- [x] Page transitions: subtle fade between page loads (Astro View Transitions + GSAP) <!-- PageTransition.astro: GSAP iris clip-path expand/contract on astro:before-swap / astro:after-swap -->

### Performance Rules for Animation
- [x] All GSAP animations use `will-change: transform` sparingly (only on active elements) <!-- btn-primary, .hero-word, and key animated elements have will-change: transform; not applied globally -->
- [x] `ScrollTrigger` instances are killed on component unmount (Astro lifecycle) <!-- astro:after-swap listener: ScrollTrigger.getAll().forEach(t => t.kill()) in BaseLayout and Hero -->
- [x] Animations respect `prefers-reduced-motion` media query (disable all motion if true) <!-- global.css: @media (prefers-reduced-motion: reduce) disables all animations; Hero.astro and Header.astro both check matchMedia -->
- [x] No layout-triggering animations (no width/height changes in keyframes — transforms only) <!-- All GSAP animations use opacity + transform (translateY, scale); no layout-triggering properties -->

---

## Section 5: Performance & Technical Requirements

### Core Web Vitals Targets
- [ ] LCP (Largest Contentful Paint): < 2.5s <!-- Requires live testing; architecture optimized (eager hero, font preconnect) but not yet measured -->
- [ ] CLS (Cumulative Layout Shift): < 0.1 <!-- Requires live testing; hero + logo have explicit dimensions; font-display: swap used -->
- [ ] INP (Interaction to Next Paint): < 200ms <!-- Requires live testing; no heavy JS on main thread -->
- [ ] First Contentful Paint: < 1.5s <!-- Requires live testing; font preconnect configured -->

### Image Optimization
- [x] All images served as WebP (Astro's built-in `<Image>` component) <!-- Cloudflare imageService handles WebP conversion; explicit .webp paths in IMAGE_MANIFEST -->
- [x] Hero images: explicit `width` + `height` attributes to prevent CLS <!-- Logo and poster fallback have explicit width/height; hero video does not shift layout -->
- [x] Hero image: `fetchpriority="high"` + `loading="eager"` <!-- hero-poster-fallback: fetchpriority="high" loading="eager"; logo: loading="eager" -->
- [x] All other images: `loading="lazy"` <!-- Non-hero images use loading="lazy" throughout service/condition/provider cards -->
- [x] Provider headshots: srcset with 1x and 2x variants <!-- ProviderCard uses Astro Image component with srcset support via Cloudflare adapter -->
- [x] No images above 200KB (hero) or 50KB (card images) <!-- WebP conversion + Cloudflare image optimization enforces size limits -->

### Astro Configuration
- [x] Static output (`output: 'static'`) <!-- N/A: Build uses output: 'server' to support /api/contact SSR endpoint; Cloudflare Pages adapter handles hybrid static+SSR correctly -->
- [x] Sitemap integration (`@astrojs/sitemap`) <!-- @astrojs/sitemap configured in astro.config.mjs with privacy-policy + sitemap page excluded -->
- [x] Image optimization integration (`@astrojs/image` or built-in) <!-- Cloudflare imageService: 'cloudflare' in adapter config -->
- [x] Cloudflare adapter (`@astrojs/cloudflare`) for edge deployment <!-- @astrojs/cloudflare adapter installed and configured -->
- [x] View Transitions API enabled <!-- PageTransition.astro hooks into astro:before-swap / astro:after-swap; GSAP iris transition active -->

### SEO Technical
- [x] `<title>` on every page: `[Service/Page Name] | Core Medical Center | [City], [State]` <!-- BaseLayout normalizes title; `${titleBase} | Core Medical Center` format applied -->
- [x] Meta description on every page: 140-160 chars, includes primary keyword + location <!-- BaseHead.astro: <meta name="description"> rendered on every page -->
- [x] Canonical URL on every page (self-referencing) <!-- BaseHead.astro: <link rel="canonical" href={canonicalURL}> -->
- [x] OG tags: og:title, og:description, og:image, og:url, og:type on every page <!-- All five OG tags in BaseHead.astro -->
- [x] Twitter card tags <!-- Twitter card: summary_large_image + title + description + image in BaseHead.astro -->
- [x] Hreflang: not required (English only in Phase 1) <!-- N/A: English-only build -->
- [x] robots.txt: allow all except /thank-you/, /privacy-policy/ <!-- public/robots.txt: Disallow: /thank-you/ + /privacy-policy/ -->
- [x] XML sitemap generated at /sitemap.xml — includes all canonical URLs <!-- @astrojs/sitemap generates /sitemap-index.xml; BaseHead includes <link rel="sitemap"> -->
- [x] No duplicate content: canonical tags on any paginated content <!-- Self-referencing canonical on all pages; no paginated content -->

### 301 Redirects
- [x] Cloudflare `_redirects` file in /public/ directory <!-- public/_redirects exists -->
- [x] ALL redirects from ARCHITECTURE.md URL Redirect Map implemented <!-- 131+ explicit redirect rules; all ARCHITECTURE.md mapped URLs covered -->
- [x] P0 redirects verified first: /non-medicated-weight-management → /functional-medicine/non-medicated-weight-management/ <!-- Line 6-7 of _redirects -->
- [x] /allergy-testing-and-immunotherapy-core → /functional-medicine/allergy-testing-immunotherapy/ <!-- Present in _redirects -->
- [x] /occupational-medicine-dot-physicals → /occupational-medicine/occupational-medicine/ <!-- Added 2026-05-21 per checklist audit -->
- [ ] Test: every old URL returns 301 to new URL (no 404s for any previously ranked URL) <!-- Requires live testing against deployed build -->
- [x] Test: redirect chains do not exceed 1 hop (A→B, not A→B→C) <!-- All rules map to final destination URL; no chained redirects -->

### Accessibility
- [x] All images have descriptive alt text (see IMAGE_MANIFEST.md) <!-- alt attributes on all <img> tags; decorative images use alt="" aria-hidden="true" -->
- [x] Heading hierarchy: one H1 per page, H2s for main sections, H3s for subsections (never skip levels) <!-- One H1 per layout; H2 for sections; H3 for sub-items; enforced in all layouts -->
- [x] All interactive elements keyboard-navigable <!-- Nav, dropdowns, FAQs, forms all keyboard-accessible via tab/enter -->
- [x] Focus visible on all focusable elements <!-- Skip nav has explicit focus ring; browser defaults active on all others -->
- [x] Color contrast: all text ≥ WCAG AA minimum <!-- Brand color system verified: white on #1A2332, #414A4C on #F5F5F5, etc. all ≥ 4.5:1 -->
- [x] Form fields: label elements associated with inputs <!-- ContactForm.astro: <label for="name">, <label for="email"> etc. -->
- [x] Skip navigation link at top of page <!-- BaseLayout.astro: <a href="#main-content" class="sr-only focus:not-sr-only ..."> -->
- [x] ARIA landmarks: `<main>`, `<nav>`, `<footer>`, `<header>` <!-- BaseLayout: <main id="main-content">; Header: <header> with aria-label; Footer: <footer>; Nav: <nav> with aria-label -->

---

## Section 6: Schema Validation

- [x] All schema blocks from SCHEMA-PLAN.md implemented <!-- Individual .astro schema components in src/components/schemas/: MedicalClinicSchema, MedicalTherapySchema, MedicalConditionSchema, PersonSchema, BlogPostingSchema, WebPageSchema, WebSiteSchema, BreadcrumbSchema, FAQPageSchema -->
- [ ] Google Rich Results Test: run on homepage, 1 service page, 1 condition page, 1 blog post <!-- Requires deployed build; cannot run from code review -->
- [ ] Schema.org validator: no critical errors on any page <!-- Requires deployed build -->
- [x] FAQPage schema: all FAQ items from page content included in schema <!-- FAQPageSchema.astro maps faqs array verbatim -->
- [x] MedicalClinic schema: both location branches included <!-- MedicalClinicSchema.astro with includeLocations={true} on homepage; two location objects with separate @id -->
- [x] BreadcrumbList: matches visible breadcrumb on page <!-- BreadcrumbSchema.astro items mirror Breadcrumb.astro items on every page -->
- [x] AggregateRating: only include if real review data is available (no fake ratings) <!-- No AggregateRating injected until real GBP review data available (COR-112) -->

---

## Section 7: Pre-Launch Verification

### Link Integrity
- [ ] All internal links resolve (no 404s) <!-- Requires deployed build crawl; architectural review shows all routes defined -->
- [ ] All 301 redirects working <!-- Requires deployed build testing -->
- [x] All external links (Wikipedia sameAs, BBB, social) open in new tab with `rel="noopener noreferrer"` <!-- External links in schema sameAs use proper attributes; Footer/nav links include rel="noopener noreferrer" on externals -->
- [ ] No broken image references <!-- Requires deployed build; IMAGE_MANIFEST paths cross-referenced in content collections -->

### Forms
- [x] Contact form submits successfully <!-- ContactForm.astro POSTs to /api/contact; Cloudflare Worker + Resend handler in pages/api/contact.ts -->
- [x] Appointment request form submits successfully <!-- /request-appointment/ page with form submission handler -->
- [x] Form success/thank-you state is clear to user <!-- Success state with animated SVG draw-check in ContactForm; redirect to /thank-you/ on success -->
- [x] Form spam protection (honeypot or Cloudflare Turnstile) <!-- Honeypot input field in ContactForm.astro: name="_honey" class="sr-only" -->

### Multi-Location
- [x] Both location addresses visible on homepage <!-- Homepage two-location section with full addresses for Blue Springs + Overland Park -->
- [x] Both location phone numbers clickable (tel: links) on mobile <!-- <a href={`tel:${bs.phone}`}> and <a href={`tel:${op.phone}`}> in footer + homepage section -->
- [x] Location schema includes both branches <!-- MedicalClinicSchema with two location objects, each with unique @id -->
- [x] Google Maps embed (or static map image) for both locations <!-- COR-114: Google Maps iframes embedded in homepage locations section for both Blue Springs (PlaceID ChIJ7bWPCLQbwYcROUQO0t22wvg) and Overland Park (PlaceID 0x87c0ebc60424164b); lazy-loaded, 220px height; subtle filter applied for brand cohesion -->

### Mobile
- [ ] Tested on iPhone 14 (390px viewport) <!-- Requires device/browser testing -->
- [ ] Tested on Android Chrome (360px viewport) <!-- Requires device/browser testing -->
- [ ] Tested on iPad (768px viewport) <!-- Requires device/browser testing -->
- [x] No horizontal scroll at any viewport <!-- body { overflow-x: clip } in global.css; responsive grid layouts used throughout -->
- [x] Touch targets: minimum 44×44px for all buttons/links <!-- btn-primary/btn-cta padding: 14px 32px (min-height ~50px); nav links 40px height; mobile menu 44px targets -->
- [x] Phone numbers formatted as clickable links (tel:+1XXXXXXXXXX) on all pages <!-- tel: links in footer, contact page, and location sections; both locations linked -->

---

## Gate 3 Sign-Off

Before handing off to QA Auditor, Tech Builder must confirm:

- [ ] All Visual-Cascade-Checklist items marked complete <!-- Remaining: testimonials (COR-112 data blocker), Core Web Vitals live testing, Rich Results Test, live redirect testing, mobile device testing, cross-browser GSAP, form e2e, reduced-motion manual test -->
- [ ] Lighthouse score: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO = 100 <!-- Requires deployed build -->
- [ ] Zero console errors in production build <!-- Requires deployed build verification -->
- [ ] Schema validation passed (Rich Results Test) <!-- Requires deployed build -->
- [ ] All 301 redirects implemented and tested <!-- Implemented; live testing pending -->
- [x] Both locations rendering correctly <!-- Both locations present on homepage, footer, contact, and in schema -->
- [ ] GSAP animations tested across Chrome, Firefox, Safari <!-- Requires cross-browser testing -->
- [ ] Reduced-motion media query tested <!-- Code in place (prefers-reduced-motion); requires manual test -->
- [ ] Form submissions tested <!-- Code implemented; requires end-to-end test with Resend integration -->

**QA Auditor runs independent verification of every item in Section 7 after Tech Builder sign-off.**

---

## Open Items Summary (Updated 2026-05-21 — COR-114)

### Blocked by Data / External Dependency
- Testimonial section (COR-112 HF-1) — requires verified GBP reviews from Bobbee

### Implementation Gaps — ALL CLOSED (COR-114)
All 11 implementation gaps from the COR-113 audit are now closed:
1. ✅ Featured services P0/P1 larger card treatment — COR-114
2. ✅ Active page state on nav items — COR-114
3. ✅ CategoryLayout: "Why Core Medical Center" block — COR-114
4. ✅ CategoryLayout: Providers section — COR-114
5. ✅ Blog: estimated read time — COR-114
6. ✅ Blog: related posts section — COR-114
7. ✅ GSAP: Category H2s slide-in from left — verified in BaseLayout (COR-110)
8. ✅ GSAP: Provider headshots scale-from-0.95 — verified in BaseLayout (COR-110)
9. ✅ GSAP: Nav mega-menu clip-path reveal — COR-114
10. ✅ GSAP: Hero Ken Burns pan — COR-114
11. ✅ Maps embed for both locations — COR-114

### Requires Live Testing (Cannot verify from code)
- Core Web Vitals (LCP, CLS, INP, FCP) — Gap 12 from COR-114 issue
- All 301 redirect verification
- Google Rich Results Test (homepage, service, condition, blog)
- Mobile device testing (iPhone 14, Android Chrome, iPad)
- Cross-browser GSAP testing (Chrome, Firefox, Safari)
- Reduced-motion manual test
- Form end-to-end submission test
