import { z } from 'zod';
import { isLanguageCode } from '../i18n/languages';
import { text } from './fields';

export const languageOptions = z
  .array(z.object({ code: text, language: text }))
  .transform((items) =>
    items.flatMap(({ code, language }) => (isLanguageCode(code) ? [{ code, language }] : [])),
  )
  .refine((items) => items.length > 0, 'No supported languages available');

export type LanguageOption = z.output<typeof languageOptions>[number];
