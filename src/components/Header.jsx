'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Header.module.css';
import { business } from '@/data/business.js';
import { PhoneIcon, WhatsAppIcon, MapPinIcon, ClockIcon, MenuIcon, CloseIcon, ArrowRightIcon } from './Icons';
import { trackPhoneClick, trackWhatsAppClick } from '@/lib/analytics';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ''}`}>
      {/* Top Utility Bar (Desktop) */}
      <div className={styles.topBar}>
        <div className="container">
          <div className={styles.topBarInner}>
            <div className={styles.topBarLeft}>
              <span className={styles.topBarLink}>
                <MapPinIcon size={14} />
                <span>RS Puram • Peelamedu • Saravanampatti • Pollachi • Udumalpet</span>
              </span>
              <span className={styles.topBarLink}>
                <ClockIcon size={14} />
                <span>Mon - Sat: 09:00 AM - 07:00 PM</span>
              </span>
            </div>
            <div className={styles.topBarRight}>
              <a
                href={`tel:${business.phoneRaw}`}
                className={styles.topBarLink}
                onClick={() => trackPhoneClick('header_topbar')}
              >
                <PhoneIcon size={14} />
                <span><strong>{business.phone}</strong></span>
              </a>
              <a
                href={`mailto:${business.email}`}
                className={styles.topBarLink}
              >
                <span>{business.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Curved Navigation Bar */}
      <div className="container">
        <nav className={styles.curvedNav} aria-label="Main Navigation">
          {/* Logo */}
          <Link href="/" className={styles.logo} onClick={closeMenu}>
            <img
              src="/images/brand/logo-coimbatore-waterproofing-experts-96.webp"
              alt="Coimbatore Waterproofing Experts Logo"
              width="106"
              height="52"
              className={styles.logoImg}
            />
          </Link>

          {/* Desktop Nav Links */}
          <ul className={styles.navLinks}>
            <li className={styles.navItem}>
              <Link href="/" className={styles.navLink}>Home</Link>
            </li>
            <li className={styles.navItem}>
              <Link href="/services/" className={styles.navLink}>
                <span>Services</span>
                <span className={styles.navBadge}>12</span>
              </Link>
            </li>
            <li className={styles.navItem}>
              <Link href="/locations/" className={styles.navLink}>Locations</Link>
            </li>
            <li className={styles.navItem}>
              <Link href="/blog/" className={styles.navLink}>Guides & Blog</Link>
            </li>
            <li className={styles.navItem}>
              <Link href="/about/" className={styles.navLink}>About Us</Link>
            </li>
            <li className={styles.navItem}>
              <Link href="/contact/" className={styles.navLink}>Contact</Link>
            </li>
          </ul>

          {/* Desktop Right Action Buttons */}
          <div className={styles.headerActions}>
            <a
              href={`tel:${business.phoneRaw}`}
              className="btn btn-outline btn-sm"
              onClick={() => trackPhoneClick('header_nav_btn')}
            >
              <PhoneIcon size={15} />
              <span>{business.phone}</span>
            </a>
            <a
              href={business.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
              onClick={() => trackWhatsAppClick('header_nav_cta')}
            >
              <WhatsAppIcon size={15} />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile Right Controls: Quick Call + Hamburger */}
          <div className={styles.mobileControls}>
            <a
              href={`tel:${business.phoneRaw}`}
              className={styles.mobileCallPill}
              onClick={() => trackPhoneClick('mobile_header_quick_call')}
              aria-label={`Call ${business.phone}`}
            >
              <PhoneIcon size={15} />
              <span>Call</span>
            </a>

            <button
              type="button"
              className={styles.mobileMenuBtn}
              onClick={toggleMenu}
              aria-label={menuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer Overlay */}
      {menuOpen && (
        <div className={styles.drawerBackdrop} onClick={closeMenu}>
          <div
            className={styles.mobileDrawer}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            {/* Drawer Top Header */}
            <div className={styles.drawerHeader}>
              <Link href="/" className={styles.drawerLogo} onClick={closeMenu}>
                <img
                  src="/images/brand/logo-coimbatore-waterproofing-experts-96.webp"
                  alt="Coimbatore Waterproofing Experts Logo"
                  width="95"
                  height="46"
                  className={styles.drawerLogoImg}
                />
              </Link>
              <button
                type="button"
                className={styles.drawerCloseBtn}
                onClick={closeMenu}
                aria-label="Close Navigation Menu"
              >
                <CloseIcon size={20} />
              </button>
            </div>

            {/* Quick Action Buttons in Drawer */}
            <div className={styles.drawerActions}>
              <a
                href={`tel:${business.phoneRaw}`}
                className="btn btn-primary btn-md"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => {
                  trackPhoneClick('mobile_drawer_call');
                  closeMenu();
                }}
              >
                <PhoneIcon size={18} />
                <span>Call +91 84894 68823</span>
              </a>
              <a
                href={business.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-md"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => {
                  trackWhatsAppClick('mobile_drawer_wa');
                  closeMenu();
                }}
              >
                <WhatsAppIcon size={18} />
                <span>WhatsApp Message</span>
              </a>
            </div>

            {/* Navigation Links */}
            <ul className={styles.mobileNavList}>
              <li>
                <Link href="/" className={styles.mobileNavLink} onClick={closeMenu}>
                  <span>Home</span>
                  <ArrowRightIcon size={16} />
                </Link>
              </li>
              <li>
                <Link href="/services/" className={styles.mobileNavLink} onClick={closeMenu}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span>All Services</span>
                    <span className={styles.navBadge}>12 Solutions</span>
                  </div>
                  <ArrowRightIcon size={16} />
                </Link>
              </li>
              <li>
                <Link href="/locations/" className={styles.mobileNavLink} onClick={closeMenu}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span>Locations</span>
                    <span className={styles.navBadge}>4 Hubs</span>
                  </div>
                  <ArrowRightIcon size={16} />
                </Link>
              </li>
              <li>
                <Link href="/blog/" className={styles.mobileNavLink} onClick={closeMenu}>
                  <span>Waterproofing Guides & Blog</span>
                  <ArrowRightIcon size={16} />
                </Link>
              </li>
              <li>
                <Link href="/about/" className={styles.mobileNavLink} onClick={closeMenu}>
                  <span>About Us</span>
                  <ArrowRightIcon size={16} />
                </Link>
              </li>
              <li>
                <Link href="/contact/" className={styles.mobileNavLink} onClick={closeMenu}>
                  <span>Contact & Free Inspection</span>
                  <ArrowRightIcon size={16} />
                </Link>
              </li>
            </ul>

            {/* Drawer Footer Info */}
            <div className={styles.drawerFooter}>
              <div className={styles.drawerFooterItem}>
                <MapPinIcon size={15} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />
                <span>Bathrakalliamman Kovil Street, Pollachi, Coimbatore District - 642001</span>
              </div>
              <div className={styles.drawerFooterItem}>
                <ClockIcon size={15} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />
                <span>Mon - Sat: 09:00 AM - 07:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
