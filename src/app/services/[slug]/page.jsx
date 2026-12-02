import { notFound } from 'next/navigation';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import LeadForm from '@/components/LeadForm';
import FaqAccordion from '@/components/FaqAccordion';
import JsonLd from '@/components/JsonLd';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import { getAllServices, getServiceBySlug } from '@/lib/services';
import { getPostBySlug } from '@/lib/posts';
import { business } from '@/data/business.js';
import { ShieldCheckIcon, CheckIcon, ArrowRightIcon, PhoneIcon } from '@/components/Icons';

export async function generateStaticParams() {
  const services = getAllServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.metaTitle.includes('|') ? { absolute: service.metaTitle } : service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `/services/${service.slug}/`,
    },
    openGraph: {
      title: `${service.name} in Coimbatore | ${business.name}`,
      description: service.metaDescription,
      url: `${business.website}/services/${service.slug}/`,
      type: 'article',
      images: [
        {
          url: service.image ? `${service.image}-612.webp` : '/images/og/og-default.jpg',
          width: 1200,
          height: 630,
          alt: service.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${service.name} in Coimbatore`,
      description: service.metaDescription,
    },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = service.related
    .map((s) => getServiceBySlug(s))
    .filter(Boolean);

  const relatedPosts = (service.relatedPosts || [])
    .map((p) => getPostBySlug(p))
    .filter(Boolean);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: service.name,
    name: `${service.name} Services in Coimbatore`,
    description: service.metaDescription,
    provider: {
      '@type': 'HomeAndConstructionBusiness',
      name: business.name,
      url: business.website,
      telephone: business.phoneRaw,
      address: {
        '@type': 'PostalAddress',
        streetAddress: business.streetAddress,
        addressLocality: business.addressLocality,
        addressRegion: business.addressRegion,
        postalCode: business.postalCode,
        addressCountry: business.addressCountry,
      },
    },
    areaServed: business.serviceAreas.map((area) => ({
      '@type': 'City',
      name: area,
    })),
    url: `${business.website}/services/${service.slug}/`,
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <Breadcrumbs
        items={[
          { name: 'Services', url: '/services/' },
          { name: service.name, url: `/services/${service.slug}/` },
        ]}
      />

      {/* Hero Header */}
      <section className="section section-dark" style={{ paddingTop: '2.5rem', paddingBottom: '3.5rem' }}>
        <div className="container">
          <div style={{ maxWidth: '840px' }}>
            <span className="eyebrow">
              <ShieldCheckIcon size={16} />
              <span>Specialized Waterproofing Solution</span>
            </span>
            <h1 style={{ color: '#FFFFFF', marginBottom: '1.25rem' }}>{service.h1}</h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--color-primary)', lineHeight: 1.5, marginBottom: '2rem', fontWeight: 500 }}>
              {service.tagline}
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href={`tel:${business.phoneRaw}`} className="btn btn-primary btn-lg">
                <PhoneIcon size={20} />
                <span>Call for Inspection</span>
              </a>
              <a
                href={business.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg"
              >
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout with Sticky Enquiry Form */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1.2fr', gap: '3.5rem', alignItems: 'start' }}>
            {/* Left Content Column */}
            <div>
              {/* Featured Service Image */}
              {service.image && (
                <div style={{ marginBottom: '2.5rem', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--color-border-light)' }}>
                  <picture>
                    <source srcSet={`${service.image}-800.avif`} type="image/avif" />
                    <source srcSet={`${service.image}-800.webp`} type="image/webp" />
                    <img
                      src={`${service.image}.jpg`}
                      alt={`${service.name} application by Coimbatore Waterproofing Experts`}
                      width="800"
                      height="533"
                      style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover' }}
                    />
                  </picture>
                </div>
              )}

              {/* Introduction */}
              <AnimateOnScroll animation="fade-up">
                <div style={{ marginBottom: '3rem' }}>
                  <h2 style={{ fontSize: '1.85rem', marginBottom: '1.25rem' }}>
                    Overview of {service.name}
                  </h2>
                  {service.intro.map((p, idx) => (
                    <p key={idx} style={{ fontSize: '1.05rem', lineHeight: 1.7, color: 'var(--color-text-dark)' }}>
                      {p}
                    </p>
                  ))}
                </div>
              </AnimateOnScroll>

              {/* Problems Section */}
              <AnimateOnScroll animation="fade-up">
                <div style={{ marginBottom: '3rem' }}>
                  <h2 style={{ fontSize: '1.75rem', marginBottom: '1.25rem' }}>
                    {service.problems.heading}
                  </h2>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
                    {service.problems.items.map((prob, idx) => (
                      <div key={idx} className="card" style={{ padding: '1.35rem' }}>
                        <h3 style={{ fontSize: '1.15rem', marginBottom: '0.45rem', color: '#B91C1C' }}>
                          {prob.title}
                        </h3>
                        <p style={{ fontSize: '0.925rem', color: 'var(--color-text-muted)', margin: 0, lineHeight: 1.55 }}>
                          {prob.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>

              {/* Causes Section */}
              <AnimateOnScroll animation="fade-up">
                <div style={{ marginBottom: '3rem' }}>
                  <h2 style={{ fontSize: '1.75rem', marginBottom: '1.25rem' }}>
                    {service.causes.heading}
                  </h2>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
                    {service.causes.items.map((cause, idx) => (
                      <div key={idx} className="card" style={{ padding: '1.35rem' }}>
                        <h3 style={{ fontSize: '1.15rem', marginBottom: '0.45rem' }}>
                          {cause.title}
                        </h3>
                        <p style={{ fontSize: '0.925rem', color: 'var(--color-text-muted)', margin: 0, lineHeight: 1.55 }}>
                          {cause.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>

              {/* Treatment Systems */}
              <AnimateOnScroll animation="fade-up">
                <div style={{ marginBottom: '3rem' }}>
                  <h2 style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>
                    {service.methods.heading}
                  </h2>
                  <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem', fontSize: '1.025rem' }}>
                    {service.methods.intro}
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {service.methods.items.map((method, idx) => (
                      <div key={idx} className="card" style={{ borderLeft: '4px solid var(--color-primary-dark)' }}>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{method.title}</h3>
                        <p style={{ color: 'var(--color-text-muted)', margin: 0, fontSize: '0.95rem', lineHeight: 1.6 }}>
                          {method.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>

              {/* Extra Feature if Available */}
              {service.extra && (
                <div className="callout-box" style={{ marginBottom: '3rem' }}>
                  <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>{service.extra.heading}</h3>
                  {service.extra.paragraphs.map((p, idx) => (
                    <p key={idx} style={{ fontSize: '1rem', lineHeight: 1.65, marginBottom: '0.75rem' }}>
                      {p}
                    </p>
                  ))}
                </div>
              )}

              {/* Step-by-Step Process */}
              <div style={{ marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>
                  Our Systematic Application Process
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {service.process.map((step, idx) => (
                    <div key={idx} style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: '36px',
                          height: '36px',
                          borderRadius: '50%',
                          backgroundColor: 'var(--color-primary)',
                          color: 'var(--color-bg-darker)',
                          fontWeight: 800,
                          flexShrink: 0,
                          fontSize: '0.95rem',
                        }}
                      >
                        {idx + 1}
                      </span>
                      <div>
                        <h3 style={{ fontSize: '1.15rem', marginBottom: '0.35rem' }}>{step.title}</h3>
                        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', margin: 0, lineHeight: 1.6 }}>
                          {step.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Benefits */}
              <div style={{ marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '1.75rem', marginBottom: '1.25rem' }}>
                  Key Benefits of This Solution
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
                  {service.benefits.map((b, idx) => (
                    <div key={idx} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                      <CheckIcon size={20} style={{ color: 'var(--color-primary-dark)', flexShrink: 0, marginTop: '0.2rem' }} />
                      <div>
                        <strong style={{ display: 'block', fontSize: '1rem', marginBottom: '0.2rem' }}>
                          {b.title}
                        </strong>
                        <span style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: 1.5 }}>
                          {b.text}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suitable Property Types */}
              <div style={{ marginBottom: '3.5rem' }}>
                <h2 style={{ fontSize: '1.75rem', marginBottom: '1.25rem' }}>
                  Suitable Property Applications
                </h2>
                <div className="grid-2">
                  {service.propertyTypes.map((prop, idx) => (
                    <div key={idx} className="card" style={{ padding: '1.25rem' }}>
                      <h3 style={{ fontSize: '1.1rem', marginBottom: '0.35rem' }}>{prop.title}</h3>
                      <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', margin: 0, lineHeight: 1.5 }}>
                        {prop.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQs */}
              <div style={{ marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '1.75rem', marginBottom: '1.25rem' }}>
                  Frequently Asked Questions About {service.name}
                </h2>
                <FaqAccordion faqs={service.faqs} />
              </div>
            </div>

            {/* Right Sticky Column (Lead Form & Related Links) */}
            <div style={{ position: 'sticky', top: '100px' }}>
              <LeadForm
                defaultService={service.name}
                title={`Book ${service.shortName} Inspection`}
                subtitle="Speak with our waterproofing engineer for a prompt site visit."
              />

              {/* Related Services */}
              {relatedServices.length > 0 && (
                <div className="card" style={{ marginTop: '2rem' }}>
                  <h3 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>Related Solutions</h3>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {relatedServices.map((rel) => (
                      <li key={rel.slug}>
                        <Link
                          href={`/services/${rel.slug}/`}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            color: 'var(--color-text-dark)',
                            fontWeight: 600,
                            fontSize: '0.95rem',
                          }}
                        >
                          <span>{rel.name}</span>
                          <ArrowRightIcon size={16} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Related Blog Posts */}
              {relatedPosts.length > 0 && (
                <div className="card" style={{ marginTop: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>Helpful Guides</h3>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {relatedPosts.map((post) => (
                      <li key={post.slug}>
                        <Link
                          href={`/blog/${post.slug}/`}
                          style={{
                            color: 'var(--color-text-dark)',
                            fontSize: '0.9rem',
                            lineHeight: 1.4,
                            display: 'block',
                          }}
                        >
                          → {post.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Same-Day Inspection CTA Banner */}
      <section className="section section-dark" style={{ textAlign: 'center', paddingTop: '3.5rem', paddingBottom: '3.5rem' }}>
        <div className="container" style={{ maxWidth: '820px' }}>
          <span className="eyebrow">Same-Day Inspection • 10-Year Written Warranty</span>
          <h2 style={{ marginBottom: '0.85rem' }}>
            Need Urgent {service.name} in Coimbatore or Pollachi?
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--color-text-light-muted)', marginBottom: '2rem' }}>
            {service.ctaPrompt || `Book your same-day ${service.shortName.toLowerCase()} leak inspection today—call our technical team or WhatsApp photos of the leak for an instant estimate.`}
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
