// lib/i18n.ts
import { getLocale } from 'next-intl/server';

export async function getCurrentLocale(): Promise<string> {
  return await getLocale();
}