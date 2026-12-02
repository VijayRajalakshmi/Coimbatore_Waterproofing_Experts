import coimbatore from '@/data/locations/coimbatore.js';
import pollachi from '@/data/locations/pollachi.js';
import udumalpet from '@/data/locations/udumalpet.js';
import tiruppur from '@/data/locations/tiruppur.js';

const allLocations = [coimbatore, pollachi, udumalpet, tiruppur];

export function getAllLocations() {
  return allLocations;
}

export function getLocationBySlug(slug) {
  return allLocations.find((l) => l.slug === slug) || null;
}
