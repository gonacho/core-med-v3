# ENTITY-VARIABLES.md — Core Medical Center (COR-40)
## Schema Entity Variables

**Generated:** 2026-05-18
**Domain:** coremedcenter.com
**Purpose:** Feeds schema strategy (SCHEMA-PLAN.md) and all structured data blocks

> ✅ **GBP PRIMARY CONFIRMED:** Primary GBP category is **"Medical center"** (decoded from Google Maps URL protobuf, Blue Springs listing: maps.app.goo.gl/vCvcRCt8yiFcSXKC6). Coordinates and CIDs confirmed. Secondary categories still best-estimate — pending GBP dashboard verification. Fields marked [PENDING] still require Bobbee input.

---

## A. Business Entity

| Variable | Value |
|----------|-------|
| `@type` | `MedicalClinic` |
| `name` | Core Medical Center |
| `legalName` | Core Medical Center (confirm with Bobbee) |
| `url` | https://coremedcenter.com |
| `logo` | https://coremedcenter.com/images/core-medical-center-logo.svg |
| `telephone_primary` | +18162291941 |
| `telephone_secondary` | +18164270201 |
| `email` | [PENDING — obtain from Bobbee] |
| `priceRange` | $$ |
| `currenciesAccepted` | USD |
| `paymentAccepted` | Cash, Check, Credit Card, Insurance |

### Locations

**Location 1 — Blue Springs, MO (Primary)**
| Variable | Value |
|----------|-------|
| `name` | Core Medical Center — Blue Springs |
| `streetAddress` | 1131 W Main St Suite C |
| `addressLocality` | Blue Springs |
| `addressRegion` | MO |
| `postalCode` | 64015 |
| `addressCountry` | US |
| `telephone` | +18162291941 |
| `geo.latitude` | 39.0185894 |
| `geo.longitude` | -94.2787321 |
| `hasMap` | https://maps.app.goo.gl/vCvcRCt8yiFcSXKC6 |
| `gbp_cid` | 17925090530716173369 |
| `gbp_id` | /g/1hc2m6gp8 |
| `branchCode` | BSM |

**Location 2 — Overland Park, KS**
| Variable | Value |
|----------|-------|
| `name` | Core Medical Center — Overland Park |
| `streetAddress` | 10520 Barkley St Suite 120 |
| `addressLocality` | Overland Park |
| `addressRegion` | KS |
| `postalCode` | 66212 |
| `addressCountry` | US |
| `telephone` | +19133865581 |
| `geo.latitude` | 38.9377883 |
| `geo.longitude` | -94.6652952 |
| `hasMap` | https://maps.app.goo.gl/LRUVHhUv9YcyPv3JA |
| `gbp_cid` | 8486832809444622965 |
| `gbp_id` | /g/11vyd27bl9 |
| `branchCode` | OPK |

---

## B. GBP Entity Variables

| Variable | Value |
|----------|-------|
| `gbp_primary_category` | **Medical center** ✅ CONFIRMED (decoded from Google Maps listing URL) |
| `gbp_secondary_categories` | Best-estimate: Chiropractor, Physical therapist, Occupational health service, Weight loss service, Behavioral health specialist — [PENDING GBP dashboard verification] |
| `gbp_place_id_blue_springs` | ChIJ7bWPCLQbwYcROUQO0t22wvg |
| `gbp_place_id_overland_park` | 0x87c0ebc60424164b:0x75c749799b13c275 (hex) |
| `gbp_cid_blue_springs` | 17925090530716173369 ✅ |
| `gbp_cid_overland_park` | 8486832809444622965 ✅ |
| `gbp_review_count_blue_springs` | [PENDING] |
| `gbp_review_rating_blue_springs` | [PENDING] |
| `gbp_review_count_overland_park` | [PENDING] |
| `gbp_review_rating_overland_park` | [PENDING] |

---

## C. Primary Person Entity (E-E-A-T)

| Variable | Value |
|----------|-------|
| `person_name` | Paul Doskey |
| `person_title` | MD |
| `person_specialty` | Physical Medicine & Rehabilitation (Physiatry) |
| `person_npi` | [PENDING — look up NPI registry] |
| `person_license_state` | Missouri |
| `person_license_url` | [PENDING — MO Board of Healing Arts] |
| `person_linkedin` | [PENDING — obtain from Bobbee] |
| `person_image` | https://coremedcenter.com/images/providers/dr-paul-doskey-md.jpg |
| `person_sameAs` | [NPI URL, LinkedIn URL, ABPMR URL if applicable] |

**Additional Key Providers:**
| Name | Credentials | Specialty |
|------|-------------|-----------|
| C. Alan Hopewell | Ph.D., MP, ABPP, Fellow | Psychology/Behavioral Health |
| Matt Elniff | PT, MPT, FAAOMPT | Physical Therapy |
| Dr. Aston Goldsworthy | DC, MSN, FNP-BC | Chiropractic + Nursing |
| Dr. Jack Currin | Ph.D. | Psychology |
| Carleigh Emanuel | OTD, OTR/L | Occupational Therapy |
| Monica Cass | RPT | Physical Therapy |
| Amanda Spiegel | LMSW, LCSW | Social Work / Behavioral Health |
| Dr. Patrick Goldsworthy | DC | Chiropractic |
| Dr. Devyn Chapman | DC | Chiropractic |
| Kristina Mitchell | DNP, FNP-C | Family Nurse Practitioner |

---

## D. Classification Entities

| Variable | Value |
|----------|-------|
| `schema_local_business_type` | `MedicalClinic` |
| `schema_medical_specialty` | `PhysicalMedicine` |
| `naics_code` | 621111 (Offices of Physicians, except Mental Health Specialists) |
| `naics_secondary` | 621340 (Offices of Physical, Occupational & Speech-Language Therapists) |
| `sic_code` | 8011 (Offices and Clinics of Doctors of Medicine) |
| `isic_code` | 8610 (Hospital activities — partial match) |

---

## E. Proximity Entities (Geo-Enrichment — Blue Springs, MO)

These appear in `containsPlace` and `mentions` schema properties to establish geographic entity stacking.

### Local Landmarks (with Wikipedia URLs)

| Entity | Type | Wikipedia URL | Relevance |
|--------|------|--------------|-----------|
| Fleming Park | Recreation Area | https://en.wikipedia.org/wiki/Fleming_Park | 2 miles from clinic; Jackson County's largest park |
| Lake Jacomo | Lake | https://en.wikipedia.org/wiki/Lake_Jacomo | Within Fleming Park; major community landmark |
| Little Blue Trace Trail | Trail | https://en.wikipedia.org/wiki/Little_Blue_Trace | Passes through Blue Springs; active adults/athletes relevance |

> Note: Burr Oak Woods Conservation Area (Blue Springs) may also qualify — confirm Wikipedia entry exists.

### Local Annual Event

| Entity | Type | Wikipedia URL | Relevance |
|--------|------|--------------|-----------|
| Kansas City Chiefs | NFL Team | https://en.wikipedia.org/wiki/Kansas_City_Chiefs | Regional sports identity; sports injury/athlete rehab connection |

> Preferred event: A Blue Springs or Jackson County annual event. If no suitable Wikipedia entry exists for local events, use Nelson-Atkins Museum of Art (KC) as regional landmark: https://en.wikipedia.org/wiki/Nelson-Atkins_Museum_of_Art

### City Entity

| Entity | Wikipedia URL |
|--------|--------------|
| Blue Springs, Missouri | https://en.wikipedia.org/wiki/Blue_Springs,_Missouri |
| Overland Park, Kansas | https://en.wikipedia.org/wiki/Overland_Park,_Kansas |
| Kansas City, Missouri | https://en.wikipedia.org/wiki/Kansas_City,_Missouri |

---

## F. Industry Topic Entities (Wikipedia URLs)

### Primary Industry

| Topic | Wikipedia URL |
|-------|--------------|
| Physical Medicine and Rehabilitation | https://en.wikipedia.org/wiki/Physical_medicine_and_rehabilitation |
| Physiatry | https://en.wikipedia.org/wiki/Physiatry |

### Service Topics

| Topic | Wikipedia URL |
|-------|--------------|
| Chiropractic | https://en.wikipedia.org/wiki/Chiropractic |
| Physical therapy | https://en.wikipedia.org/wiki/Physical_therapy |
| Occupational therapy | https://en.wikipedia.org/wiki/Occupational_therapy |
| Pain management | https://en.wikipedia.org/wiki/Pain_management |
| Spinal decompression | https://en.wikipedia.org/wiki/Spinal_decompression |
| Allergy immunotherapy | https://en.wikipedia.org/wiki/Allergen_immunotherapy |
| Functional medicine | https://en.wikipedia.org/wiki/Functional_medicine |
| Behavioral health | https://en.wikipedia.org/wiki/Behavioral_health_care |
| Occupational medicine | https://en.wikipedia.org/wiki/Occupational_medicine |

### Condition Topics

| Topic | Wikipedia URL |
|-------|--------------|
| Neck pain | https://en.wikipedia.org/wiki/Neck_pain |
| Back pain | https://en.wikipedia.org/wiki/Back_pain |
| Sciatica | https://en.wikipedia.org/wiki/Sciatica |
| Migraine | https://en.wikipedia.org/wiki/Migraine |
| Concussion | https://en.wikipedia.org/wiki/Concussion |
| Osteoarthritis | https://en.wikipedia.org/wiki/Osteoarthritis |
| Herniated disc | https://en.wikipedia.org/wiki/Spinal_disc_herniation |
| Chronic pain | https://en.wikipedia.org/wiki/Chronic_pain |
| Peripheral neuropathy | https://en.wikipedia.org/wiki/Peripheral_neuropathy |
| Obesity | https://en.wikipedia.org/wiki/Obesity |
| Food allergy | https://en.wikipedia.org/wiki/Food_allergy |

---

## G. sameAs URLs (Business Entity)

| Source | URL |
|--------|-----|
| BBB | https://www.bbb.org/us/mo/blue-springs/profile/specialists/core-medical-center-0714-1000014756 |
| Yelp | [PENDING — confirm Yelp listing URL] |
| Healthgrades | [PENDING — confirm Healthgrades listing URL] |
| Facebook | [PENDING — from Bobbee] |
| Instagram | [PENDING — from Bobbee] |
| LinkedIn | [PENDING — from Bobbee] |
| Google Maps (Blue Springs) | https://www.google.com/maps/place/?q=place_id:ChIJ7bWPCLQbwYcROUQO0t22wvg |
| Google Maps (Overland Park) | [PENDING — GBP URL from Bobbee] |

---

## H. Business Hours Template

```json
"openingHoursSpecification": [
  {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    "opens": "[PENDING]",
    "closes": "[PENDING]"
  },
  {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Saturday"],
    "opens": "[PENDING]",
    "closes": "[PENDING — or 'Closed']"
  }
]
```

**[PENDING: Bobbee must provide hours for both locations. May differ between Blue Springs and Overland Park.]**

---

## I. Service Area (areaServed)

```json
"areaServed": [
  {"@type": "City", "name": "Blue Springs", "sameAs": "https://en.wikipedia.org/wiki/Blue_Springs,_Missouri"},
  {"@type": "City", "name": "Overland Park", "sameAs": "https://en.wikipedia.org/wiki/Overland_Park,_Kansas"},
  {"@type": "City", "name": "Lee's Summit", "sameAs": "https://en.wikipedia.org/wiki/Lee%27s_Summit,_Missouri"},
  {"@type": "City", "name": "Grain Valley", "sameAs": "https://en.wikipedia.org/wiki/Grain_Valley,_Missouri"},
  {"@type": "City", "name": "Shawnee", "sameAs": "https://en.wikipedia.org/wiki/Shawnee,_Kansas"},
  {"@type": "City", "name": "Lenexa", "sameAs": "https://en.wikipedia.org/wiki/Lenexa,_Kansas"},
  {"@type": "AdministrativeArea", "name": "Kansas City Metropolitan Area", "sameAs": "https://en.wikipedia.org/wiki/Kansas_City_metropolitan_area"}
]
```

---

## Pending Variables Checklist

- [ ] GBP primary category (exact name, character-by-character)
- [ ] All GBP secondary category names
- [ ] GBP CID for Blue Springs
- [ ] GBP CID for Overland Park
- [ ] GBP URL for Overland Park
- [ ] Review count + rating (both locations)
- [ ] Business email address
- [ ] Business hours (both locations)
- [ ] Dr. Paul Doskey NPI number
- [ ] Social media handles (Facebook, Instagram, LinkedIn, TikTok, YouTube)
- [ ] Yelp listing URL
- [ ] Healthgrades listing URL
- [ ] Geo coordinates for both locations
- [ ] Legal business name (for schema)
