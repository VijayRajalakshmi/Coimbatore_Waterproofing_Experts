import { getAllServices } from '@/lib/services';
import { getAllLocations } from '@/lib/locations';
import { getAllPosts } from '@/lib/posts';
import { business } from '@/data/business.js';

export const dynamic = 'force-static';

export default function sitemap() {
  const baseUrl = business.website;
  const now = new Date().toISOString();

  // Core static pages
  const staticPages = [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/services/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/locations/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about/`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact/`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy/`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  // 12 Service pages
  const services = getAllServices().map((s) => ({
    url: `${baseUrl}/services/${s.slug}/`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  // 4 Location pages
  const locations = getAllLocations().map((l) => ({
    url: `${baseUrl}/locations/${l.slug}/`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  // 8 Blog post pages
  const posts = getAllPosts().map((p) => ({
    url: `${baseUrl}/blog/${p.slug}/`,
    lastModified: p.dateModified || now,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  return [...staticPages, ...services, ...locations, ...posts];
}
