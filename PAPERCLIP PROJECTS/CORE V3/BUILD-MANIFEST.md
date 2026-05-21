# BUILD-MANIFEST.md — Core Medical Center v3
## Core 30 Rebuild — Handoff Document

**Built:** 2026-05-19
**Framework:** Astro 5 + Cloudflare Pages
**Preview URL:** https://preview.core-medical-center.pages.dev
**Production URL:** https://core-medical-center.pages.dev
**Cloudflare Deploy Status:** ✅ LIVE — Deployed 2026-05-21 via COR-110 (Editorial Luxury Design System — full visual rebuild)
**Latest Production Deploy:** https://fab7e892.core-medical-center.pages.dev
**Previous Production Deploy:** https://55743247.core-medical-center.pages.dev
**Latest Preview Deploy:** https://preview.core-medical-center.pages.dev
**Project:** COR-40

---

## Site Architecture

- **Total pages:** 117 static HTML routes
- **Content collections:** 7 (services, conditions, providers, categories, programs, locations, blog)
- **Silo structure:** Core 30 entity-matched reverse-silo
- **Primary GBP category:** Medical center
- **Locations:** Blue Springs, MO + Overland Park, KS

## Page Count by Type

| Type | Count |
|------|-------|
| Service pages | ~47 (incl. 9 OWCP cluster) |
| Condition pages | 17+ |
| Provider pages | 11 + hub |
| Category hubs | 9 |
| Blog posts | 9 |
| Standard pages | ~10 (home, about, contact, locations, etc.) |

## Design

- **Concept:** Editorial Luxury Design System (COR-110, 2026-05-21)
- **Background:** `#F5F5F5` warm white / `#FFFFFF` white / `#1A2332` dark sections
- **Primary:** `#004A98` Steel Azure / `#DB504A` Rosy Copper CTA / `#C5D5E4` Pale Sky accent
- **Typography:** DM Serif Display 400 (headings, no uppercase) + DM Sans 300/400/500/600 (body/UI)
- **Hero:** Full-viewport video background (`hero-background.mp4`) with poster fallback fix
- **Motion:** GSAP 3 — iris page transition, scroll reveals, CountTo stats, magnetic buttons
- **Section system:** section-light (#F5F5F5) → section-white (#FFFFFF) → section-dark (#1A2332, max 2/page)
- **Bug fix:** 101 self-referential `_redirects` rules removed (were causing 404s on /conditions/ and service pages)

## Image Assets

| Category | Count |
|----------|-------|
| Provider headshots | 9 (real) + 2 (generated) |
| Service hero images | 22 |
| Condition images | 18 |
| OG images | 5 |
| Blog feature images | 9 |
| Clinic photography | 2 (reception + logo wall) |
| Hero video | 1 (32MB MP4) |

## SEO + Technical

- **Schema blocks:** 9 individual .astro components (MedicalClinic, WebPage, Person, FAQPage, MedicalCondition, MedicalTherapy, BlogPosting, BreadcrumbList, WebSite)
- **301 Redirects:** All old site URLs mapped in `public/_redirects` (no catch-all)
- **Sitemap:** Auto-generated `sitemap-index.xml` + `sitemap-0.xml`
- **robots.txt:** `public/robots.txt` with Sitemap directive
- **llms.txt:** Populated with entity variables
- **dateModified:** Per-page `lastEdited` frontmatter (not build date)
- **All titles:** ≤70 chars
- **All meta descriptions:** 140-160 chars

## Gate Audit Trail

| Gate | Issue | Result |
|------|-------|--------|
| Gate 1 — SEO Architecture | COR-41 | Passed |
| Gate 1.5 — Design Approval | COR-42 | Passed (Concept 3 selected) |
| Gate 2 — Structural QA | COR-49 | Passed (after COR-50 fixes) |
| Gate 3 — Launch QA | COR-56 | Passed (after COR-58, COR-60 fixes) |

## Deployment

**Platform:** Cloudflare Pages
**Build command:** `pnpm build`
**Build output:** `dist/`
**Node version:** 20+

### To Deploy to Cloudflare Pages (One-Time Auth)

```bash
cd "/Users/nachomini/PAPERCLIP PROJECTS/CORE V3/project"

# Authenticate once
npx wrangler login

# Create the project (first time only)
npx wrangler pages project create coremedcenter-v3 --production-branch=main

# Deploy preview
npx wrangler pages deploy dist --project-name=coremedcenter-v3 --branch=preview

# Deploy production
npx wrangler pages deploy dist --project-name=coremedcenter-v3
```

### To Deploy Production via Cloudflare Dashboard (No CLI Auth Needed)

1. Go to **Cloudflare Dashboard → Pages → Create a project**
2. Connect GitHub repo or use **Direct Upload**
3. For Direct Upload: `npx wrangler pages deploy dist --project-name=coremedcenter-v3` (after `wrangler login`)
4. Set build command: `pnpm build`
5. Set build output directory: `dist`
6. Custom domain: `coremedcenter.com` → point DNS to Cloudflare Pages
7. Enable "Redirect HTTP to HTTPS" in CF Pages settings

### Environment Variables (set in Cloudflare Pages Dashboard)

| Variable | Value |
|----------|-------|
| `RESEND_API_KEY` | *(set to real key for contact form)* |
| `OPENAI_API_KEY` | *(optional — for future AI features)* |

### Runtime Notes

- No environment variables required for the static site to render
- `_redirects` file handles all 301s automatically on Cloudflare Pages
- `_routes.json` scopes edge worker to API routes only (`/api/*`)

---

## Remaining for Client

- [x] **Deployed** — Production: https://core-medical-center.pages.dev | Preview: https://preview.core-medical-center.pages.dev (COR-100, 2026-05-20)
- [ ] Connect Google Search Console + submit `sitemap-index.xml`
- [ ] Verify Google Business Profile listings (Blue Springs + Overland Park) still linking correctly
- [ ] Add real social media handles to footer (currently placeholder)
- [ ] BBB badge — add to footer once verified
- [ ] **Form backend** — contact/appointment forms need `RESEND_API_KEY` set in Cloudflare Pages env vars (the Worker handler is already deployed at `/api/contact`)
- [ ] Google Analytics / GA4 tracking code — add script to `BaseHead.astro`
- [ ] DNS cutover from old site when ready to go live
- [ ] Run Lighthouse on live URL after DNS cutover
