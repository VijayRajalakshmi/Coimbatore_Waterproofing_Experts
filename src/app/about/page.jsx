import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import { business } from '@/data/business.js';
import { ShieldCheckIcon, CheckIcon, MapPinIcon, PhoneIcon } from '@/components/Icons';

export const metadata = {
  title: 'About Coimbatore Waterproofing Experts | Building Protection Specialists',
  description: 'Learn about Coimbatore Waterproofing Experts. Founded in 2021 in Pollachi, providing scientific waterproofing and concrete restoration across Coimbatore.',
  alternates: {
    canonical: '/about/',
  },
};

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'About Us', url: '/about/' }]} />

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container" style={{ maxWidth: '960px' }}>
          <div className="section-header" style={{ textAlign: 'left', margin: '0 0 2.5rem 0' }}>
            <span className="eyebrow">Our Story & Standards</span>
            <h1>About Coimbatore Waterproofing Experts</h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--color-text-dark)', lineHeight: 1.6 }}>
              Established in 2021, Coimbatore Waterproofing Experts is a specialized building protection and concrete repair contracting firm serving homeowners, residential apartment associations, and commercial and industrial establishments across the Coimbatore region.
            </p>
          </div>

          <div style={{ fontSize: '1.05rem', lineHeight: 1.75, color: 'var(--color-text-dark)' }}>
            <h2 style={{ fontSize: '1.65rem', marginTop: '2rem', marginBottom: '1rem' }}>
              Our Roots in Pollachi and Regional Reach
            </h2>
            <p>
              Our primary operational headquarters is located on Bathrakalliamman Kovil Street, Suleeswaranpatti, Pollachi. Being strategically situated at the junction of the Coimbatore, Anaimalai, Udumalpet, and Tiruppur corridors allows our technical team to mobilize rapidly for on-site diagnostic inspections across western Tamil Nadu.
            </p>
            <p>
              We founded the company with a simple, uncompromising principle: <strong>stop treating waterproofing as cosmetic painting</strong>. In an industry where superficial whitewash or cement paste is too frequently marketed as "waterproofing," we brought civil engineering rigor, chemical compatibility assessments, and honest diagnostic methods to property owners.
            </p>

            <h2 style={{ fontSize: '1.65rem', marginTop: '2.5rem', marginBottom: '1rem' }}>
              Why Our Methodology Works
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', margin: '1.5rem 0 2rem 0' }}>
              <div className="card" style={{ padding: '1.5rem' }}>
                <div style={{ color: 'var(--color-primary-dark)', marginBottom: '0.5rem' }}>
                  <ShieldCheckIcon size={24} />
                </div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Accurate Diagnosis</h3>
                <p style={{ fontSize: '0.925rem', color: 'var(--color-text-muted)', margin: 0 }}>
                  We differentiate between pressurized plumbing leaks, capillary moisture rising, thermal expansion cracks, and hydrostatic groundwater pressure before proposing any treatment.
                </p>
              </div>

              <div className="card" style={{ padding: '1.5rem' }}>
                <div style={{ color: 'var(--color-primary-dark)', marginBottom: '0.5rem' }}>
                  <ShieldCheckIcon size={24} />
                </div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>No-Demolition Focus</h3>
                <p style={{ fontSize: '0.925rem', color: 'var(--color-text-muted)', margin: 0 }}>
                  Whenever the structural tiles or plaster are intact, we utilize modern non-invasive technologies—such as 100% solid epoxy regrouting and high-pressure PU injection—to avoid messy demolition.
                </p>
              </div>

              <div className="card" style={{ padding: '1.5rem' }}>
                <div style={{ color: 'var(--color-primary-dark)', marginBottom: '0.5rem' }}>
                  <ShieldCheckIcon size={24} />
                </div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Rigorous Surface Prep</h3>
                <p style={{ fontSize: '0.925rem', color: 'var(--color-text-muted)', margin: 0 }}>
                  Over 60% of our on-site labor time is invested in grinding, wire brushing, V-groove crack routing, and coving fillets to ensure an unbreakable bond between substrate and membrane.
                </p>
              </div>
            </div>

            <h2 style={{ fontSize: '1.65rem', marginTop: '2.5rem', marginBottom: '1rem' }}>
              Verified Business Credentials
            </h2>
            <ul style={{ paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2.5rem' }}>
              <li>
                <strong>Official Name:</strong> {business.name}
              </li>
              <li>
                <strong>Operating Since:</strong> {business.establishedYear}
              </li>
              <li>
                <strong>Office Address:</strong> {business.streetAddress}, {business.addressLocality}, Coimbatore District, Tamil Nadu – {business.postalCode}
              </li>
              <li>
                <strong>Direct Phone / WhatsApp:</strong> {business.phone}
              </li>
              <li>
                <strong>Service Districts:</strong> Coimbatore, Pollachi, Udumalpet, Tiruppur, Anaimalai, Kinathukadavu
              </li>
            </ul>

            <div className="callout-box" style={{ margin: '2.5rem 0' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Our Commitment to Transparency</h3>
              <p style={{ margin: 0, fontSize: '0.975rem' }}>
                We believe in 100% transparent communication. We do not invent fake project counts, artificial warranty certificates, or synthetic reviews. We encourage prospective clients to review our active work updates on our official social channels and request site visits to see our craftsmanship firsthand.
              </p>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link href="/contact/" className="btn btn-primary btn-lg">
              <span>Contact Us for a Site Visit</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
