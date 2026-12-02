import { notFound } from 'next/navigation';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import LeadForm from '@/components/LeadForm';
import FaqAccordion from '@/components/FaqAccordion';
import JsonLd from '@/components/JsonLd';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import { getAllLocations, getLocationBySlug } from '@/lib/locations';
import { getServiceBySlug } from '@/lib/services';
import { business } from '@/data/business.js';
import { MapPinIcon, ShieldCheckIcon, CheckIcon, ArrowRightIcon, PhoneIcon } from '@/components/Icons';

export async function generateStaticParams() {
  const locations = getAllLocations();
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) return {};

  return {
    title: location.metaTitle.includes('|') ? { absolute: location.metaTitle } : location.metaTitle,
    description: location.metaDescription,
    alternates: {
      canonical: `/locations/${location.slug}/`,
    },
    openGraph: {
      title: `${location.metaTitle} | ${business.name}`,
      description: location.metaDescription,
      url: `${business.website}/locations/${location.slug}/`,
      type: 'article',
      images: [
        {
          url: '/images/og/og-default.jpg',
          width: 1200,
          height: 630,
          alt: `Waterproofing in ${location.city}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: location.metaTitle,
      description: location.metaDescription,
    },
  };
}

export default async function LocationDetailPage({ params }) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);

  if (!location) {
    notFound();
  }

  const nearbyLocations = location.nearby
    .map((s) => getLocationBySlug(s))
    .filter(Boolean);

  const localSchema = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: `${business.name} - ${location.city}`,
    description: location.metaDescription,
    url: `${business.website}/locations/${location.slug}/`,
    telephone: business.phoneRaw,
    areaServed: {
      '@type': 'City',
      name: location.city,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.streetAddress,
      addressLocality: business.addressLocality,
      addressRegion: business.addressRegion,
      postalCode: business.postalCode,
      addressCountry: business.addressCountry,
    },
  };

  return (
    <>
      <JsonLd data={localSchema} />
      <Breadcrumbs
        items={[
          { name: 'Locations', url: '/locations/' },
          { name: location.city, url: `/locations/${location.slug}/` },
        ]}
      />

      {/* Hero Header */}
      <section className="section section-dark" style={{ paddingTop: '2.5rem', paddingBottom: '3.5rem' }}>
        <div className="container">
          <div style={{ maxWidth: '840px' }}>
            <span className="eyebrow">
              <MapPinIcon size={16} />
              <span>Serving {location.city} & {location.district} District</span>
            </span>
            <h1 style={{ color: '#FFFFFF', marginBottom: '1.25rem' }}>{location.h1}</h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--color-primary)', lineHeight: 1.5, marginBottom: '2rem', fontWeight: 500 }}>
              {location.tagline}
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href={`tel:${business.phoneRaw}`} className="btn btn-primary btn-lg">
                <PhoneIcon size={20} />
                <span>Call for {location.city} Inspection</span>
              </a>
              <a
                href={business.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg"
              >
                <span>WhatsApp Message</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Content Layout */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1.2fr', gap: '3.5rem', alignItems: 'start' }}>
            {/* Left Content Column */}
            <div>
              {/* Introduction */}
              <AnimateOnScroll animation="fade-up">
                <div style={{ marginBottom: '3rem' }}>
                  <h2 style={{ fontSize: '1.85rem', marginBottom: '1.25rem' }}>
                    Waterproofing Solutions in {location.city}
                  </h2>
                  {location.intro.map((p, idx) => (
                    <p key={idx} style={{ fontSize: '1.05rem', lineHeight: 1.7, color: 'var(--color-text-dark)' }}>
                      {p}
                    </p>
                  ))}
                </div>
              </AnimateOnScroll>

              {/* Climate & Construction Considerations */}
              <AnimateOnScroll animation="fade-up">
                <div style={{ marginBottom: '3rem' }}>
                  <h2 style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>
                    {location.considerations.heading}
                  </h2>
                  <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem', fontSize: '1.025rem' }}>
                    {location.considerations.intro}
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {location.considerations.items.map((item, idx) => (
                      <div key={idx} className="card" style={{ borderLeft: '4px solid var(--color-primary-dark)' }}>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.45rem' }}>{item.title}</h3>
                        <p style={{ color: 'var(--color-text-muted)', margin: 0, fontSize: '0.95rem', lineHeight: 1.6 }}>
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>

              {/* Key Services for this Location */}
              <AnimateOnScroll animation="fade-up">
                <div style={{ marginBottom: '3rem' }}>
                  <h2 style={{ fontSize: '1.75rem', marginBottom: '1.25rem' }}>
                    Popular Waterproofing Services in {location.city}
                  </h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {location.services.map((item) => {
                      const svc = getServiceBySlug(item.slug);
                      if (!svc) return null;
                      return (
                        <div key={item.slug} className="card" style={{ padding: '1.35rem' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                            <h3 style={{ fontSize: '1.2rem', margin: 0 }}>
                              <Link href={`/services/${svc.slug}/`} style={{ color: 'var(--color-text-dark)' }}>
                                {svc.name}
                              </Link>
                            </h3>
                            <Link href={`/services/${svc.slug}/`} style={{ color: 'var(--color-primary-dark)', fontWeight: 600, fontSize: '0.875rem' }}>
                              Details →
                            </Link>
                          </div>
                          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', margin: 0, lineHeight: 1.55 }}>
                            {item.note}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </AnimateOnScroll>

              {/* Localities Served */}
              <div style={{ marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>
                  {location.areas.heading}
                </h2>
                <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.25rem' }}>
                  {location.areas.text}
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
                  {location.areas.list.map((area, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.65rem 0.85rem',
                        backgroundColor: 'var(--color-bg-light)',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: '0.9rem',
                        fontWeight: 600,
                      }}
                    >
                      <MapPinIcon size={16} style={{ color: 'var(--color-primary-dark)', flexShrink: 0 }} />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Local FAQs */}
              <div style={{ marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '1.75rem', marginBottom: '1.25rem' }}>
                  {location.city} Waterproofing FAQs
                </h2>
                <FaqAccordion faqs={location.faqs} />
              </div>
            </div>

            {/* Right Column Form & Nearby Links */}
            <div style={{ position: 'sticky', top: '100px' }}>
              <LeadForm
                defaultLocation={location.city}
                title={`Book ${location.city} Inspection`}
                subtitle={`Prompt site visit across ${location.city} and nearby localities.`}
              />

              {/* Nearby Locations */}
              <div className="card" style={{ marginTop: '2rem' }}>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>Other Service Locations</h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {nearbyLocations.map((nb) => (
                    <li key={nb.slug}>
                      <Link
                        href={`/locations/${nb.slug}/`}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          color: 'var(--color-text-dark)',
                          fontWeight: 600,
                          fontSize: '0.95rem',
                        }}
                      >
                        <span>Waterproofing in {nb.city}</span>
                        <ArrowRightIcon size={16} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Same-Day Inspection CTA Banner */}
      <section className="section section-dark" style={{ textAlign: 'center', paddingTop: '3.5rem', paddingBottom: '3.5rem' }}>
        <div className="container" style={{ maxWidth: '820px' }}>
          <span className="eyebrow">Same-Day Inspection • 10-Year Written Warranty</span>
          <h2 style={{ marginBottom: '0.85rem' }}>
            Facing Roof or Bathroom Seepage in {location.city}?
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--color-text-light-muted)', marginBottom: '2rem' }}>
            {location.ctaPrompt || `Need urgent leak inspection in ${location.city} today? Call now for same-day scheduling or send site photos on WhatsApp for an instant estimate.`}
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <a href={`tel:${business.phoneRaw}`} className="btn btn-primary btn-lg">
              <PhoneIcon size={20} />
              <span>Call Now for Same-Day Inspection</span>
            </a>
            <a
              href={business.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
            >
              <span>WhatsApp Leak Photo for Estimate</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
