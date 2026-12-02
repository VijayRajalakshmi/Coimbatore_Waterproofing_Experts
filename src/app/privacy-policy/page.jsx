import Breadcrumbs from '@/components/Breadcrumbs';
import { business } from '@/data/business.js';

export const metadata = {
  title: 'Privacy Policy | Coimbatore Waterproofing Experts',
  description: 'Our privacy policy outlines how we handle customer contact inquiries, WhatsApp communications, and website analytics with total confidentiality.',
  alternates: {
    canonical: '/privacy-policy/',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Privacy Policy', url: '/privacy-policy/' }]} />

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container" style={{ maxWidth: '840px' }}>
          <h1 style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>Privacy Policy</h1>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '2.5rem' }}>
            Effective Date: November 19, 2026 · {business.name}
          </p>

          <div style={{ fontSize: '1.025rem', lineHeight: 1.75, color: 'var(--color-text-dark)' }}>
            <h2 style={{ fontSize: '1.45rem', marginTop: '1.75rem', marginBottom: '0.75rem' }}>
              1. Information We Collect
            </h2>
            <p>
              When you submit an enquiry form or message us through WhatsApp, we collect information you voluntarily provide, which may include your name, phone number, physical address/locality, and details regarding your water leakage issue.
            </p>

            <h2 style={{ fontSize: '1.45rem', marginTop: '1.75rem', marginBottom: '0.75rem' }}>
              2. How We Use Your Information
            </h2>
            <p>
              Your contact details are used strictly to:
            </p>
            <ul style={{ paddingLeft: '1.5rem', marginBottom: '1.25rem' }}>
              <li>Respond directly to your waterproofing enquiry and schedule an on-site technical inspection.</li>
              <li>Provide accurate project estimates, material specifications, and scope-of-work documentation.</li>
              <li>Coordinate our field engineering teams during the execution of agreed contracts.</li>
            </ul>
            <p>
              <strong>We do not sell, rent, trade, or share your personal information with any third-party marketing companies.</strong>
            </p>

            <h2 style={{ fontSize: '1.45rem', marginTop: '1.75rem', marginBottom: '0.75rem' }}>
              3. WhatsApp Communications
            </h2>
            <p>
              Our website facilitates direct connection via WhatsApp. Any messages or photographs sent via WhatsApp are subject to WhatsApp’s standard end-to-end encryption and terms of service. We use shared photographs exclusively for diagnostic assessments.
            </p>

            <h2 style={{ fontSize: '1.45rem', marginTop: '1.75rem', marginBottom: '0.75rem' }}>
              4. Cookies and Advertising Tags
            </h2>
            <p>
              Our website utilizes Google Ads conversion tracking tags (Google Tag Manager) to measure the effectiveness of our advertising campaigns and understand website interaction. These tags do not collect personally identifiable information such as your name or personal phone number.
            </p>

            <h2 style={{ fontSize: '1.45rem', marginTop: '1.75rem', marginBottom: '0.75rem' }}>
              5. Contact Us Regarding Your Data
            </h2>
            <p>
              If you have any questions regarding your data or wish to request the removal of your contact information from our records, please contact us at:
            </p>
            <p>
              <strong>{business.name}</strong><br />
              {business.streetAddress}, {business.addressLocality}, Coimbatore District, Tamil Nadu – {business.postalCode}<br />
              Email: {business.email}<br />
              Phone: {business.phone}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
