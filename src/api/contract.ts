import { z } from 'zod';
import { isLanguageCode } from '../i18n/languages';

const text = z.string().trim().min(1);
const httpUrl = z.url({ protocol: /^https?$/ });
const assetUrl = z.union([httpUrl, z.string().regex(/^\/(?!\/)[^\\\s]+$/)]);
const date = z.iso.date();

export const languages = z
  .object({
    items: z.array(z.object({ code: text, language: text })),
  })
  .transform(({ items }) =>
    items.flatMap(({ code, language }) => (isLanguageCode(code) ? [{ code, language }] : [])),
  )
  .refine((items) => items.length > 0, 'No supported languages available');

const profile = z.object({
  name: text,
  role: text,
  intro: text,
  location: text.nullish(),
  timeZone: text.nullish(),
  email: z.email().nullish(),
  githubUrl: httpUrl.nullish(),
  linkedinUrl: httpUrl.nullish(),
  resumeUrl: assetUrl.nullish(),
});

const layer = z.object({ label: text, title: text, description: text });
const technology = z.object({ technology: text, category: text });
const employment = z.object({
  id: z.int(),
  companyName: text,
  position: text,
  location: z.string().nullish(),
  description: z.string().nullish(),
  startDate: date,
  endDate: date.nullable(),
  technologies: z.array(technology),
  highlights: z.array(
    z.object({
      id: z.int(),
      categoryId: z.int(),
      categoryOrder: z.int(),
      type: text,
      featured: z.boolean(),
      itemInformation: text,
    }),
  ),
});
const study = z.object({
  id: z.int(),
  title: text,
  organizationName: text,
  startDate: date,
  endDate: date.nullable(),
  progress: z.int().min(0).max(100).nullish(),
  expectedEndYear: z.int().nullish(),
});
const certificate = z.object({
  id: z.int(),
  certification: text,
  issuer: text,
  issueDate: date,
  credentialId: z.string().nullish(),
  credentialUrl: httpUrl.nullish(),
});

export const portfolio = z.object({
  profile,
  // Only attach interactions to a complete set of diagram layers.
  layers: z.array(layer).length(3).catch([]),
  jobs: z.array(employment),
  studies: z.array(study),
  certifications: z.array(certificate),
  technologies: z.array(technology),
});

export type Portfolio = z.output<typeof portfolio>;
export type LanguageOption = z.output<typeof languages>[number];
export type Profile = z.output<typeof profile>;
export type Layer = z.output<typeof layer>;
export type Technology = z.output<typeof technology>;
export type Job = z.output<typeof employment>;
export type Study = z.output<typeof study>;
export type Certification = z.output<typeof certificate>;
