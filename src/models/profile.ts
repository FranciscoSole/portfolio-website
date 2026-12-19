import { z } from 'zod';
import { httpUrl, text } from './fields';

const blank = z.string().trim().length(0).transform(() => null);
const socialUrl = httpUrl.or(blank).nullish();
const assetUrl = z.union([httpUrl, z.string().regex(/^\/(?!\/)[^\\\s]+$/)]);

export const profile = z.object({
  name: text,
  role: text,
  intro: text,
  location: text.nullish(),
  timeZone: text.nullish(),
  email: z.email().or(blank).nullish(),
  githubUrl: socialUrl,
  linkedinUrl: socialUrl,
  resumeUrl: assetUrl.nullish(),
});

export const layer = z.object({ label: text, title: text, description: text });

export type Profile = z.output<typeof profile>;
export type Layer = z.output<typeof layer>;
