import { z } from 'zod';
import { date, httpUrl, periodFields, text } from './fields';

export const study = z.object({
  id: z.int(),
  title: text,
  organizationName: text,
  ...periodFields,
  progress: z.int().min(0).max(100).nullish(),
  expectedEndYear: z.int().nullish(),
});

export const certificate = z.object({
  id: z.int(),
  certification: text,
  issuer: text,
  issueDate: date,
  credentialId: z.string().nullish(),
  credentialUrl: httpUrl.nullish(),
});

export type Study = z.output<typeof study>;
export type Certification = z.output<typeof certificate>;
