# Client Brief — Core Medical Center
## Core 30 Migration (COR-40)

**Project:** Migrate coremedcenter.com to Core 30 (Astro + Cloudflare Pages)
**Prepared by:** Project Director
**Date:** 2026-05-18
**Paperclip Task:** COR-40

---

## Client Overview

- **Business Name:** Core Medical Center
- **Existing Site URL:** https://coremedcenter.com
- **Current Platform:** Unknown (heavily JS-rendered; likely Squarespace, Wix, or custom CMS)
- **Secondary Site:** https://coreworkerscomp.com (workers comp satellite site — may need to merge content)
- **Build Type:** Multi-location migration
- **Build Classification:** Local Clinic (patients visit physical locations)

---

## Locations

| Location | Address | Phone |
|----------|---------|-------|
| Blue Springs, MO (Primary) | 1131 W Main St Suite C, Blue Springs, MO 64015 | (816) 229-1941 / (816) 427-0201 |
| Overland Park, KS | 10520 Barkley St, Suite 120, Overland Park, KS 66212 | (913) 386-5581 |

**Service Area:** Greater Kansas City metro (Blue Springs, Grain Valley, Overland Park, Shawnee, Lenexa, Lee's Summit)

---

## GBP Data (Preliminary — Awaiting Bobbee Confirmation)

### Blue Springs, MO Location
- **Known PlaceID:** ChIJ7bWPCLQbwYcROUQO0t22wvg
- **Yelp Category:** Chiropractors (possible indicator of GBP category)
- **GBP URL:** PENDING Bobbee's response
- **CID:** PENDING

### Overland Park, KS Location
- **GBP URL:** PENDING Bobbee's response
- **PlaceID:** PENDING
- **CID:** PENDING

**CRITICAL NOTE:** GBP categories must be confirmed character-by-character before architecture is locked. Interaction sent to Bobbee — waiting for response.

---

## Providers (from page list)

| Provider | Credentials | Page |
|----------|-------------|------|
| Dr. Paul Doskey | MD | /dr-paul-doskey-md |
| C. Alan Hopewell | Ph.D., MP, ABPP, Fellow | /c-alan-hopewell-ph-d-mp-abpp-fellow |
| Matt Elniff | PT, MPT, FAAOMPT | /matt-elniff-pt-mpt-faaompt |
| Dr. Aston Goldsworthy | DC, MSN, FNP-BC | /dr-aston-goldsworthy-dc-msn-fnp-bc |
| Dr. Jack Currin | Ph.D. | /dr-jack-currin-ph-d |
| Carleigh Emanuel | OTD, OTR/L | /carleigh-emanuel-otd-otrl |
| Monica Cass | RPT | /monica-cass-rpt |
| Amanda Spiegel | LMSW, LCSW | /amanda-spiegel-lmsw-lcsw |
| Dr. Patrick Goldsworthy | DC | /dr-patrick-goldsworthy-dc |
| Dr. Devyn Chapman | DC | /dr-devyn-chapman-dc |
| Kristina Mitchell | DNP, FNP-C | /kristina-mitchell-dnp-fnp-c |

**Note:** Dr. Paul Doskey MD is likely the primary physiatrist (Physical Medicine & Rehabilitation specialist). This sets the GBP primary category direction.

---

## Service Inventory (from existing site)

### Current Page Structure (Flat URL)

| Current URL | Service/Topic |
|-------------|--------------|
| /pain-management | Pain Management |
| /physical-therapy | Physical Therapy |
| /chiropractic-services | Chiropractic Services |
| /functional-medicine | Functional Medicine |
| /behavioral-health-services | Behavioral Health |
| /outpatient-medical-rehabilitation | Outpatient Medical Rehabilitation |
| /injury-rehabilitation | Injury Rehabilitation |
| /acute-inflammation-treatment | Acute Inflammation Treatment |
| /advanced-diagnostic-testing | Advanced Diagnostic Testing |
| /occupational-medicine-dot-physicals | Occupational Medicine / DOT Physicals |
| /work-conditioning-and-work-hardening-therapy | Work Conditioning & Work Hardening |
| /allergy-testing-and-immunotherapy | Allergy Testing & Immunotherapy |
| /non-medicated-weight-management | Non-Medicated Weight Management |
| /concussion-treatment | Concussion Treatment |
| /headache-treatment | Headache Treatment |
| /sciatica-pain-treatment | Sciatica Pain Treatment |

### Specialty Programs
| /headache-migraine-program | Headache & Migraine Program |
| /nonsurgical-osteoarthritis-of-the-knee-program | Nonsurgical OA Knee Program |
| /chronic-back-pain-program | Chronic Back Pain Program |
| /balance-and-fall-prevention-program | Balance & Fall Prevention |
| /comprehensive-multiple-specialty-programs-cmps | CMPS Overview |

### Condition/Body Part Pages
| /neck | Neck Pain |
| /back | Back Pain |
| /shoulder | Shoulder Pain |
| /knee | Knee Pain |
| /hip | Hip Pain |
| /foot-ankle | Foot & Ankle |
| /hand-wrist | Hand & Wrist |

### Patient Type Pages
| /auto-accident-victims | Auto Accident Victims |
| /auto-accident-injury | Auto Accident Injury |
| /personal-injury-care | Personal Injury Care |
| /active-adults-and-athletes | Active Adults & Athletes |
| /chronic-pain-patients | Chronic Pain Patients |
| /neuropathy-patients | Neuropathy Patients |
| /employers-and-case-managers | Employers & Case Managers |
| /medical-legal-support | Medical Legal Support |
| /workers-compensation-kansas | Workers Compensation Kansas |
| /owcp-dol | OWCP/DOL |

### Blog Posts (at /articles)
1. /articles/what-is-physical-medicine
2. /articles/the-difference-between-physical-therapy-and-rehabilitation
3. /articles/chronic-pain-program
4. /articles/allergy-testing-and-immunotherapy
5. /articles/what-to-expect-at-a-physiatry-appointment
6. /articles/what-you-should-and-shouldnt-do-after-botox
7. /articles/the-importance-of-a-custom-chiropractic-treatment-plan
8. /articles/treatment-of-motor-vehicle-accident-injuries
9. /articles/pain-management-clinics-what-to-expect-at-first-visit

---

## Content Quality Assessment (Preliminary)

**CRITICAL FINDING:** The site is heavily JavaScript-rendered. WebFetch extracts mostly schema markup and metadata. Actual body content appears to be ~150-200 words per page — very thin.

| Page Type | Estimated Grade | Notes |
|-----------|----------------|-------|
| Pain Management | F | ~150 words, boilerplate FAQ only |
| Physical Therapy | F | ~150 words, thin FAQ |
| Chiropractic Services | C | FAQ present but generic |
| Articles/Blog | B (estimate) | Longer form, will need to verify |
| Location Pages | C | Minimal location-specific content |
| Provider Pages | Unknown | JS-rendered, couldn't extract |

**Conclusion:** Most service pages will need full rewrites (Grade C-F). The blog articles may have Grade B content worth preserving. Provider bio pages need individual review.

---

## DataForSEO Summary

- **Total keywords ranked:** 504
- **Position 1:** 3 keywords (unknown which — analysis running)
- **Positions 2-3:** 3 keywords  
- **Positions 4-10:** 24 keywords (opportunity zone)
- **Positions 11-20:** 48 keywords
- **Estimated Traffic Value:** ~774/month (very low — room to grow significantly)

**Key Competitors:** healthgrades.com, webmd.com, vitals.com (directories, not local competitors)
**Notable:** 367 keywords marked as "new" (recent gains) and 371 "lost" — site is in flux

---

## Build Flags

```yaml
build_type: multi-location-migration
build_classification: local-clinic
gbp_count: 2
locations:
  - city: Blue Springs
    state: MO
    slug: blue-springs-mo
  - city: Overland Park
    state: KS
    slug: overland-park-ks
language_flags: [en]
feature_flags: [workers_comp, auto_accident, owcp_dol, attorney_referral, dot_physicals, blog]
secondary_site: coreworkerscomp.com (review for content merge)
```

---

## Pending Intake Items (Interaction Sent)

| Item | Status |
|------|--------|
| GBP URL — Blue Springs | https://maps.app.goo.gl/vCvcRCt8yiFcSXKC6 ✅ Confirmed |
| GBP URL — Overland Park | https://maps.app.goo.gl/LRUVHhUv9YcyPv3JA ✅ Confirmed |
| Same domain or new domain | Same domain (coremedcenter.com) ✅ Confirmed |
| Design personality | **Bold & Modern** ✅ Confirmed (Bobbee 2026-05-18) |
| Brand color direction | Keep existing brand colors from coremedcenter.com ✅ Confirmed |
| Content to preserve/replace | Replace all content; keep provider headshots where usable |

---

## Site Architecture Preview (Draft — Before GBP Lock)

Based on provider credentials and service mix, the likely GBP primary category is:
- **Physical medicine & rehabilitation physician** (due to Dr. Doskey MD + physiatry articles)
- OR **Pain management physician**

Proposed Core 30 category structure (pending GBP confirmation):

```
/physical-medicine/          → Physical Medicine & Rehabilitation category
  /physical-medicine/pain-management/
  /physical-medicine/outpatient-rehabilitation/
  /physical-medicine/injury-rehabilitation/
  /physical-medicine/advanced-diagnostic-testing/

/chiropractic/               → Chiropractic category
  /chiropractic/chiropractic-adjustment/
  /chiropractic/spinal-decompression/
  /chiropractic/sciatica-treatment/

/physical-therapy/           → Physical Therapy category
  /physical-therapy/occupational-therapy/
  /physical-therapy/work-conditioning/
  /physical-therapy/balance-fall-prevention/

/functional-medicine/        → Functional Medicine category
  /functional-medicine/allergy-testing-immunotherapy/
  /functional-medicine/non-medicated-weight-management/
  /functional-medicine/acute-inflammation/

/behavioral-health/          → Behavioral Health category
  /behavioral-health/behavioral-health-services/

/conditions/                 → Conditions Hub (in primary nav)
  /conditions/neck-pain/
  /conditions/back-pain/
  /conditions/shoulder-pain/
  /conditions/knee-pain/
  /conditions/hip-pain/
  /conditions/foot-ankle-pain/
  /conditions/hand-wrist-pain/
  /conditions/headache-migraine/
  /conditions/concussion/
  /conditions/sciatica/
  /conditions/neuropathy/
  /conditions/chronic-pain/
```

**This is a draft pending GBP category confirmation from Bobbee.**

---

## File Locations

```
/PAPERCLIP PROJECTS/CORE V3/
├── client-brief-COR40.md         ← this file
├── ARCHITECTURE.md               ← SEO Architect (post Gate 1)
├── ENTITY-VARIABLES.md           ← SEO Architect (post Gate 1)
├── SCHEMA-PLAN.md                ← SEO Architect (post Gate 1)
├── IMAGE_MANIFEST.md             ← SEO Architect (post Gate 1)
├── VISUAL-CASCADE-CHECKLIST.md  ← SEO Architect (post Gate 1)
├── MIGRATION-AUDIT.md            ← Content audit report
├── RESEARCH.md                   ← DataForSEO research
├── content-deliverables/         ← SEO Writer (post Gate 2)
├── KEYWORD-CONTENT-MAP.md        ← SEO Architect (COR-41)
├── CLIENT-KEYWORD-STRATEGY.md   ← Synthesized from 5 client CSVs
├── client-csv-*.csv              ← 5 raw keyword CSV files from client
└── project/                      ← Tech Builder Astro project
```

---

## Design Concept Selection (Gate 1.5 — PENDING)

```yaml
design_concept_selection:
  approved_concept: "Concept 3 — Full-Bleed Immersive"
  approved_folder: /design-concepts/APPROVED/
  composition: full-bleed-immersive
  mood_direction: cinematic — full-viewport BACKGROUND VIDEO (opacity 0.65) beneath gradient overlay, oversized centered ALL-CAPS headline, stats bar anchored bottom
  color_emphasis: navy #0A0F1E + primary teal #0A7E9A + electric #14D4EE on interactive elements
  approval_date: 2026-05-19
  design_spec_path: /design-concepts/APPROVED/DESIGN-SPEC.md
  hero_video_source: https://clinicboom.co/wp-content/uploads/2025_CoreMedicalCenter_Video_Header_v7.mp4
  hero_video_self_host_path: /public/video/hero-background.mp4
  hero_video_confirmed_by: Bobbee (2026-05-19)
```

**Status:** ✅ Gate 1.5 CLEARED — Bobbee selected Concept 3 (Full-Bleed Immersive) on 2026-05-19. Phase 2 Astro build may proceed.
