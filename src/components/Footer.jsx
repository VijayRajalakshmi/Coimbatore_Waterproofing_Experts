import Link from 'next/link';
import styles from './Footer.module.css';
import { business } from '@/data/business.js';
import { PhoneIcon, WhatsAppIcon, MapPinIcon, ClockIcon } from './Icons';
import { getAllServices } from '@/lib/services';
import { getAllLocations } from '@/lib/locations';

export default function Footer() {
  const services = getAllServices();
  const locations = getAllLocations();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerGrid}>
          {/* Column 1: Brand & NAP */}
          <div>
            <Link href="/" style={{ display: 'inline-block', marginBottom: '1.25rem' }}>
              <img
                src="/images/brand/logo-coimbatore-waterproofing-experts-96.webp"
                alt="Coimbatore Waterproofing Experts"
                width="114"
                height="56"
                style={{ height: '56px', width: 'auto', display: 'block' }}
              />
            </Link>
            <p className={styles.brandDesc}>
              Need same-day leak inspection? Serving RS Puram, Peelamedu, Saravanampatti, Gandhipuram, Saibaba Colony, Vadavalli, Pollachi, Udumalpet, Anaimalai, and Kinathukadavu since 2021.
            </p>
            <div style={{ marginBottom: '1.25rem' }}>
              <a href={`tel:${business.phoneRaw}`} className="btn btn-primary btn-sm">
                <PhoneIcon size={15} />
                <span>Call +91 84894 68823 for Same-Day Inspection</span>
              </a>
            </div>
            <div className={styles.socialRow}>
              <a
                href={business.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Facebook Page"
              >
                FB
              </a>
              <a
                href={business.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Instagram Profile"
              >
                IG
              </a>
            </div>
          </div>

          {/* Column 2: Waterproofing Services */}
          <div>
            <h4 className={styles.colTitle}>Services</h4>
            <ul className={styles.linkList}>
              {services.slice(0, 6).map((service) => (
                <li key={service.slug} className={styles.linkItem}>
                  <Link href={`/services/${service.slug}/`}>{service.name}</Link>
                </li>
              ))}
              <li className={styles.linkItem}>
                <Link href="/services/" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
                  View All 12 Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Service Areas */}
          <div>
            <h4 className={styles.colTitle}>Service Areas</h4>
            <ul className={styles.linkList}>
              {locations.map((loc) => (
                <li key={loc.slug} className={styles.linkItem}>
                  <Link href={`/locations/${loc.slug}/`}>
                    Waterproofing in {loc.city}
                  </Link>
                </li>
              ))}
              <li className={styles.linkItem}>
                <Link href="/locations/pollachi/">Anaimalai & Kinathukadavu</Link>
              </li>
              <li className={styles.linkItem}>
                <Link href="/blog/">Waterproofing Guides & Articles</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Office */}
          <div>
            <h4 className={styles.colTitle}>Head Office</h4>
            <ul className={styles.contactList}>
              <li className={styles.contactItem}>
                <MapPinIcon size={18} className={styles.contactIcon} />
                <span>
                  Bathrakalliamman Kovil Street, Pollachi, Coimbatore District - 642001
                </span>
              </li>
              <li className={styles.contactItem}>
                <PhoneIcon size={18} className={styles.contactIcon} />
                <a href={`tel:${business.phoneRaw}`} className={styles.contactLink}>
                  {business.phone}
                </a>
              </li>
              <li className={styles.contactItem}>
                <WhatsAppIcon size={18} className={styles.contactIcon} />
                <a
                  href={business.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactLink}
                >
                  WhatsApp: +91 84894 68823
                </a>
              </li>
              <li className={styles.contactItem}>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-text-light-muted)' }}>
                  <a href={`mailto:${business.email}`} className={styles.contactLink}>{business.email}</a>
                </span>
              </li>
              <li className={styles.contactItem}>
                <ClockIcon size={18} className={styles.contactIcon} />
                <span>Mon - Sat: 09:00 AM - 07:00 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom copyright bar */}
      <div className={styles.bottomBar}>
        <div className="container">
          <div className={styles.bottomBarInner}>
            <p>© {new Date().getFullYear()} {business.name}. All rights reserved.</p>
            <div className={styles.legalLinks}>
              <Link href="/about/">About</Link>
              <Link href="/contact/">Contact</Link>
              <Link href="/privacy-policy/">Privacy Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
