# ARCHITECTURE.md — Core Medical Center (COR-40)
## Core 30 Reverse-Silo Architecture

**Generated:** 2026-05-18
**Updated after SEO Architect (COR-41):** 2026-05-19
**Domain:** coremedcenter.com (same domain, 301 redirects)
**Framework:** Core 30 — Astro + Cloudflare Pages
**Design:** Bold & Modern

> ✅ **GBP PRIMARY CONFIRMED:** Primary category = **"Medical center"** (decoded from Google Maps URL protobuf — Blue Springs listing maps.app.goo.gl/vCvcRCt8yiFcSXKC6). Coordinates and CIDs extracted. Secondary GBP categories still best-estimate pending GBP dashboard — marked below. URL slugs are finalized based on service inventory and do not depend on exact secondary category names.

---

## GBP Category Mapping (Best Estimate — Pending Confirmation)

| Role | Category Name | Status |
|------|--------------|--------|
| Primary | **Medical center** | ✅ CONFIRMED (decoded from GBP listing URL) |
| Secondary | Chiropractor | Best-estimate (pending GBP dashboard) |
| Secondary | Physical therapist | Best-estimate |
| Secondary | Occupational health service | Best-estimate |
| Secondary | Weight loss service | Best-estimate |
| Secondary | Behavioral health specialist | Best-estimate |

**Homepage H1 implication:** "Medical Center in Blue Springs, MO & Overland Park, KS" or richer variant incorporating physiatry. Secondary categories drive the 9 category hub pages — finalize exact names after Bobbee confirms GBP secondary list from dashboard.

> ⚠️ **GBP SECONDARY CONFIRMATION NEEDED (from Bobbee):** The SEO Architect identified best-estimate secondary categories below. Please confirm actual GBP secondary categories from the GBP dashboard before architecture is final-locked. Incorrect secondary categories could mean mismatch between category hub H1s and the actual GBP listing — this affects local pack eligibility.

**Estimated secondary GBP categories (flag for board):**
- Occupational health service
- Chiropractor
- Physical therapy clinic
- Pain control clinic
- Rehabilitation center

---

## Core 30 Hierarchy

```
HOMEPAGE HUB
  coremedcenter.com/
  H1: Physical Medicine & Rehabilitation in Blue Springs, MO & Overland Park, KS
  H2 sections (one per GBP secondary category):
    → Chiropractic Care
    → Physical Therapy
    → Functional Medicine
    → Occupational Medicine
    → Behavioral Health Services
  Flat links → ALL service pages (server-rendered HTML, no JS gates)
  CTA: "Schedule Your Appointment"

CATEGORY HUBS (one per GBP secondary category)
  /chiropractic/
  /physical-therapy/
  /physical-medicine/             ← PM&R services under primary GBP category
  /functional-medicine/
  /occupational-medicine/
  /behavioral-health/

SERVICE PAGES (nested under parent category)
  /chiropractic/chiropractic-adjustment/
  /chiropractic/spinal-decompression/
  /chiropractic/sciatica-treatment/
  /chiropractic/headache-treatment/
  /chiropractic/concussion-treatment/

  /physical-therapy/physical-therapy/
  /physical-therapy/occupational-therapy/
  /physical-therapy/work-conditioning-hardening/
  /physical-therapy/balance-fall-prevention/
  /physical-therapy/injury-rehabilitation/

  /physical-medicine/pain-management/
  /physical-medicine/outpatient-rehabilitation/
  /physical-medicine/acute-inflammation-treatment/
  /physical-medicine/advanced-diagnostic-testing/

  /functional-medicine/allergy-testing-immunotherapy/
  /functional-medicine/non-medicated-weight-management/
  /functional-medicine/functional-medicine-services/

  /occupational-medicine/occupational-medicine/
  /occupational-medicine/dot-physicals/
  /occupational-medicine/workers-compensation/
  /occupational-medicine/work-hardening/
  ← OWCP / Federal Workers Comp cluster (Revenue Priority #1 — from client CSVs) →
  /occupational-medicine/owcp-dol/                            ← main hub (301 redirect from /owcp-dol)
  /occupational-medicine/owcp-doctor-kansas-city/             ← primary revenue page
  /occupational-medicine/federal-workers-comp-blue-springs/   ← geo-targeted (currently ranking #5)
  /occupational-medicine/federal-workers-comp-overland-park/  ← geo-targeted (new)
  /occupational-medicine/owcp-claims-assistance/              ← informational, captures "owcp meaning" (#16)
  /occupational-medicine/owcp-case-expansion/                 ← informational, consequential injuries
  /occupational-medicine/owcp-new-patient-guide/              ← top-of-funnel, "how to file owcp claim"
  /occupational-medicine/usps-postal-worker-injury-doctor/    ← agency-specific (USPS)
  /occupational-medicine/tsa-injury-doctor/                   ← agency-specific (TSA)

  /behavioral-health/behavioral-health-services/

CONDITION PAGES (reverse-silo — link UP to service pages)
  /conditions/                    ← Conditions hub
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
  /conditions/osteoarthritis/
  /conditions/herniated-disc/
  /conditions/auto-accident-injuries/
  /conditions/federal-worker-injury/                          ← links up to OWCP Doctor KC + Federal WC pages

SPECIALTY PROGRAM PAGES
  /programs/
  /programs/headache-migraine-program/
  /programs/nonsurgical-knee-program/
  /programs/chronic-back-pain-program/
  /programs/balance-fall-prevention-program/
  /programs/comprehensive-specialty-program/

PATIENT TYPE / REFERRAL PAGES
  /auto-accident-injury/
  /personal-injury/
  /workers-compensation/
  /employers-case-managers/
  /medical-legal-support/
  /active-adults-athletes/
  /who-we-help/injured-federal-employees/                     ← OWCP funnel landing (client CSV — informational)

PROVIDER PAGES
  /providers/                     ← Provider hub
  /providers/dr-paul-doskey-md/
  /providers/c-alan-hopewell/
  /providers/matt-elniff/
  /providers/dr-aston-goldsworthy/
  /providers/dr-jack-currin/
  /providers/carleigh-emanuel/
  /providers/monica-cass/
  /providers/amanda-spiegel/
  /providers/dr-patrick-goldsworthy/
  /providers/dr-devyn-chapman/
  /providers/kristina-mitchell/

LOCATION PAGES (Phase 2 — built after service silo ranks)
  /locations/
  /locations/blue-springs-mo/
  /locations/overland-park-ks/

BLOG
  /blog/                          ← Was /articles/
  /blog/what-is-physical-medicine/
  /blog/physical-therapy-vs-rehabilitation/
  /blog/chronic-pain-program/
  /blog/allergy-testing-and-immunotherapy/
  /blog/what-to-expect-physiatry-appointment/
  /blog/what-you-shouldnt-do-after-botox/
  /blog/custom-chiropractic-treatment-plan/
  /blog/motor-vehicle-accident-injuries/
  /blog/pain-management-clinic-first-visit/

STANDARD PAGES
  /about/
  /contact/
  /request-appointment/           ← High-traffic: /request-an-appointment ranked for "coremed"
  /privacy-policy/
  /sitemap/
```

---

## Total Page Count (Revised after SEO Architect COR-41)

| Section | Count | Notes |
|---------|-------|-------|
| Homepage | 1 | |
| Category Hubs | 9 | Expanded: + Regenerative Orthopedics, + Diagnostics, + Wellness (merged Functional Medicine) |
| Service Pages | 47 | Expanded: OWCP cluster fully enumerated (9 sub-pages), TSA agency page, auto accident sub-pages, PRP/stem cell, EMG/qEEG |
| Condition Pages | 21 | Expanded from 16 (added Whiplash, Post-Concussion, TBI, Carpal Tunnel, Seasonal Allergies, PTSD) |
| Audience Pages | 4 | Was "Patient Type Pages" |
| Provider Pages | 12 (hub + 11) | |
| Specialty Program Pages | 5 | Pending Bobbee approval on whether programs stay as standalone or fold into service pages |
| Location Pages (Phase 2) | 3 | |
| Blog Posts | 9 migrated + 75 new recommended | **Requires Bobbee approval on blog scope** |
| Standard Pages | 7 | Added /attorneys-legal-partners/, /employers-case-managers/ |
| Spanish Pages (Phase 2) | 3+ | /es/quiropractico/ and others |
| **TOTAL (Phase 1)** | **~100** | **Pending Bobbee decisions on blog scope, weight management, regenerative orthopedics** |

---

## Condition-to-Service Coverage Matrix

| Condition | Links Up To |
|-----------|------------|
| Neck Pain | Chiropractic Adjustment, Spinal Decompression, Physical Therapy, Pain Management |
| Back Pain | Chiropractic Adjustment, Spinal Decompression, Pain Management, Physical Therapy |
| Shoulder Pain | Chiropractic Adjustment, Physical Therapy, Pain Management |
| Knee Pain | Physical Therapy, Pain Management, Nonsurgical Knee Program, Occupational Therapy |
| Hip Pain | Physical Therapy, Chiropractic Adjustment, Pain Management |
| Foot & Ankle Pain | Physical Therapy, Chiropractic Adjustment |
| Hand & Wrist Pain | Physical Therapy, Occupational Therapy |
| Headache & Migraine | Headache Treatment (Chiro), Pain Management, Headache-Migraine Program |
| Concussion | Concussion Treatment (Chiro), Physical Therapy, Behavioral Health |
| Sciatica | Sciatica Treatment (Chiro), Spinal Decompression, Pain Management |
| Neuropathy | Pain Management, Advanced Diagnostic Testing, Functional Medicine |
| Chronic Pain | Pain Management, Physical Therapy, Behavioral Health, Functional Medicine |
| Osteoarthritis | Nonsurgical Knee Program, Physical Therapy, Pain Management |
| Herniated Disc | Spinal Decompression, Chiropractic Adjustment, Pain Management |
| Auto Accident Injuries | Pain Management, Physical Therapy, Chiropractic Adjustment, Injury Rehabilitation |

**Coverage Check:**
- Every service page has 2+ condition pages pointing to it ✓
- Spinal Decompression: ← Neck, Back, Sciatica, Herniated Disc (4 conditions ✓)
- Headache Treatment: ← Headache & Migraine (1 condition ⚠️ — also receives from /programs/headache-migraine-program/)
- Concussion Treatment: ← Concussion (1 condition ⚠️ — supplement with auto accident page)
- Work Conditioning: ← Workers Compensation, Auto Accident pages (2 ✓)

---

## Navigation Design

```
[Core Medical Center Logo]
[Services ▾] [Conditions ▾] [Programs ▾] [Providers] [About] [Contact] [Schedule Now →]

Services Mega Menu:
┌─────────────────────────────────────────────────────────────────────┐
│  CHIROPRACTIC CARE         PHYSICAL THERAPY                         │
│  → Chiropractic Adjustment  → Physical Therapy                      │
│  → Spinal Decompression     → Occupational Therapy                  │
│  → Sciatica Treatment       → Work Conditioning & Hardening         │
│  → Headache Treatment       → Balance & Fall Prevention             │
│  → Concussion Treatment     → Injury Rehabilitation                 │
│                                                                      │
│  PHYSICAL MEDICINE         FUNCTIONAL MEDICINE                       │
│  → Pain Management          → Allergy Testing & Immunotherapy       │
│  → Outpatient Rehab         → Non-Medicated Weight Management       │
│  → Acute Inflammation       → Functional Medicine Services          │
│  → Advanced Diagnostics                                              │
│                                                                      │
│  OCCUPATIONAL MEDICINE     BEHAVIORAL HEALTH                         │
│  → Occupational Medicine    → Behavioral Health Services            │
│  → DOT Physicals                                                     │
│  → Workers Compensation                                              │
│  → OWCP/DOL Services                                                 │
│  → Work Hardening                                                    │
└─────────────────────────────────────────────────────────────────────┘

Conditions Menu:
  Neck Pain | Back Pain | Shoulder Pain | Knee Pain | Hip Pain
  Headache & Migraine | Sciatica | Concussion | Chronic Pain | Neuropathy
  → View All Conditions

Programs Menu:
  Headache & Migraine Program | Nonsurgical Knee Program
  Chronic Back Pain Program | Balance & Fall Prevention
  Comprehensive Specialty Program

CTA: "Schedule Now" (top-right, primary button — visible always)
```

**Mobile nav:** Accordion expansion per category. CTA sticky at bottom of mobile header.

---

## Homepage Flat-Linking Rule

**ALL 21 service pages must appear in server-rendered HTML on the homepage.** No JS gates.

Priority/featured services (larger cards, featured positioning):
1. **Non-Medicated Weight Management** — ranks #5 for "weight loss near.me" (22,200 vol) — P0
2. **Pain Management** — primary revenue driver
3. **Chiropractic Adjustment** — highest GBP signal category
4. **Physical Therapy** — high local search volume
5. **Allergy Testing & Immunotherapy** — ranks for food allergy queries (1,900 vol)

Standard service cards under category H2s: all remaining services.

---

## URL Redirect Map (301 Permanent)

### P0 — CRITICAL (Active SEO rankings — DO NOT MISS)

| Old URL | New URL | SEO Reason |
|---------|---------|-----------|
| `/non-medicated-weight-management` | `/functional-medicine/non-medicated-weight-management/` | **#5 for "weight loss near.me" (22,200 vol)** |
| `/allergy-testing-and-immunotherapy-core` | `/functional-medicine/allergy-testing-immunotherapy/` | Ranks pos 12-19 for food allergy queries (1,900 vol x3) |
| `/allergy-testing-and-immunotherapy` | `/functional-medicine/allergy-testing-immunotherapy/` | Same target |
| `/occupational-medicine-dot-physicals` | `/occupational-medicine/occupational-medicine/` | Ranks pos 39-43 for occupational medicine (14,800 vol x3) |
| `/physical-therapy` | `/physical-therapy/physical-therapy/` | Ranks pos 10 for "physical therapist kansas city mo" (1,000 vol) |
| `/headache-treatment` | `/chiropractic/headache-treatment/` | Ranks pos 53 for "dr for headaches near me" (4,400 vol) |
| `/articles/the-difference-between-physical-therapy-and-rehabilitation` | `/blog/physical-therapy-vs-rehabilitation/` | Ranks pos 17 for "what is physical rehabilitation" (720 vol) |

### HIGH — Active Rankings

| Old URL | New URL |
|---------|---------|
| `/chiropractic-services` | `/chiropractic/chiropractic-adjustment/` |
| `/pain-management` | `/physical-medicine/pain-management/` |
| `/sciatica-pain-treatment` | `/chiropractic/sciatica-treatment/` |
| `/concussion-treatment` | `/chiropractic/concussion-treatment/` |
| `/owcp-dol` | `/occupational-medicine/owcp-dol/` |

### MEDIUM — Structural

| Old URL | New URL |
|---------|---------|
| `/functional-medicine` | `/functional-medicine/functional-medicine-services/` |
| `/behavioral-health-services` | `/behavioral-health/behavioral-health-services/` |
| `/outpatient-medical-rehabilitation` | `/physical-medicine/outpatient-rehabilitation/` |
| `/injury-rehabilitation` | `/physical-therapy/injury-rehabilitation/` |
| `/acute-inflammation-treatment` | `/physical-medicine/acute-inflammation-treatment/` |
| `/advanced-diagnostic-testing` | `/physical-medicine/advanced-diagnostic-testing/` |
| `/work-conditioning-and-work-hardening-therapy` | `/occupational-medicine/work-hardening/` |
| `/request-an-appointment` | `/request-appointment/` |

### Condition Pages

| Old URL | New URL |
|---------|---------|
| `/neck` | `/conditions/neck-pain/` |
| `/back` | `/conditions/back-pain/` |
| `/shoulder` | `/conditions/shoulder-pain/` |
| `/knee` | `/conditions/knee-pain/` |
| `/hip` | `/conditions/hip-pain/` |
| `/foot-ankle` | `/conditions/foot-ankle-pain/` |
| `/hand-wrist` | `/conditions/hand-wrist-pain/` |
| `/chronic-pain-patients` | `/conditions/chronic-pain/` |
| `/neuropathy-patients` | `/conditions/neuropathy/` |

### Specialty Programs

| Old URL | New URL |
|---------|---------|
| `/headache-migraine-program` | `/programs/headache-migraine-program/` |
| `/nonsurgical-osteoarthritis-of-the-knee-program` | `/programs/nonsurgical-knee-program/` |
| `/chronic-back-pain-program` | `/programs/chronic-back-pain-program/` |
| `/balance-and-fall-prevention-program` | `/programs/balance-fall-prevention-program/` |
| `/comprehensive-multiple-specialty-programs-cmps` | `/programs/comprehensive-specialty-program/` |

### Patient Type / Referral Pages

| Old URL | New URL |
|---------|---------|
| `/auto-accident-victims` | `/auto-accident-injury/` |
| `/auto-accident-injury` | `/auto-accident-injury/` |
| `/personal-injury-care` | `/personal-injury/` |
| `/workers-compensation-kansas` | `/workers-compensation/` |
| `/active-adults-and-athletes` | `/active-adults-athletes/` |
| `/employers-and-case-managers` | `/employers-case-managers/` |
| `/medical-legal-support` | `/medical-legal-support/` |

### Provider Pages

| Old URL | New URL |
|---------|---------|
| `/dr-paul-doskey-md` | `/providers/dr-paul-doskey-md/` |
| `/c-alan-hopewell-ph-d-mp-abpp-fellow` | `/providers/c-alan-hopewell/` |
| `/matt-elniff-pt-mpt-faaompt` | `/providers/matt-elniff/` |
| `/dr-aston-goldsworthy-dc-msn-fnp-bc` | `/providers/dr-aston-goldsworthy/` |
| `/dr-jack-currin-ph-d` | `/providers/dr-jack-currin/` |
| `/carleigh-emanuel-otd-otrl` | `/providers/carleigh-emanuel/` |
| `/monica-cass-rpt` | `/providers/monica-cass/` |
| `/amanda-spiegel-lmsw-lcsw` | `/providers/amanda-spiegel/` |
| `/dr-patrick-goldsworthy-dc` | `/providers/dr-patrick-goldsworthy/` |
| `/dr-devyn-chapman-dc` | `/providers/dr-devyn-chapman/` |
| `/kristina-mitchell-dnp-fnp-c` | `/providers/kristina-mitchell/` |

### Blog Posts

| Old URL | New URL |
|---------|---------|
| `/articles/what-is-physical-medicine` | `/blog/what-is-physical-medicine/` |
| `/articles/the-difference-between-physical-therapy-and-rehabilitation` | `/blog/physical-therapy-vs-rehabilitation/` |
| `/articles/chronic-pain-program` | `/blog/chronic-pain-program/` |
| `/articles/allergy-testing-and-immunotherapy` | `/blog/allergy-testing-and-immunotherapy/` |
| `/articles/what-to-expect-at-a-physiatry-appointment` | `/blog/what-to-expect-physiatry-appointment/` |
| `/articles/what-you-should-and-shouldnt-do-after-botox` | `/blog/what-you-shouldnt-do-after-botox/` |
| `/articles/the-importance-of-a-custom-chiropractic-treatment-plan` | `/blog/custom-chiropractic-treatment-plan/` |
| `/articles/treatment-of-motor-vehicle-accident-injuries` | `/blog/motor-vehicle-accident-injuries/` |
| `/articles/pain-management-clinics-what-to-expect-at-first-visit` | `/blog/pain-management-clinic-first-visit/` |
| `/articles` | `/blog/` |

---

## Multilingual Opportunity

DataForSEO flagged: "quiropráctico near me" — 6,600 vol, pos 65 on `/chiropractic-services`

**Recommendation:** Add `/es/quiropractico/` Spanish chiropractic page in Phase 2 alongside location pages. Do not build in Phase 1 — focus English silo first.

---

## Secondary Domain: coreworkerscomp.com

**Decision pending:** Should coreworkerscomp.com content be merged into coremedcenter.com?

**Recommendation:** Yes — merge via 301 redirects from coreworkerscomp.com to the `/workers-compensation/` and `/occupational-medicine/` sections of coremedcenter.com. This consolidates link authority. **Confirm with Bobbee before acting.**

---

## Content Investment Priority (by SEO value)

| Priority | Page | Rationale |
|----------|------|-----------|
| P0 | /functional-medicine/non-medicated-weight-management/ | #5 for 22,200 vol keyword |
| P1 | /functional-medicine/allergy-testing-immunotherapy/ | 3 keywords at 1,900 vol each |
| P1 | /occupational-medicine/occupational-medicine/ | 3 keywords at 14,800 vol each |
| P2 | /physical-therapy/physical-therapy/ | pos 10 for 1,000 vol keyword |
| P2 | /chiropractic/headache-treatment/ | pos 53 → push toward top 10 |
| P2 | /physical-medicine/pain-management/ | Core revenue service |
| P3 | All other service pages | Standard 1,500-word treatment |

**Minimum word counts:**
- P0 page: 2,500+ words
- P1 pages: 2,000+ words
- P2 pages: 1,800+ words
- Standard service pages: 1,200-1,500 words
- Condition pages: 900-1,200 words

---

## Gate 1 Checklist (Before Architecture Lock)

- [ ] Bobbee confirms exact GBP primary category name (character-by-character)
- [ ] Bobbee confirms all GBP secondary category names
- [ ] GBP URL provided for Blue Springs, MO
- [ ] GBP URL provided for Overland Park, KS
- [ ] coreworkerscomp.com merge decision confirmed
- [ ] Review count & rating confirmed for both GBPs
- [ ] Architecture document approved

**GATE 1 IS NOT PASSED UNTIL ALL ITEMS ABOVE ARE CHECKED.**
