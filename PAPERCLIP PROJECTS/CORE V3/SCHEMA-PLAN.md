# SCHEMA-PLAN.md — Core Medical Center (COR-40)
## Entity-Stacked Schema Strategy

**Generated:** 2026-05-18
**Domain:** coremedcenter.com
**Framework:** Core 30 Schema Blocks A–I

> ⚠️ All [PENDING] fields must be filled from ENTITY-VARIABLES.md before schema code is written.

---

## Schema Architecture Overview

Core Medical Center requires **9 schema blocks** across the site:

| Block | Type | Pages |
|-------|------|-------|
| A | MedicalClinic (HQ / Both Locations) | Homepage, Location pages |
| B | MedicalSpecialty + MedicalTherapy | All service pages |
| C | MedicalCondition | All condition pages |
| D | BreadcrumbList | All non-homepage pages |
| E | FAQPage | Service pages, condition pages, blog posts |
| F | Person (Providers) | All 11 provider pages |
| G | Article / BlogPosting | All 9 blog posts |
| H | LocalBusiness (Branch) | Location pages |
| I | WebPage / WebSite | All pages (base) |

---

## Block A: MedicalClinic — Main Entity

**Applied to:** Homepage (represents entire organization)

```json
{
  "@context": "https://schema.org",
  "@type": ["MedicalClinic", "LocalBusiness"],
  "@id": "https://coremedcenter.com/#organization",
  "name": "Core Medical Center",
  "url": "https://coremedcenter.com",
  "logo": {
    "@type": "ImageObject",
    "url": "https://coremedcenter.com/images/core-medical-center-logo.svg",
    "width": 300,
    "height": 80
  },
  "image": "https://coremedcenter.com/images/core-medical-center-exterior.jpg",
  "description": "Core Medical Center is an integrated multi-specialty clinic serving Blue Springs, MO and Overland Park, KS. Our team of physicians, chiropractors, physical therapists, and behavioral health specialists treats pain, injury, and chronic conditions using a comprehensive, coordinated care model.",
  "medicalSpecialty": [
    "PhysicalMedicine",
    "ChiropracticCare"
  ],
  "telephone": "+18162291941",
  "email": "[PENDING]",
  "priceRange": "$$",
  "currenciesAccepted": "USD",
  "paymentAccepted": "Cash, Check, Credit Card, Health Insurance",
  "sameAs": [
    "https://www.bbb.org/us/mo/blue-springs/profile/specialists/core-medical-center-0714-1000014756",
    "[PENDING: Yelp URL]",
    "[PENDING: Facebook URL]",
    "[PENDING: Instagram URL]",
    "[PENDING: LinkedIn URL]",
    "https://www.google.com/maps/place/?q=place_id:ChIJ7bWPCLQbwYcROUQO0t22wvg"
  ],
  "location": [
    {"@id": "https://coremedcenter.com/#location-blue-springs"},
    {"@id": "https://coremedcenter.com/#location-overland-park"}
  ],
  "areaServed": [
    {"@type": "City", "name": "Blue Springs", "sameAs": "https://en.wikipedia.org/wiki/Blue_Springs,_Missouri"},
    {"@type": "City", "name": "Overland Park", "sameAs": "https://en.wikipedia.org/wiki/Overland_Park,_Kansas"},
    {"@type": "City", "name": "Lee's Summit"},
    {"@type": "City", "name": "Grain Valley"},
    {"@type": "City", "name": "Shawnee"},
    {"@type": "City", "name": "Lenexa"},
    {"@type": "AdministrativeArea", "name": "Kansas City Metropolitan Area", "sameAs": "https://en.wikipedia.org/wiki/Kansas_City_metropolitan_area"}
  ],
  "hasMap": "https://www.google.com/maps/place/?q=place_id:ChIJ7bWPCLQbwYcROUQO0t22wvg",
  "containsPlace": [
    {
      "@type": "LandmarksOrHistoricalBuildings",
      "name": "Fleming Park",
      "sameAs": "https://en.wikipedia.org/wiki/Fleming_Park"
    },
    {
      "@type": "LakeBodyOfWater",
      "name": "Lake Jacomo",
      "sameAs": "https://en.wikipedia.org/wiki/Lake_Jacomo"
    }
  ],
  "knowsAbout": [
    {"@type": "MedicalSpecialty", "name": "Physical Medicine and Rehabilitation", "sameAs": "https://en.wikipedia.org/wiki/Physical_medicine_and_rehabilitation"},
    {"@type": "MedicalSpecialty", "name": "Chiropractic", "sameAs": "https://en.wikipedia.org/wiki/Chiropractic"},
    {"@type": "MedicalSpecialty", "name": "Physical Therapy", "sameAs": "https://en.wikipedia.org/wiki/Physical_therapy"},
    {"@type": "MedicalSpecialty", "name": "Occupational Medicine", "sameAs": "https://en.wikipedia.org/wiki/Occupational_medicine"},
    {"@type": "MedicalSpecialty", "name": "Pain Management", "sameAs": "https://en.wikipedia.org/wiki/Pain_management"}
  ],
  "founder": {
    "@id": "https://coremedcenter.com/providers/dr-paul-doskey-md/#person"
  }
}
```

---

## Block A-Branch: LocalBusiness — Blue Springs Location

```json
{
  "@context": "https://schema.org",
  "@type": ["MedicalClinic", "LocalBusiness"],
  "@id": "https://coremedcenter.com/#location-blue-springs",
  "name": "Core Medical Center — Blue Springs",
  "parentOrganization": {"@id": "https://coremedcenter.com/#organization"},
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "1131 W Main St Suite C",
    "addressLocality": "Blue Springs",
    "addressRegion": "MO",
    "postalCode": "64015",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "[PENDING]",
    "longitude": "[PENDING]"
  },
  "telephone": "+18162291941",
  "hasMap": "[PENDING: GBP URL]",
  "openingHoursSpecification": "[PENDING — see ENTITY-VARIABLES.md Block H]",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "[PENDING]",
    "reviewCount": "[PENDING]",
    "bestRating": 5,
    "worstRating": 1
  }
}
```

---

## Block A-Branch: LocalBusiness — Overland Park Location

```json
{
  "@context": "https://schema.org",
  "@type": ["MedicalClinic", "LocalBusiness"],
  "@id": "https://coremedcenter.com/#location-overland-park",
  "name": "Core Medical Center — Overland Park",
  "parentOrganization": {"@id": "https://coremedcenter.com/#organization"},
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "10520 Barkley St Suite 120",
    "addressLocality": "Overland Park",
    "addressRegion": "KS",
    "postalCode": "66212",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "[PENDING]",
    "longitude": "[PENDING]"
  },
  "telephone": "+19133865581",
  "hasMap": "[PENDING: GBP URL]",
  "openingHoursSpecification": "[PENDING]",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "[PENDING]",
    "reviewCount": "[PENDING]",
    "bestRating": 5,
    "worstRating": 1
  }
}
```

---

## Block B: MedicalTherapy (Service Pages)

**Applied to:** Each service page. Template:

```json
{
  "@context": "https://schema.org",
  "@type": "MedicalTherapy",
  "@id": "https://coremedcenter.com/[category]/[service]/#service",
  "name": "[Service Name]",
  "description": "[150-word description]",
  "url": "https://coremedcenter.com/[category]/[service]/",
  "medicalSpecialty": "[Specialty]",
  "study": {
    "@type": "MedicalStudy",
    "healthCondition": {"@id": "https://coremedcenter.com/conditions/[condition]/#condition"}
  },
  "recognizingAuthority": {
    "@type": "MedicalOrganization",
    "name": "[Relevant medical association]",
    "sameAs": "[Wikipedia URL]"
  },
  "relevantSpecialty": {
    "@type": "MedicalSpecialty",
    "name": "[Specialty]",
    "sameAs": "[Wikipedia URL]"
  },
  "provider": {"@id": "https://coremedcenter.com/#organization"},
  "availableService": {"@id": "https://coremedcenter.com/[category]/[service]/#service"}
}
```

### Service Schema Map

| Service Page | @type | medicalSpecialty |
|-------------|-------|-----------------|
| /chiropractic/chiropractic-adjustment/ | MedicalTherapy | Chiropractic |
| /chiropractic/spinal-decompression/ | MedicalTherapy | Chiropractic |
| /chiropractic/sciatica-treatment/ | MedicalTherapy | Chiropractic |
| /chiropractic/headache-treatment/ | MedicalTherapy | Chiropractic |
| /chiropractic/concussion-treatment/ | MedicalTherapy | Chiropractic |
| /physical-therapy/physical-therapy/ | MedicalTherapy | PhysicalTherapy |
| /physical-therapy/occupational-therapy/ | MedicalTherapy | OccupationalTherapy |
| /physical-therapy/work-conditioning-hardening/ | MedicalTherapy | OccupationalTherapy |
| /physical-therapy/balance-fall-prevention/ | MedicalTherapy | PhysicalTherapy |
| /physical-therapy/injury-rehabilitation/ | MedicalTherapy | PhysicalTherapy |
| /physical-medicine/pain-management/ | MedicalTherapy | PhysicalMedicine |
| /physical-medicine/outpatient-rehabilitation/ | MedicalTherapy | PhysicalMedicine |
| /physical-medicine/acute-inflammation-treatment/ | MedicalTherapy | PhysicalMedicine |
| /physical-medicine/advanced-diagnostic-testing/ | DiagnosticLab | PhysicalMedicine |
| /functional-medicine/allergy-testing-immunotherapy/ | MedicalTherapy | Pathology |
| /functional-medicine/non-medicated-weight-management/ | MedicalTherapy | DietNutrition |
| /functional-medicine/functional-medicine-services/ | MedicalTherapy | InternalMedicine |
| /occupational-medicine/occupational-medicine/ | MedicalTherapy | OccupationalMedicine |
| /occupational-medicine/dot-physicals/ | PhysicalExam | OccupationalMedicine |
| /occupational-medicine/workers-compensation/ | MedicalTherapy | OccupationalMedicine |
| /occupational-medicine/owcp-dol/ | MedicalTherapy | OccupationalMedicine |
| /behavioral-health/behavioral-health-services/ | MedicalTherapy | Psychiatry |

---

## Block C: MedicalCondition (Condition Pages)

**Applied to:** Each condition page. Template:

```json
{
  "@context": "https://schema.org",
  "@type": "MedicalCondition",
  "@id": "https://coremedcenter.com/conditions/[condition]/#condition",
  "name": "[Condition Name]",
  "alternateName": "[Common synonym]",
  "description": "[Description]",
  "signOrSymptom": [
    {"@type": "MedicalSymptom", "name": "[Symptom 1]"},
    {"@type": "MedicalSymptom", "name": "[Symptom 2]"},
    {"@type": "MedicalSymptom", "name": "[Symptom 3]"}
  ],
  "cause": [
    {"@type": "MedicalCause", "name": "[Cause 1]"},
    {"@type": "MedicalCause", "name": "[Cause 2]"}
  ],
  "possibleTreatment": [
    {"@id": "https://coremedcenter.com/[category]/[service]/#service"},
    {"@id": "https://coremedcenter.com/[category]/[service2]/#service"}
  ],
  "relevantSpecialty": {
    "@type": "MedicalSpecialty",
    "name": "[Specialty]",
    "sameAs": "[Wikipedia URL]"
  },
  "sameAs": "[Wikipedia URL for condition]"
}
```

### Key Condition sameAs URLs

| Condition | Wikipedia URL |
|-----------|--------------|
| Neck Pain | https://en.wikipedia.org/wiki/Neck_pain |
| Back Pain | https://en.wikipedia.org/wiki/Back_pain |
| Sciatica | https://en.wikipedia.org/wiki/Sciatica |
| Migraine | https://en.wikipedia.org/wiki/Migraine |
| Concussion | https://en.wikipedia.org/wiki/Concussion |
| Osteoarthritis | https://en.wikipedia.org/wiki/Osteoarthritis |
| Herniated disc | https://en.wikipedia.org/wiki/Spinal_disc_herniation |
| Chronic pain | https://en.wikipedia.org/wiki/Chronic_pain |
| Neuropathy | https://en.wikipedia.org/wiki/Peripheral_neuropathy |
| Food allergy | https://en.wikipedia.org/wiki/Food_allergy |
| Obesity | https://en.wikipedia.org/wiki/Obesity |

---

## Block D: BreadcrumbList

**Applied to:** All non-homepage pages. Template:

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://coremedcenter.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "[Category Name]",
      "item": "https://coremedcenter.com/[category]/"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "[Service Name]",
      "item": "https://coremedcenter.com/[category]/[service]/"
    }
  ]
}
```

---

## Block E: FAQPage

**Applied to:** Service pages (3-5 FAQs each), condition pages (3 FAQs each), blog posts (3 FAQs each).

**Source for FAQ content:** DataForSEO People Also Ask data (see RESEARCH.md). Each H2 FAQ section on the page must map 1:1 to an FAQPage schema item.

Template:
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is [service/condition]?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "[2-3 sentence answer, 40-60 words]"
      }
    }
  ]
}
```

**FAQ Priority:**
- P0 page (weight management): 5 FAQs minimum
- P1 pages (allergy, occupational): 4 FAQs minimum
- All other service pages: 3 FAQs minimum
- Condition pages: 3 FAQs minimum

---

## Block F: Person (Provider Pages)

**Applied to:** Each of the 11 provider pages. Template:

```json
{
  "@context": "https://schema.org",
  "@type": ["Person", "Physician"],
  "@id": "https://coremedcenter.com/providers/[slug]/#person",
  "name": "[Full Name]",
  "honorificPrefix": "[Dr./Mr./Ms.]",
  "honorificSuffix": "[MD/DC/PT/etc.]",
  "jobTitle": "[Title]",
  "description": "[Bio description]",
  "image": "https://coremedcenter.com/images/providers/[slug].jpg",
  "url": "https://coremedcenter.com/providers/[slug]/",
  "worksFor": {"@id": "https://coremedcenter.com/#organization"},
  "hasCredential": {
    "@type": "EducationalOccupationalCredential",
    "credentialCategory": "[MD/DC/PT/etc.]"
  },
  "medicalSpecialty": {"@type": "MedicalSpecialty", "name": "[Specialty]"},
  "identifier": {
    "@type": "PropertyValue",
    "propertyID": "NPI",
    "value": "[NPI Number — PENDING for all providers]"
  },
  "sameAs": ["[LinkedIn URL — PENDING]"]
}
```

**Lead person (highest E-E-A-T weight):** Dr. Paul Doskey, MD

---

## Block G: BlogPosting (Blog Pages)

**Applied to:** All 9 blog posts. Template:

```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": "https://coremedcenter.com/blog/[slug]/#article",
  "headline": "[Article Title]",
  "description": "[Meta description / summary]",
  "image": "https://coremedcenter.com/images/blog/[slug]-og.jpg",
  "datePublished": "[YYYY-MM-DD]",
  "dateModified": "[YYYY-MM-DD]",
  "author": {
    "@type": "Person",
    "name": "[Author — PENDING]",
    "url": "https://coremedcenter.com/providers/[slug]/"
  },
  "publisher": {
    "@id": "https://coremedcenter.com/#organization"
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://coremedcenter.com/blog/[slug]/"
  },
  "about": [
    {"@type": "MedicalCondition", "name": "[Related condition]"},
    {"@type": "MedicalTherapy", "name": "[Related treatment]"}
  ],
  "wordCount": "[PENDING — set after content written]",
  "keywords": "[comma-separated keywords]"
}
```

---

## Block H: WebSite (Sitewide)

**Applied to:** Homepage only, once.

```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://coremedcenter.com/#website",
  "url": "https://coremedcenter.com",
  "name": "Core Medical Center",
  "description": "Integrated multi-specialty medical clinic in Blue Springs, MO and Overland Park, KS",
  "publisher": {"@id": "https://coremedcenter.com/#organization"},
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://coremedcenter.com/search?q={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
}
```

---

## Block I: WebPage (All Pages Base)

**Applied to:** Every page as its base schema layer.

```json
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://coremedcenter.com/[path]/#webpage",
  "url": "https://coremedcenter.com/[path]/",
  "name": "[Page Title]",
  "description": "[Meta description]",
  "isPartOf": {"@id": "https://coremedcenter.com/#website"},
  "about": {"@id": "https://coremedcenter.com/#organization"},
  "breadcrumb": {"@id": "https://coremedcenter.com/[path]/#breadcrumb"}
}
```

---

## Schema Stacking Rules

**Homepage:** Blocks I + A + A-Branch (×2) + H
**Category Hub pages:** Blocks I + D + (minimal MedicalClinic reference)
**Service pages:** Blocks I + D + B + E
**Condition pages:** Blocks I + D + C + E
**Provider pages:** Blocks I + D + F
**Blog posts:** Blocks I + D + G + E
**Location pages:** Blocks I + D + A-Branch

---

## Priority Open Items

1. Fill all [PENDING] fields from ENTITY-VARIABLES.md
2. Confirm GBP primary category → determines `medicalSpecialty` top-level value in Block A
3. Obtain NPI numbers for all providers (search CMS NPI registry)
4. Obtain actual review counts and ratings for AggregateRating blocks
5. Confirm business hours for both locations
