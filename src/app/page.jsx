import Link from 'next/link';
import styles from './page.module.css';
import LeadForm from '@/components/LeadForm';
import FaqAccordion from '@/components/FaqAccordion';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import { getAllServices } from '@/lib/services';
import { getAllLocations } from '@/lib/locations';
import { getAllPosts } from '@/lib/posts';
import { business } from '@/data/business.js';
import { ShieldCheckIcon, ClockIcon, MapPinIcon, CheckIcon, ArrowRightIcon, PhoneIcon } from '@/components/Icons';

export const metadata = {
  title: {
    absolute: 'Terrace, Building & Exterior Waterproofing Coimbatore | Crack Filling & Roof Tile Epoxy',
  },
  description: 'Expert terrace waterproofing, building & exterior waterproofing, crack filling & roof tile epoxy grouting in Coimbatore & Pollachi. Same-day inspection & 10-year warranty!',
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  const services = getAllServices();
  const locations = getAllLocations();
  const recentPosts = getAllPosts().slice(0, 3);

  const homeFaqs = [
    {
      q: 'Do you provide waterproofing services across all areas of Coimbatore?',
      a: 'Yes. We serve all areas across Coimbatore city—including Peelamedu, Gandhipuram, RS Puram, Saibaba Colony, Singanallur, and Saravanampatti—as well as Pollachi, Udumalpet, Tiruppur, Anaimalai, and Kinathukadavu.',
    },
    {
      q: 'How quickly can your team conduct an on-site inspection?',
      a: 'Once you contact us via call or WhatsApp, our technical team schedules a visit within 24 to 48 hours to inspect active leaks, measure moisture levels, and provide a clear written assessment.',
    },
    {
      q: 'Can bathroom ceiling leakage be fixed without breaking tiles?',
      a: 'Yes. For bathrooms where tiles are intact, we utilize deep-cleaning, no-demolition epoxy tile joint grouting and sanitary collar sealing that completely stops water transit without tile demolition.',
    },
    {
      q: 'What waterproofing systems do you use for Coimbatore climate?',
      a: 'We use high-elongation elastomeric acrylic membranes, polyurethane liquid coatings, polymer-modified cementitious barriers, crystalline capillary treatments, and high-pressure PU chemical grouting tailored to surface type and exposure.',
    },
    {
      q: 'Do you provide services for commercial and industrial buildings?',
      a: 'Yes. We cater to residential independent villas and apartment complexes as well as industrial textile mills, warehouses, and commercial office buildings requiring sheet roof sealing and epoxy flooring.',
    },
  ];

  return (
    <>
      {/* 1. Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroAmbientOrb} aria-hidden="true" />
        <div className="container">
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <span className="eyebrow">
                <span className="pulse-dot" />
                <span>SAME-DAY LEAK INSPECTION • 10-YEAR WRITTEN WARRANTY</span>
              </span>
              <h1 className={styles.heroTitle}>
                Permanent Terrace, Building &amp; Exterior Waterproofing in <span className="text-gradient-animated">Coimbatore</span> &amp; Pollachi
              </h1>
              <p className={styles.heroLead}>
                Expert terrace waterproofing, building &amp; exterior wall waterproofing, crack filling, roof tile epoxy grouting, and cool roof coatings across RS Puram, Peelamedu, Saravanampatti, Gandhipuram, Saibaba Colony, Vadavalli, Pollachi, and Udumalpet—built for Northeast &amp; Southwest monsoon rains and backed by a 10-year written warranty.</p>

              <div className={styles.heroActions}>
                <a href={`tel:${business.phoneRaw}`} className="btn btn-primary btn-lg">
                  <PhoneIcon size={20} />
                  <span>Call Now for Same-Day Inspection</span>
                </a>
                <a
                  href={`${business.whatsappUrl}?text=Hello%2C%20please%20share%20a%20quote%20for%20waterproofing%20inspection`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-lg"
                >
                  <span>WhatsApp Photos for Instant Quote</span>
                </a>
              </div>

              <div className={styles.trustPoints}>
                <div className={styles.trustPointItem}>
                  <CheckIcon size={20} className={styles.trustPointIcon} />
                  <div className={styles.trustPointText}>
                    <strong>Same-Day Site Inspection</strong>
                    <span>Fast dispatch across Coimbatore & Pollachi</span>
                  </div>
                </div>
                <div className={styles.trustPointItem}>
                  <CheckIcon size={20} className={styles.trustPointIcon} />
                  <div className={styles.trustPointText}>
                    <strong>Roof Tile Epoxy &amp; Crack Filling</strong>
                    <span>Exterior waterproofing, 2K &amp; cool roof coatings</span>
                  </div>
                </div>
                <div className={styles.trustPointItem}>
                  <CheckIcon size={20} className={styles.trustPointIcon} />
                  <div className={styles.trustPointText}>
                    <strong>10-Year Written Warranty</strong>
                    <span>Verified monsoon protection</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Hero Form */}
            <div>
              <LeadForm
                title="Schedule Free Inspection"
                subtitle="Share your leakage issue for prompt technical advice and estimate."
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Company Introduction */}
      <section className="section section-light">
        <div className="container">
          <AnimateOnScroll animation="fade-up">
            <div className="section-header">
              <span className="eyebrow">5+ Years Local Field Experience (Since 2021)</span>
              <h2>Protecting Homes & Buildings Across Coimbatore & Pollachi Since 2021</h2>
              <p>
                Coimbatore Waterproofing Experts delivers practical, long-lasting waterproofing for independent houses, apartments, villas, water tanks, and commercial buildings. We diagnose the true source of seepage before work starts so you don't pay for temporary patches that fail during heavy monsoon downpours.
              </p>
            </div>
          </AnimateOnScroll>

          <div className="grid-3">
            <AnimateOnScroll animation="fade-up" delay={0}>
              <div className="card">
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>5+ Years Field Experience (Since 2021)</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
                  Proven across Coimbatore neighborhoods and Pollachi homes—diagnosing thermal expansion, cold joints, plumbing failures, and hydrostatic groundwater pressure accurately.
                </p>
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll animation="fade-up" delay={120}>
              <div className="card">
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Same-Day Inspection & Zero-Breakage Options</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
                  Fast slot booking for urgent terrace, roof, and bathroom leaks, with targeted epoxy grouting and PU injection sealing without tearing up intact tiles.
                </p>
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll animation="fade-up" delay={240}>
              <div className="card">
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>10-Year Written Warranty</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
                  Clear written warranty coverage against water seepage and coating failure, supported by transparent sq.ft quotes and water ponding tests on completed surfaces.
                </p>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* 3. Comprehensive Waterproofing Services */}
      <section className="section">
        <div className="container">
          <AnimateOnScroll animation="fade-up">
            <div className="section-header">
              <span className="eyebrow">Our Core Expertise</span>
              <h2>High-Quality Waterproofing Services for Every Structure</h2>
              <p>
                From exposed rooftop terraces to subterranean basements and industrial factory floors, we deliver specialized systems designed for each distinct building zone.
              </p>
            </div>
          </AnimateOnScroll>

          <div className="grid-3">
            {services.map((service, idx) => (
              <AnimateOnScroll key={service.slug} animation="fade-up" delay={(idx % 3) * 100}>
                <div className={`card ${styles.serviceCard}`}>
                  <div className={styles.serviceCardTop}>
                    <h3 className={styles.serviceCardTitle}>{service.name}</h3>
                    <p className={styles.serviceCardDesc}>{service.summary}</p>
                  </div>
                  <Link href={`/services/${service.slug}/`} className={styles.serviceCardLink}>
                    <span>Explore {service.shortName} Solutions</span>
                    <ArrowRightIcon size={16} />
                  </Link>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Systematic Process */}
      <section className="section section-dark">
        <div className="container">
          <AnimateOnScroll animation="fade-up">
            <div className="section-header">
              <span className="eyebrow">Work Methodology</span>
              <h2>Our Waterproofing Process — Done Right, Step by Step</h2>
              <p>
                Long-lasting leak protection requires methodical execution. We follow a strict 4-stage engineering protocol on every project.
              </p>
            </div>
          </AnimateOnScroll>

          <div className={styles.processGrid}>
            <AnimateOnScroll animation="scale-up" delay={0}>
              <div className={styles.processCard}>
                <div style={{ position: 'relative', display: 'inline-block' }}>
                  <span className={styles.processNumber}>01</span>
                  <div className="radar-ring" />
                </div>
                <h3 className={styles.processTitle}>Book in 60 Seconds</h3>
                <p className={styles.processDesc}>
                  Call +91 84894 68823 or send a damp wall or terrace photo on WhatsApp to lock in a same-day inspection slot.
                </p>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll animation="scale-up" delay={120}>
              <div className={styles.processCard}>
                <div style={{ position: 'relative', display: 'inline-block' }}>
                  <span className={styles.processNumber}>02</span>
                  <div className="radar-ring" />
                </div>
                <h3 className={styles.processTitle}>Pinpoint the Leak Source</h3>
                <p className={styles.processDesc}>
                  Our technician checks cracks, tile joints, slopes, and moisture zones on-site so we fix the root cause—not just the surface stain.
                </p>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll animation="scale-up" delay={240}>
              <div className={styles.processCard}>
                <div style={{ position: 'relative', display: 'inline-block' }}>
                  <span className={styles.processNumber}>03</span>
                  <div className="radar-ring" />
                </div>
                <h3 className={styles.processTitle}>Clear Quote & 10-Year Warranty</h3>
                <p className={styles.processDesc}>
                  Get an itemized estimate and schedule clean, timely execution using multi-coat membranes or zero-breakage grouting backed by our 10-year written warranty.
                </p>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll animation="scale-up" delay={360}>
              <div className={styles.processCard}>
                <div style={{ position: 'relative', display: 'inline-block' }}>
                  <span className={styles.processNumber}>04</span>
                  <div className="radar-ring" />
                </div>
                <h3 className={styles.processTitle}>Testing & Handover</h3>
                <p className={styles.processDesc}>
                  Where suitable, 24 to 48-hour water ponding tests confirm complete watertightness before issuing your written warranty.
                </p>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* 5. Featured Waterproofing Applications in Action (Visual Gallery) */}
      <section className="section section-light">
        <div className="container">
          <AnimateOnScroll animation="fade-up">
            <div className="section-header">
              <span className="eyebrow">Proven Engineering in Action</span>
              <h2>Specialized Waterproofing & Flooring Applications</h2>
              <p>
                Explore our core treatment applications engineered for residential terraces, apartments, commercial basements, and industrial facilities.
              </p>
            </div>
          </AnimateOnScroll>

          <div className="grid-2">
            <AnimateOnScroll animation="fade-up" delay={0}>
              <div className="card image-zoom-card" style={{ padding: '0' }}>
                <picture>
                  <source srcSet="/images/services/terrace-waterproofing-800.avif" type="image/avif" />
                  <source srcSet="/images/services/terrace-waterproofing-800.webp" type="image/webp" />
                  <img
                    src="/images/services/terrace-waterproofing.jpg"
                    alt="Flat RCC terrace elastomeric waterproofing in Coimbatore"
                    width="600"
                    height="400"
                    style={{ width: '100%', height: '260px', objectFit: 'cover' }}
                  />
                </picture>
                <div style={{ padding: '1.75rem' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-dark)', textTransform: 'uppercase' }}>
                    Residential Roof Protection
                  </span>
                  <h3 style={{ fontSize: '1.3rem', marginTop: '0.4rem', marginBottom: '0.5rem' }}>
                    <Link href="/services/terrace-waterproofing/">Terrace Waterproofing Membrane</Link>
                  </h3>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.925rem', marginBottom: '1.25rem' }}>
                    Multi-coat elastomeric liquid membrane applied with reinforcement mesh over flat RCC roofs, reflecting solar heat while providing 100% monsoon leak-proofing.
                  </p>
                  <Link href="/services/terrace-waterproofing/" className="btn btn-outline btn-sm">
                    <span>View Terrace Solutions</span>
                    <ArrowRightIcon size={14} />
                  </Link>
                </div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll animation="fade-up" delay={150}>
              <div className="card image-zoom-card" style={{ padding: '0' }}>
                <picture>
                  <source srcSet="/images/services/bathroom-waterproofing-800.avif" type="image/avif" />
                  <source srcSet="/images/services/bathroom-waterproofing-800.webp" type="image/webp" />
                  <img
                    src="/images/services/bathroom-waterproofing.jpg"
                    alt="Bathroom tile waterproofing without demolition"
                    width="600"
                    height="400"
                    style={{ width: '100%', height: '260px', objectFit: 'cover' }}
                  />
                </picture>
                <div style={{ padding: '1.75rem' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-dark)', textTransform: 'uppercase' }}>
                    No-Demolition Tile Repair
                  </span>
                  <h3 style={{ fontSize: '1.3rem', marginTop: '0.4rem', marginBottom: '0.5rem' }}>
                    <Link href="/services/bathroom-waterproofing/">Bathroom Epoxy Tile Grouting</Link>
                  </h3>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.925rem', marginBottom: '1.25rem' }}>
                    Precision non-invasive sealing of tile joints using chemical-resistant, impermeable epoxy resin, permanently halting ceiling seepage below without breaking tiles.
                  </p>
                  <Link href="/services/bathroom-waterproofing/" className="btn btn-outline btn-sm">
                    <span>View Bathroom Solutions</span>
                    <ArrowRightIcon size={14} />
                  </Link>
                </div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll animation="fade-up" delay={0}>
              <div className="card image-zoom-card" style={{ padding: '0' }}>
                <picture>
                  <source srcSet="/images/services/pu-injection-grouting-800.avif" type="image/avif" />
                  <source srcSet="/images/services/pu-injection-grouting-800.webp" type="image/webp" />
                  <img
                    src="/images/services/pu-injection-grouting.jpg"
                    alt="High pressure PU injection grouting for active concrete leaks"
                    width="600"
                    height="400"
                    style={{ width: '100%', height: '260px', objectFit: 'cover' }}
                  />
                </picture>
                <div style={{ padding: '1.75rem' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-dark)', textTransform: 'uppercase' }}>
                    Active Leak Shut-Off
                  </span>
                  <h3 style={{ fontSize: '1.3rem', marginTop: '0.4rem', marginBottom: '0.5rem' }}>
                    <Link href="/services/pu-injection-grouting/">PU Chemical Injection Grouting</Link>
                  </h3>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.925rem', marginBottom: '1.25rem' }}>
                    High-pressure expanding polyurethane foam pumped deep into structural concrete fissures to stop live running water leaks in basements and lift pits within 60 seconds.
                  </p>
                  <Link href="/services/pu-injection-grouting/" className="btn btn-outline btn-sm">
                    <span>View PU Injection Details</span>
                    <ArrowRightIcon size={14} />
                  </Link>
                </div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll animation="fade-up" delay={150}>
              <div className="card image-zoom-card" style={{ padding: '0' }}>
                <picture>
                  <source srcSet="/images/services/epoxy-flooring-800.avif" type="image/avif" />
                  <source srcSet="/images/services/epoxy-flooring-800.webp" type="image/webp" />
                  <img
                    src="/images/services/epoxy-flooring.jpg"
                    alt="Industrial self leveling epoxy flooring in Tiruppur and Coimbatore"
                    width="600"
                    height="400"
                    style={{ width: '100%', height: '260px', objectFit: 'cover' }}
                  />
                </picture>
                <div style={{ padding: '1.75rem' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-dark)', textTransform: 'uppercase' }}>
                    Industrial & Warehouse Flooring
                  </span>
                  <h3 style={{ fontSize: '1.3rem', marginTop: '0.4rem', marginBottom: '0.5rem' }}>
                    <Link href="/services/epoxy-flooring/">Industrial Epoxy Flooring</Link>
                  </h3>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.925rem', marginBottom: '1.25rem' }}>
                    Durable, seamless, chemical-resistant self-leveling epoxy flooring for textile factories, engineering plants, and commercial warehouses across Coimbatore & Tiruppur.
                  </p>
                  <Link href="/services/epoxy-flooring/" className="btn btn-outline btn-sm">
                    <span>View Flooring Solutions</span>
                    <ArrowRightIcon size={14} />
                  </Link>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* 6. Areas We Serve */}
      <section className="section">
        <div className="container">
          <AnimateOnScroll animation="fade-up">
            <div className="section-header">
              <span className="eyebrow">Local Coverage</span>
              <h2>Waterproofing Services Near You</h2>
              <p>
                Headquartered in Pollachi with field teams operating throughout the Coimbatore, Udumalpet, and Tiruppur districts.
              </p>
            </div>
          </AnimateOnScroll>

          <div className="grid-4">
            {locations.map((loc, idx) => (
              <AnimateOnScroll key={loc.slug} animation="fade-up" delay={idx * 80}>
                <div className={styles.locationCard}>
                  <div>
                    <h3 className={styles.locationTitle}>{loc.city}</h3>
                    <p className={styles.locationSnippet}>
                      {loc.summary}
                    </p>
                  </div>
                  <Link href={`/locations/${loc.slug}/`} className={styles.locationLink}>
                    <span>{loc.city} Services</span>
                    <ArrowRightIcon size={16} />
                  </Link>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Recent Guides & Insights */}
      <section className="section section-light">
        <div className="container">
          <AnimateOnScroll animation="fade-up">
            <div className="section-header">
              <span className="eyebrow">Waterproofing Knowledge</span>
              <h2>Recent Articles & Maintenance Guides</h2>
              <p>
                Learn how to identify hidden leaks, prepare terraces before monsoons, and select the right waterproofing methods for your home.
              </p>
            </div>
          </AnimateOnScroll>

          <div className="grid-3">
            {recentPosts.map((post, idx) => (
              <AnimateOnScroll key={post.slug} animation="fade-up" delay={idx * 120}>
                <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
                  <div>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-dark)', textTransform: 'uppercase' }}>
                      {post.category} · {post.readingMinutes} min read
                    </span>
                    <h3 style={{ fontSize: '1.2rem', marginTop: '0.5rem', marginBottom: '0.75rem' }}>
                      <Link href={`/blog/${post.slug}/`}>{post.title}</Link>
                    </h3>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
                      {post.excerpt}
                    </p>
                  </div>
                  <Link href={`/blog/${post.slug}/`} style={{ color: 'var(--color-primary-dark)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                    <span>Read Full Article</span>
                    <ArrowRightIcon size={16} />
                  </Link>
                </div>
              </AnimateOnScroll>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link href="/blog/" className="btn btn-outline">
              <span>View All 8 Waterproofing Articles</span>
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. FAQs */}
      <section className="section">
        <div className="container" style={{ maxWidth: '860px' }}>
          <AnimateOnScroll animation="fade-up">
            <div className="section-header">
              <span className="eyebrow">Got Questions?</span>
              <h2>Frequently Asked Questions</h2>
              <p>Clear answers regarding site inspections, application timeframes, and waterproofing techniques.</p>
            </div>
          </AnimateOnScroll>

          <FaqAccordion faqs={homeFaqs} />
        </div>
      </section>

      {/* 9. Bottom CTA Banner */}
      <section className="section section-dark" style={{ textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <AnimateOnScroll animation="scale-up">
            <span className="eyebrow">Get Started Today</span>
            <h2 style={{ marginBottom: '1rem' }}>Have a Water Leakage Issue? Let Us Help.</h2>
            <p style={{ fontSize: '1.15rem', color: 'var(--color-text-light-muted)', marginBottom: '2rem' }}>
              Book a free site inspection anywhere across Coimbatore, Pollachi, Udumalpet, or Tiruppur. Connect directly with our team for honest technical advice.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <a href={`tel:${business.phoneRaw}`} className="btn btn-primary btn-lg">
                <PhoneIcon size={20} />
                <span>Call +91 84894 68823</span>
              </a>
              <a
                href={business.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg"
              >
                <span>WhatsApp Message</span>
              </a>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
