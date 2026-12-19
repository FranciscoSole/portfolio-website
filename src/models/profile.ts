import { z } from 'zod';
import { httpUrl, text } from './fields';

const assetUrl = z.union([httpUrl, z.string().regex(/^\/(?!\/)[^\\\s]+$/)]);

export const profile = z.object({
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

export const layer = z.object({ label: text, title: text, description: text });

export type Profile = z.output<typeof profile>;
export type Layer = z.output<typeof layer>;
