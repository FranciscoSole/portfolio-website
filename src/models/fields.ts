import { z } from 'zod';

export const text = z.string().trim().min(1);
export const httpUrl = z.url({ protocol: /^https?$/ });
export const date = z.iso.date();
export const periodFields = { startDate: date, endDate: date.nullable() };
