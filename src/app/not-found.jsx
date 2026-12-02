import Link from 'next/link';
import { business } from '@/data/business.js';
import { PhoneIcon, WhatsAppIcon, ArrowRightIcon } from '@/components/Icons';

export const metadata = {
  title: 'Page Not Found (404) | Coimbatore Waterproofing Experts',
  description: 'The requested page could not be found. Explore our waterproofing services, locations, or contact our team directly.',
};

export default function NotFound() {
  return (
    <section className="section" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ maxWidth: '720px', textAlign: 'center' }}>
        <span className="eyebrow" style={{ color: '#B91C1C', backgroundColor: 'rgba(185, 28, 28, 0.1)' }}>
          Error 404
        </span>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginTop: '0.5rem', marginBottom: '1rem' }}>
          Page Not Found
        </h1>
        <p style={{ fontSize: '1.15rem', color: 'var(--color-text-muted)', lineHeight: 1.6, marginBottom: '2.5rem' }}>
          The page you are looking for may have been moved, renamed, or is temporarily unavailable. Explore our core services or connect with us directly.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
          <Link href="/" className="btn btn-primary btn-lg">
            <span>Return to Homepage</span>
          </Link>
          <Link href="/services/" className="btn btn-outline btn-lg">
            <span>Explore All Services</span>
            <ArrowRightIcon size={16} />
          </Link>
        </div>

        <div className="card" style={{ padding: '1.75rem', backgroundColor: 'var(--color-bg-light)', textAlign: 'left' }}>
          <h3 style={{ fontSize: '1.15rem', marginBottom: '0.75rem' }}>Looking for Immediate Leakage Help?</h3>
          <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', marginBottom: '1.25rem' }}>
            Speak directly with our technical team across Coimbatore, Pollachi, Udumalpet, and Tiruppur:
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href={`tel:${business.phoneRaw}`} className="btn btn-primary btn-sm">
              <PhoneIcon size={16} />
              <span>Call {business.phone}</span>
            </a>
            <a
              href={business.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-sm"
            >
              <WhatsAppIcon size={16} />
              <span>WhatsApp Message</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
