// site-config.ts — Core Medical Center
// Single source of truth for entity data pulled from ENTITY-VARIABLES.md

export const SITE_URL = 'https://coremedcenter.com';
export const SITE_NAME = 'Core Medical Center';
export const SITE_DESCRIPTION =
  'Integrated multi-specialty medical clinic in Blue Springs, MO and Overland Park, KS. Physical medicine, chiropractic, physical therapy, occupational medicine, behavioral health, and more.';

export const LOCATIONS = {
  blueSpringsMo: {
    id: 'blue-springs',
    name: 'Core Medical Center — Blue Springs',
    slug: 'blue-springs-mo',
    address: {
      street: '1131 W Main St Suite C',
      city: 'Blue Springs',
      state: 'MO',
      zip: '64015',
      country: 'US',
    },
    phone: '+18162291941',
    phoneDisplay: '(816) 229-1941',
    geo: { latitude: 39.0185894, longitude: -94.2787321 },
    gbpCid: '17925090530716173369',
    gbpPlaceId: 'ChIJ7bWPCLQbwYcROUQO0t22wvg',
    gbpShareUrl: 'https://maps.app.goo.gl/vCvcRCt8yiFcSXKC6',
    gbpCidUrl: 'https://maps.google.com/?cid=17925090530716173369',
    hasMap:
      'https://www.google.com/maps/search/?api=1&query=Core+Medical+Center+Blue+Springs+MO&query_place_id=ChIJ7bWPCLQbwYcROUQO0t22wvg',
    reviewCount: null,   // PENDING
    reviewRating: null,  // PENDING
    branchCode: 'BSM',
    isPrimary: true,
  },
  overlandParkKs: {
    id: 'overland-park',
    name: 'Core Medical Center — Overland Park',
    slug: 'overland-park-ks',
    address: {
      street: '10520 Barkley St Suite 120',
      city: 'Overland Park',
      state: 'KS',
      zip: '66212',
      country: 'US',
    },
    phone: '+19133865581',
    phoneDisplay: '(913) 386-5581',
    geo: { latitude: 38.9377883, longitude: -94.6652952 },
    gbpCid: '8486832809444622965',
    gbpPlaceId: '0x87c0ebc60424164b:0x75c749799b13c275',
    gbpShareUrl: 'https://maps.app.goo.gl/LRUVHhUv9YcyPv3JA',
    gbpCidUrl: 'https://maps.google.com/?cid=8486832809444622965',
    hasMap:
      'https://www.google.com/maps/search/?api=1&query=Core+Medical+Center+Overland+Park+KS&query_place_id=ChIJSxYEBMbgwYcRdcLJeXmXxHU',
    reviewCount: null,   // PENDING
    reviewRating: null,  // PENDING
    branchCode: 'OPK',
    isPrimary: false,
  },
} as const;

export const SAME_AS_URLS = [
  'https://www.bbb.org/us/mo/blue-springs/profile/specialists/core-medical-center-0714-1000014756',
  'https://maps.google.com/?cid=17925090530716173369',
  'https://www.google.com/maps/place/?q=place_id:ChIJ7bWPCLQbwYcROUQO0t22wvg',
  // PENDING: Yelp, Facebook, Instagram, LinkedIn, Healthgrades
];

export const NAICS_CODE = '621111';

export const MEDICAL_SPECIALTIES = [
  {
    name: 'Physical Medicine and Rehabilitation',
    sameAs: 'https://en.wikipedia.org/wiki/Physical_medicine_and_rehabilitation',
  },
  {
    name: 'Chiropractic',
    sameAs: 'https://en.wikipedia.org/wiki/Chiropractic',
  },
  {
    name: 'Physical Therapy',
    sameAs: 'https://en.wikipedia.org/wiki/Physical_therapy',
  },
  {
    name: 'Occupational Medicine',
    sameAs: 'https://en.wikipedia.org/wiki/Occupational_medicine',
  },
  {
    name: 'Pain Management',
    sameAs: 'https://en.wikipedia.org/wiki/Pain_management',
  },
];

export const LANDMARKS = [
  {
    type: 'Park',
    name: 'Fleming Park',
    sameAs: 'https://en.wikipedia.org/wiki/Fleming_Park',
  },
  {
    type: 'LakeBodyOfWater',
    name: 'Lake Jacomo',
    sameAs: 'https://en.wikipedia.org/wiki/Lake_Jacomo',
  },
  {
    type: 'Trail',
    name: 'Little Blue Trace Trail',
    sameAs: 'https://en.wikipedia.org/wiki/Little_Blue_Trace',
  },
];

export const INSTITUTIONAL_ANCHORS = [
  {
    type: 'SportsTeam',
    name: 'Kansas City Chiefs',
    sameAs: 'https://en.wikipedia.org/wiki/Kansas_City_Chiefs',
  },
  {
    type: 'City',
    name: 'Blue Springs, Missouri',
    sameAs: 'https://en.wikipedia.org/wiki/Blue_Springs,_Missouri',
  },
];

export const AREA_SERVED = [
  { type: 'City', name: 'Blue Springs', sameAs: 'https://en.wikipedia.org/wiki/Blue_Springs,_Missouri' },
  { type: 'City', name: 'Overland Park', sameAs: 'https://en.wikipedia.org/wiki/Overland_Park,_Kansas' },
  { type: 'City', name: "Lee's Summit" },
  { type: 'City', name: 'Grain Valley' },
  { type: 'City', name: 'Shawnee' },
  { type: 'City', name: 'Lenexa' },
  {
    type: 'AdministrativeArea',
    name: 'Kansas City Metropolitan Area',
    sameAs: 'https://en.wikipedia.org/wiki/Kansas_City_metropolitan_area',
  },
];

export const LEAD_PROVIDER = {
  name: 'Dr. Paul Doskey',
  slug: 'dr-paul-doskey-md',
  title: 'MD',
  specialty: 'Physical Medicine & Rehabilitation',
  npi: null, // PENDING
};

export const NAV_SERVICES = [
  {
    group: 'CHIROPRACTIC CARE',
    slug: 'chiropractic',
    services: [
      { name: 'Chiropractic Adjustment', slug: 'chiropractic-adjustment' },
      { name: 'Spinal Decompression', slug: 'spinal-decompression' },
      { name: 'Sciatica Treatment', slug: 'sciatica-treatment' },
      { name: 'Headache Treatment', slug: 'headache-treatment' },
      { name: 'Concussion Treatment', slug: 'concussion-treatment' },
    ],
  },
  {
    group: 'PHYSICAL THERAPY',
    slug: 'physical-therapy',
    services: [
      { name: 'Physical Therapy', slug: 'physical-therapy' },
      { name: 'Occupational Therapy', slug: 'occupational-therapy' },
      { name: 'Work Conditioning & Hardening', slug: 'work-conditioning-hardening' },
      { name: 'Balance & Fall Prevention', slug: 'balance-fall-prevention' },
      { name: 'Injury Rehabilitation', slug: 'injury-rehabilitation' },
    ],
  },
  {
    group: 'PHYSICAL MEDICINE',
    slug: 'physical-medicine',
    services: [
      { name: 'Pain Management', slug: 'pain-management' },
      { name: 'Outpatient Rehabilitation', slug: 'outpatient-rehabilitation' },
      { name: 'Acute Inflammation Treatment', slug: 'acute-inflammation-treatment' },
      { name: 'Advanced Diagnostic Testing', slug: 'advanced-diagnostic-testing' },
    ],
  },
  {
    group: 'FUNCTIONAL MEDICINE',
    slug: 'functional-medicine',
    services: [
      { name: 'Allergy Testing & Immunotherapy', slug: 'allergy-testing-immunotherapy' },
      { name: 'Non-Medicated Weight Management', slug: 'non-medicated-weight-management' },
      { name: 'Functional Medicine Services', slug: 'functional-medicine-services' },
    ],
  },
  {
    group: 'OCCUPATIONAL MEDICINE',
    slug: 'occupational-medicine',
    services: [
      { name: 'Occupational Medicine', slug: 'occupational-medicine' },
      { name: 'DOT Physicals', slug: 'dot-physicals' },
      { name: 'Workers Compensation', slug: 'workers-compensation' },
      { name: 'OWCP/DOL Services', slug: 'owcp-dol' },
      { name: 'Work Hardening', slug: 'work-hardening' },
    ],
  },
  {
    group: 'BEHAVIORAL HEALTH',
    slug: 'behavioral-health',
    services: [
      { name: 'Behavioral Health Services', slug: 'behavioral-health-services' },
    ],
  },
  {
    group: 'REGENERATIVE ORTHOPEDICS',
    slug: 'regenerative-orthopedics',
    services: [
      { name: 'PRP Injection Kansas City', slug: 'prp-injection-kansas-city' },
      { name: 'Knee Pain Treatment Kansas City', slug: 'knee-pain-treatment-kansas-city' },
    ],
  },
  {
    group: 'WELLNESS & FUNCTIONAL MEDICINE',
    slug: 'wellness',
    services: [
      { name: 'Allergy Testing Kansas City', slug: 'allergy-testing-kansas-city' },
      { name: 'Functional Medicine', slug: 'functional-medicine' },
      { name: 'IME Doctor Kansas City', slug: 'ime-doctor-kansas-city' },
    ],
  },
  {
    group: 'DIAGNOSTICS',
    slug: 'diagnostics',
    services: [],
  },
  {
    group: 'AUTO ACCIDENT INJURY',
    slug: 'auto-accident-injury',
    services: [
      { name: 'Auto Accident Doctor — Blue Springs', slug: 'auto-accident-doctor-blue-springs' },
      { name: 'Auto Accident Doctor — Overland Park', slug: 'auto-accident-doctor-overland-park' },
      { name: 'Car Accident Clinic Kansas City', slug: 'car-accident-clinic-kansas-city' },
      { name: 'Personal Injury Doctor Kansas City', slug: 'personal-injury-doctor-kansas-city' },
    ],
  },
];

export const NAV_CONDITIONS = [
  { name: 'Neck Pain', slug: 'neck-pain' },
  { name: 'Back Pain', slug: 'back-pain' },
  { name: 'Shoulder Pain', slug: 'shoulder-pain' },
  { name: 'Knee Pain', slug: 'knee-pain' },
  { name: 'Hip Pain', slug: 'hip-pain' },
  { name: 'Headache & Migraine', slug: 'headache-migraine' },
  { name: 'Sciatica', slug: 'sciatica' },
  { name: 'Concussion', slug: 'concussion' },
  { name: 'Chronic Pain', slug: 'chronic-pain' },
  { name: 'Neuropathy', slug: 'neuropathy' },
];

export const NAV_PROGRAMS = [
  { name: 'Headache & Migraine Program', slug: 'headache-migraine-program' },
  { name: 'Nonsurgical Knee Program', slug: 'nonsurgical-knee-program' },
  { name: 'Chronic Back Pain Program', slug: 'chronic-back-pain-program' },
  { name: 'Balance & Fall Prevention', slug: 'balance-fall-prevention-program' },
  { name: 'Comprehensive Specialty Program', slug: 'comprehensive-specialty-program' },
];

// Image maps — derived from IMAGE_MANIFEST Phase 4b output
// Maps category/service/condition slugs to their public image paths

export const CATEGORY_HERO_IMAGE: Record<string, string> = {
  'chiropractic': '/images/services/chiropractic-hero.jpg',
  'physical-therapy': '/images/services/physical-therapy-hero.jpg',
  'physical-medicine': '/images/services/pain-management-hero.jpg',
  'functional-medicine': '/images/services/functional-medicine.jpg',
  'occupational-medicine': '/images/services/occupational-medicine-hero.jpg',
  'behavioral-health': '/images/services/behavioral-health-hero.jpg',
  'auto-accident-injury': '/images/services/auto-accident-hero.jpg',
  'regenerative-orthopedics': '/images/services/prp-injection.jpg',
  'wellness': '/images/services/allergy-testing-hero.jpg',
  'diagnostics': '/images/services/advanced-diagnostics.jpg',
};

export const SERVICE_HERO_IMAGE: Record<string, string> = {
  'chiropractic-adjustment': '/images/services/chiropractic-hero.jpg',
  'spinal-decompression': '/images/services/spinal-decompression.jpg',
  'sciatica-treatment': '/images/services/sciatica-treatment.jpg',
  'headache-treatment': '/images/services/headache-treatment.jpg',
  'concussion-treatment': '/images/services/concussion-treatment.jpg',
  'physical-therapy': '/images/services/physical-therapy-hero.jpg',
  'occupational-therapy': '/images/services/physical-therapy-hero.jpg',
  'work-conditioning-hardening': '/images/services/work-conditioning.jpg',
  'balance-fall-prevention': '/images/services/balance-fall.jpg',
  'injury-rehabilitation': '/images/services/injury-rehab.jpg',
  'pain-management': '/images/services/pain-management-hero.jpg',
  'outpatient-rehabilitation': '/images/services/outpatient-rehab.jpg',
  'acute-inflammation-treatment': '/images/services/acute-inflammation.jpg',
  'advanced-diagnostic-testing': '/images/services/advanced-diagnostics.jpg',
  'allergy-testing-immunotherapy': '/images/services/allergy-testing-hero.jpg',
  'non-medicated-weight-management': '/images/services/weight-management-hero.jpg',
  'functional-medicine-services': '/images/services/functional-medicine.jpg',
  'occupational-medicine': '/images/services/occupational-medicine-hero.jpg',
  'dot-physicals': '/images/services/dot-physicals.jpg',
  'workers-compensation': '/images/services/occupational-medicine-hero.jpg',
  'workers-compensation-doctor-kansas-city': '/images/services/occupational-medicine-hero.jpg',
  'work-hardening': '/images/services/work-conditioning.jpg',
  'owcp-dol': '/images/services/occupational-medicine-hero.jpg',
  'owcp-doctor-kansas-city': '/images/services/occupational-medicine-hero.jpg',
  'federal-workers-comp-blue-springs': '/images/services/occupational-medicine-hero.jpg',
  'federal-workers-comp-overland-park': '/images/services/occupational-medicine-hero.jpg',
  'owcp-claims-assistance': '/images/services/occupational-medicine-hero.jpg',
  'owcp-case-expansion': '/images/services/occupational-medicine-hero.jpg',
  'owcp-new-patient-guide': '/images/services/occupational-medicine-hero.jpg',
  'usps-postal-worker-injury-doctor': '/images/services/occupational-medicine-hero.jpg',
  'tsa-injury-doctor': '/images/services/occupational-medicine-hero.jpg',
  'behavioral-health-services': '/images/services/behavioral-health-hero.jpg',
  'personal-injury-doctor-kansas-city': '/images/services/auto-accident-hero.jpg',
  'auto-accident-doctor-blue-springs': '/images/services/auto-accident-hero.jpg',
  'auto-accident-doctor-overland-park': '/images/services/auto-accident-hero.jpg',
  'car-accident-clinic-kansas-city': '/images/services/auto-accident-hero.jpg',
  'prp-injection-kansas-city': '/images/services/prp-injection.jpg',
  'knee-pain-treatment-kansas-city': '/images/services/prp-injection.jpg',
  'allergy-testing-kansas-city': '/images/services/allergy-testing-hero.jpg',
  'functional-medicine': '/images/services/functional-medicine.jpg',
  'ime-doctor-kansas-city': '/images/services/occupational-medicine-hero.jpg',
};

export const CONDITION_HERO_IMAGE: Record<string, string> = {
  'back-pain': '/images/conditions/back-pain.jpg',
  'neck-pain': '/images/conditions/neck-pain.jpg',
  'shoulder-pain': '/images/conditions/shoulder-pain.jpg',
  'knee-pain': '/images/conditions/knee-pain.jpg',
  'hip-pain': '/images/conditions/hip-pain.jpg',
  'sciatica': '/images/conditions/sciatica.jpg',
  'herniated-disc': '/images/conditions/herniated-disc.jpg',
  'headache-migraine': '/images/conditions/concussion.jpg',
  'concussion': '/images/conditions/concussion.jpg',
  'chronic-pain': '/images/conditions/chronic-pain.jpg',
  'neuropathy': '/images/conditions/neuropathy.jpg',
  'osteoarthritis': '/images/conditions/osteoarthritis.jpg',
  'whiplash': '/images/conditions/whiplash.jpg',
  'work-injury': '/images/conditions/work-injury.jpg',
  'auto-accident-injuries': '/images/conditions/auto-accident-injuries.jpg',
  'federal-worker-injury': '/images/conditions/federal-worker-injury.jpg',
  'food-allergies': '/images/conditions/food-allergies.jpg',
  'foot-ankle': '/images/conditions/foot-ankle.jpg',
  'hand-wrist': '/images/conditions/hand-wrist.jpg',
};

export const STATS = [
  { value: 20, suffix: '+', label: 'Years Serving KC' },
  { value: 11, suffix: '+', label: 'Specialist Providers' },
  { value: 6, suffix: '', label: 'Medical Specialties' },
  { value: 5000, suffix: '+', label: 'Patients Helped' },
];
