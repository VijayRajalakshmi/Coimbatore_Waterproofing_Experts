'use client';

import styles from './FloatingCTA.module.css';
import { business } from '@/data/business.js';
import { PhoneIcon, WhatsAppIcon } from './Icons';
import { trackPhoneClick, trackWhatsAppClick } from '@/lib/analytics';

export default function FloatingCTA() {
  return (
    <>
      {/* Desktop floating button */}
      <a
        href={business.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.floatingWhatsApp}
        aria-label="Chat with Coimbatore Waterproofing Experts on WhatsApp"
        onClick={() => trackWhatsAppClick('floating_desktop_button')}
      >
        <WhatsAppIcon size={34} />
      </a>

      {/* Mobile sticky bottom bar */}
      <div className={styles.mobileStickyBar} role="region" aria-label="Quick Contact Bar">
        <a
          href={`tel:${business.phoneRaw}`}
          className={`btn btn-primary ${styles.stickyBtn}`}
          onClick={() => trackPhoneClick('mobile_sticky_call')}
        >
          <PhoneIcon size={18} />
          <span>Call Now (+91 84894 68823)</span>
        </a>
        <a
          href={`${business.whatsappUrl}?text=Hi%20Coimbatore%20Waterproofing%20Experts%2C%20I%20need%20same-day%20leak%20inspection`}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn btn-whatsapp ${styles.stickyBtn}`}
          onClick={() => trackWhatsAppClick('mobile_sticky_wa')}
        >
          <WhatsAppIcon size={18} />
          <span>WhatsApp Leak Photo</span>
        </a>
      </div>
    </>
  );
}
