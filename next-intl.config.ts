// next-intl.config.ts
import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async ({ locale = 'fa' }) => ({
  locale,
  messages: (await import(`./messages/${locale}.json`)).default
}));
