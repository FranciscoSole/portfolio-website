import { z } from 'zod';
import { certificate, study } from './education';
import { employment } from './experience';
import { layer, profile } from './profile';
import { technology } from './technologies';

export const portfolio = z.object({
  profile,
  layers: z.array(layer).catch([]),
  jobs: z.array(employment),
  studies: z.array(study),
  certifications: z.array(certificate),
  technologies: z.array(technology),
});

export type Portfolio = z.output<typeof portfolio>;
