import Breadcrumbs from '@/components/Breadcrumbs';
import LeadForm from '@/components/LeadForm';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import { business } from '@/data/business.js';
import { PhoneIcon, WhatsAppIcon, MapPinIcon, ClockIcon } from '@/components/Icons';

export const metadata = {
  title: 'Contact Us | Book Free Waterproofing Inspection in Coimbatore',
  description: 'Contact Coimbatore Waterproofing Experts. Call or WhatsApp +91 84894 68823 for a free site inspection in Coimbatore, Pollachi, Udumalpet or Tiruppur.',
  alternates: {
    canonical: '/contact/',
  },
};

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Contact Us', url: '/contact/' }]} />

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Get in Touch</span>
            <h1>Contact Coimbatore Waterproofing Experts</h1>
            <p>
              Have an active water leak, damp wall, or upcoming construction project? Contact our team directly for honest technical guidance and prompt site inspection.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '3.5rem', alignItems: 'start' }}>
            {/* Left: Contact Info & Address */}
            <AnimateOnScroll animation="fade-left">
              <div>
                <div className="card" style={{ padding: '2rem', marginBottom: '2rem' }}>
                  <h2 style={{ fontSize: '1.45rem', marginBottom: '1.5rem' }}>Direct Contact Details</h2>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                      <div style={{ color: 'var(--color-primary-dark)', marginTop: '0.2rem' }}>
                        <PhoneIcon size={22} />
                      </div>
                      <div>
                        <strong style={{ display: 'block', fontSize: '1.05rem', color: 'var(--color-text-dark)' }}>
                          Phone Call
                        </strong>
                        <a href={`tel:${business.phoneRaw}`} style={{ fontSize: '1.1rem', color: 'var(--color-primary-dark)', fontWeight: 700 }}>
                          {business.phone}
                        </a>
                        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', margin: '0.2rem 0 0 0' }}>
                          Mon - Sat: 09:00 AM - 07:00 PM
                        </p>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                      <div style={{ color: 'var(--color-whatsapp)', marginTop: '0.2rem' }}>
                        <WhatsAppIcon size={22} />
                      </div>
                      <div>
                        <strong style={{ display: 'block', fontSize: '1.05rem', color: 'var(--color-text-dark)' }}>
                          WhatsApp Message
                        </strong>
                        <a
                          href={business.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ fontSize: '1.1rem', color: 'var(--color-whatsapp)', fontWeight: 700 }}
                        >
                          +91 84894 68823
                        </a>
                        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', margin: '0.2rem 0 0 0' }}>
                          Instant chat & photo sharing for rapid diagnosis
                        </p>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                      <div style={{ color: 'var(--color-primary-dark)', marginTop: '0.2rem' }}>
                        <MapPinIcon size={22} />
                      </div>
                      <div>
                        <strong style={{ display: 'block', fontSize: '1.05rem', color: 'var(--color-text-dark)' }}>
                          Office Address
                        </strong>
                        <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', margin: 0, lineHeight: 1.5 }}>
                          {business.name}<br />
                          {business.streetAddress}<br />
                          {business.addressLocality}, Coimbatore District<br />
                          Tamil Nadu – {business.postalCode}, India
                        </p>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                      <div style={{ color: 'var(--color-primary-dark)', marginTop: '0.2rem' }}>
                        <ClockIcon size={22} />
                      </div>
                      <div>
                        <strong style={{ display: 'block', fontSize: '1.05rem', color: 'var(--color-text-dark)' }}>
                          Working Hours
                        </strong>
                        <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', margin: 0 }}>
                          Mon - Sat: 09:00 AM - 07:00 PM<br />
                          Sunday: Closed / Emergency Response via WhatsApp
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Service Areas Note */}
                <div className="card" style={{ padding: '1.75rem', backgroundColor: 'var(--color-bg-light)' }}>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '0.75rem' }}>Service Coverage</h3>
                  <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', lineHeight: 1.6, margin: 0 }}>
                    We provide prompt site visits across all major localities in <strong>Coimbatore city</strong> (Peelamedu, RS Puram, Gandhipuram, Saibaba Colony, Saravanampatti, Singanallur, Vadavalli) as well as <strong>Pollachi, Udumalpet, Tiruppur, Anaimalai, and Kinathukadavu</strong>.
                  </p>
                </div>
              </div>
            </AnimateOnScroll>

            {/* Right: Enquiry Form */}
            <AnimateOnScroll animation="fade-right">
              <div>
                <LeadForm
                  title="Book Free Site Inspection"
                  subtitle="Fill out the details below and we will contact you immediately."
                />
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>
    </>
  );
}
