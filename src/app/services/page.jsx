import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import { getAllServices } from '@/lib/services';
import { business } from '@/data/business.js';
import { ArrowRightIcon, ShieldCheckIcon, PhoneIcon } from '@/components/Icons';

export const metadata = {
  title: 'All Waterproofing Services in Coimbatore | 12 Specialist Solutions',
  description: 'Explore our complete range of 12 waterproofing services in Coimbatore, Pollachi & Tiruppur: terrace, roof, bathroom, basement, PU injection, epoxy flooring & crack filling.',
  alternates: {
    canonical: '/services/',
  },
};

export default function ServicesHubPage() {
  const services = getAllServices();

  return (
    <>
      <Breadcrumbs items={[{ name: 'Services', url: '/services/' }]} />

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Our Complete Service Portfolio</span>
            <h1>Waterproofing Services in Coimbatore & Pollachi</h1>
            <p>
              We provide 12 specialized building protection and leakage rectification services engineered for residential homes, multi-storey apartments, and commercial and industrial facilities.
            </p>
          </div>

          <div className="grid-3">
            {services.map((service, idx) => (
              <AnimateOnScroll key={service.slug} animation="fade-up" delay={(idx % 3) * 100}>
                <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: 'var(--color-primary-dark)' }}>
                      <ShieldCheckIcon size={20} />
                      <span style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase' }}>
                        {service.shortName}
                      </span>
                    </div>
                    <h2 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>
                      <Link href={`/services/${service.slug}/`}>{service.name}</Link>
                    </h2>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                      {service.summary}
                    </p>
                  </div>

                  <Link
                    href={`/services/${service.slug}/`}
                    style={{
                      color: 'var(--color-primary-dark)',
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                    }}
                  >
                    <span>Explore {service.name} Details</span>
                    <ArrowRightIcon size={16} />
                  </Link>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Consultation Banner */}
      <section className="section section-dark" style={{ textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2 style={{ marginBottom: '1rem' }}>Not Sure Which Waterproofing System You Need?</h2>
          <p style={{ color: 'var(--color-text-light-muted)', fontSize: '1.1rem', marginBottom: '2rem' }}>
            Every leakage problem has unique structural causes. Call our senior engineers for an honest, no-obligation site assessment across Coimbatore, Pollachi, Udumalpet, or Tiruppur.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <a href={`tel:${business.phoneRaw}`} className="btn btn-primary btn-lg">
              <PhoneIcon size={20} />
              <span>Call {business.phone}</span>
            </a>
            <a
              href={business.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
            >
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
