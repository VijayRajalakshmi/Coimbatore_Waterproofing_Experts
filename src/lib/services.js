import terrace from '@/data/services/terrace-waterproofing.js';
import roof from '@/data/services/roof-waterproofing.js';
import crack from '@/data/services/crack-filling.js';
import thermal from '@/data/services/thermal-insulation.js';
import puInjection from '@/data/services/pu-injection-grouting.js';
import epoxy from '@/data/services/epoxy-flooring.js';
import joint from '@/data/services/expansion-joint-treatment.js';
import tank from '@/data/services/water-tank-waterproofing.js';
import basement from '@/data/services/basement-waterproofing.js';
import antiCorrosive from '@/data/services/anti-corrosive-treatment.js';
import spalling from '@/data/services/concrete-spalling-repair.js';
import bathroom from '@/data/services/bathroom-waterproofing.js';

const allServices = [
  terrace,
  roof,
  crack,
  thermal,
  puInjection,
  epoxy,
  joint,
  tank,
  basement,
  antiCorrosive,
  spalling,
  bathroom,
];

export function getAllServices() {
  return allServices;
}

export function getServiceBySlug(slug) {
  return allServices.find((s) => s.slug === slug) || null;
}
