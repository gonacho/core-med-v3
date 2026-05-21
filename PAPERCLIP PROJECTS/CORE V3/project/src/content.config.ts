import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Shared FAQ schema
const faqSchema = z.array(
  z.object({
    q: z.string(),
    a: z.string(),
  })
).optional();

// Shared testimonial schema
const testimonialSchema = z.array(
  z.object({
    author: z.string(),
    date: z.coerce.date(),
    rating: z.number().int().min(1).max(5),
    text: z.string(),
    schemaBinding: z.enum(['service-page', 'localbusiness-homepage', 'therapeuticprocedure']).optional(),
  })
).optional();

const categories = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/categories' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    publishDate: z.coerce.date(),
    lastEdited: z.coerce.date(),
    metaTitle: z.string().optional(),
    metaDescription: z.string(),
    heroHeading: z.string().optional(),
    heroSubheading: z.string().optional(),
    gbpCategory: z.string().optional(),
    faqs: faqSchema,
  }),
});

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    categorySlug: z.string(),
    publishDate: z.coerce.date(),
    lastEdited: z.coerce.date(),
    metaTitle: z.string().optional(),
    metaDescription: z.string(),
    heroHeading: z.string().optional(),
    heroSubheading: z.string().optional(),
    schemaType: z.string().default('MedicalTherapy'),
    medicalSpecialty: z.string().optional(),
    indications: z.array(z.string()).optional(),
    faqs: faqSchema,
    testimonials: testimonialSchema,
    hasVideo: z.boolean().default(false),
    // AIDA — At a Glance structured data (optional, from content-deliverables)
    atAGlance: z.object({
      providers: z.string().optional(),
      treats: z.string().optional(),
      session: z.string().optional(),
      approach: z.string().optional(),
      locations: z.string().optional(),
      microCta: z.string().optional(),
    }).optional(),
  }),
});

const conditions = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/conditions' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    publishDate: z.coerce.date(),
    lastEdited: z.coerce.date(),
    metaTitle: z.string().optional(),
    metaDescription: z.string(),
    heroHeading: z.string().optional(),
    heroSubheading: z.string().optional(),
    sameAs: z.string().optional(),
    treatmentServices: z.array(z.string()).optional(),
    faqs: faqSchema,
    alternateName: z.string().optional(),
  }),
});

const providers = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/providers' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    publishDate: z.coerce.date(),
    lastEdited: z.coerce.date(),
    metaTitle: z.string().optional(),
    metaDescription: z.string(),
    fullName: z.string(),
    honorificPrefix: z.string().optional(),
    credentials: z.string().optional(),
    jobTitle: z.string().optional(),
    specialty: z.string().optional(),
    npi: z.string().optional(),
    image: z.string().optional(),
    servicesPerformed: z.array(z.string()).optional(),
    knowsAbout: z.array(z.string()).optional(),
    linkedIn: z.string().optional(),
    bio: z.string().optional(),
  }),
});

const programs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/programs' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    publishDate: z.coerce.date(),
    lastEdited: z.coerce.date(),
    metaTitle: z.string().optional(),
    metaDescription: z.string(),
    heroHeading: z.string().optional(),
    heroSubheading: z.string().optional(),
    faqs: faqSchema,
  }),
});

const locations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/locations' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    publishDate: z.coerce.date(),
    lastEdited: z.coerce.date(),
    metaTitle: z.string().optional(),
    metaDescription: z.string(),
    locationId: z.enum(['blue-springs', 'overland-park']),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    publishDate: z.coerce.date(),
    lastEdited: z.coerce.date(),
    metaTitle: z.string().optional(),
    metaDescription: z.string(),
    heroHeading: z.string().optional(),
    author: z.string().default('Core Medical Center'),
    authorSlug: z.string().optional(),
    image: z.string().optional(),
    tags: z.array(z.string()).optional(),
    faqs: faqSchema,
  }),
});

export const collections = {
  categories,
  services,
  conditions,
  providers,
  programs,
  locations,
  blog,
};
