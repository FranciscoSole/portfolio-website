import { z } from 'zod';
import { text } from './fields';

export const technology = z.object({ technology: text, category: text });

export type Technology = z.output<typeof technology>;
