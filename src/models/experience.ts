import { z } from 'zod';
import { periodFields, text } from './fields';
import { technology } from './technologies';

const highlight = z.object({
  id: z.int(),
  categoryId: z.int(),
  categoryOrder: z.int(),
  type: text,
  featured: z.boolean(),
  itemInformation: text,
});

export const employment = z.object({
  id: z.int(),
  companyName: text,
  position: text,
  location: z.string().nullish(),
  description: z.string().nullish(),
  ...periodFields,
  technologies: z.array(technology),
  highlights: z.array(highlight),
});

export type Job = z.output<typeof employment>;
