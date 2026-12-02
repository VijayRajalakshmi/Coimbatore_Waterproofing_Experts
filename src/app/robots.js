import { business } from '@/data/business.js';

export const dynamic = 'force-static';

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: `${business.website}/sitemap.xml`,
    host: business.website,
  };
}
