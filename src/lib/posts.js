import terraceCauses from '@/data/posts/terrace-leakage-causes-coimbatore.js';
import bathroomLeakage from '@/data/posts/how-to-identify-bathroom-leakage.js';
import puInjection from '@/data/posts/how-pu-injection-grouting-stops-leakage.js';
import residentialMethods from '@/data/posts/waterproofing-methods-residential-buildings.js';
import exteriorDamp from '@/data/posts/why-exterior-walls-develop-damp-patches.js';
import epoxyIndustrial from '@/data/posts/epoxy-flooring-benefits-industrial-buildings.js';
import prepareMonsoon from '@/data/posts/prepare-terrace-before-monsoon.js';
import costFactors from '@/data/posts/waterproofing-cost-factors-residential.js';

const allPosts = [
  terraceCauses,
  bathroomLeakage,
  puInjection,
  residentialMethods,
  exteriorDamp,
  epoxyIndustrial,
  prepareMonsoon,
  costFactors,
];

export function getAllPosts() {
  return allPosts;
}

export function getPostBySlug(slug) {
  return allPosts.find((p) => p.slug === slug) || null;
}
