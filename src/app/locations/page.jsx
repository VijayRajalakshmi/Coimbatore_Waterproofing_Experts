import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { getAllLocations } from '@/lib/locations';
import { business } from '@/data/business.js';
import { MapPinIcon, ArrowRightIcon, PhoneIcon } from '@/components/Icons';

export const metadata = {
  title: 'Waterproofing Service Locations in Western Tamil Nadu',
  description: 'Explore our regional waterproofing services across Coimbatore, Pollachi, Udumalpet, and Tiruppur districts. Prompt site inspections and localized solutions.',
  alternates: {
    canonical: '/locations/',
  },
};

export default function LocationsHubPage() {
  const locations = getAllLocations();

  return (
    <>
      <Breadcrumbs items={[{ name: 'Locations', url: '/locations/' }]} />

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Regional Service Network</span>
            <h1>Waterproofing Service Locations</h1>
            <p>
              Headquartered in Pollachi with prompt site inspection capabilities across the entire Coimbatore, Udumalpet, and Tiruppur regional districts.
            </p>
          </div>

          <div className="grid-2">
            {locations.map((loc) => (
              <div key={loc.slug} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: 'var(--color-primary-dark)' }}>
                    <MapPinIcon size={20} />
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase' }}>
                      {loc.city} ({loc.district} District)
                    </span>
                  </div>
                  <h2 style={{ fontSize: '1.45rem', marginBottom: '0.75rem' }}>
                    <Link href={`/locations/${loc.slug}/`}>Waterproofing in {loc.city}</Link>
                  </h2>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                    {loc.summary}
                  </p>

                  <div style={{ marginBottom: '1.25rem' }}>
                    <strong style={{ fontSize: '0.875rem', display: 'block', marginBottom: '0.4rem', color: 'var(--color-text-dark)' }}>
                      Key Localities Covered:
                    </strong>
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', margin: 0 }}>
                      {loc.areas.list.slice(0, 5).join(' · ')} and nearby areas.
                    </p>
                  </div>
                </div>

                <Link
                  href={`/locations/${loc.slug}/`}
                  style={{
                    color: 'var(--color-primary-dark)',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    marginTop: '1rem',
                  }}
                >
                  <span>View {loc.city} Coverage & Services</span>
                  <ArrowRightIcon size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Office Banner */}
      <section className="section section-dark" style={{ textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <span className="eyebrow">Local Presence</span>
          <h2 style={{ marginBottom: '1rem' }}>Operating from Pollachi Across the Entire Region</h2>
          <p style={{ color: 'var(--color-text-light-muted)', fontSize: '1.1rem', marginBottom: '2rem' }}>
            Our central office is located on Bathrakalliamman Kovil Street, Pollachi, Coimbatore District - 642001. Our mobile inspection teams travel daily throughout Coimbatore and surrounding taluks.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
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
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
