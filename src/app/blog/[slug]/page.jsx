import { notFound } from 'next/navigation';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import LeadForm from '@/components/LeadForm';
import FormattedText from '@/components/FormattedText';
import JsonLd from '@/components/JsonLd';
import { getAllPosts, getPostBySlug } from '@/lib/posts';
import { getServiceBySlug } from '@/lib/services';
import { business } from '@/data/business.js';
import { ClockIcon, ArrowRightIcon, PhoneIcon } from '@/components/Icons';

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: {
      canonical: `/blog/${post.slug}/`,
    },
    openGraph: {
      title: `${post.title} | ${business.name}`,
      description: post.metaDescription,
      url: `${business.website}/blog/${post.slug}/`,
      type: 'article',
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      images: [
        {
          url: '/images/og/og-default.jpg',
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.metaDescription,
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedServices = post.relatedServices
    .map((s) => getServiceBySlug(s))
    .filter(Boolean);

  const ctaService = post.cta?.service ? getServiceBySlug(post.cta.service) : null;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${business.website}/blog/${post.slug}/`,
    },
    author: {
      '@type': 'HomeAndConstructionBusiness',
      name: business.name,
      url: business.website,
    },
    publisher: {
      '@type': 'HomeAndConstructionBusiness',
      name: business.name,
      logo: {
        '@type': 'ImageObject',
        url: `${business.website}/images/brand/logo-coimbatore-waterproofing-experts.png`,
      },
    },
    image: `${business.website}/images/og/og-default.jpg`,
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <Breadcrumbs
        items={[
          { name: 'Blog', url: '/blog/' },
          { name: post.title, url: `/blog/${post.slug}/` },
        ]}
      />

      <article className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.9fr 1.1fr', gap: '3.5rem', alignItems: 'start' }}>
            {/* Main Post Body */}
            <div>
              <header style={{ marginBottom: '2.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                  <span style={{ fontWeight: 700, color: 'var(--color-primary-dark)', textTransform: 'uppercase' }}>
                    {post.category}
                  </span>
                  <span>•</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <ClockIcon size={16} />
                    <span>{post.readingMinutes} min read</span>
                  </span>
                  <span>•</span>
                  <span>Updated: {post.dateModified}</span>
                </div>

                <h1 style={{ fontSize: 'clamp(2rem, 3vw + 0.5rem, 2.75rem)', lineHeight: 1.25, marginBottom: '1.25rem' }}>
                  {post.title}
                </h1>

                <p style={{ fontSize: '1.15rem', color: 'var(--color-text-muted)', lineHeight: 1.6, borderLeft: '4px solid var(--color-primary)', paddingLeft: '1rem', margin: 0 }}>
                  {post.excerpt}
                </p>
              </header>

              {/* Render Structured Content Blocks */}
              <div style={{ fontSize: '1.05rem', lineHeight: 1.75, color: 'var(--color-text-dark)' }}>
                {post.body.map((block, idx) => {
                  if (block.type === 'p') {
                    return (
                      <p key={idx} style={{ marginBottom: '1.35rem' }}>
                        <FormattedText text={block.text} />
                      </p>
                    );
                  }
                  if (block.type === 'h2') {
                    return (
                      <h2 key={idx} style={{ fontSize: '1.65rem', marginTop: '2.5rem', marginBottom: '1rem', borderBottom: '1px solid var(--color-border-light)', paddingBottom: '0.5rem' }}>
                        {block.text}
                      </h2>
                    );
                  }
                  if (block.type === 'h3') {
                    return (
                      <h3 key={idx} style={{ fontSize: '1.3rem', marginTop: '1.75rem', marginBottom: '0.75rem' }}>
                        {block.text}
                      </h3>
                    );
                  }
                  if (block.type === 'ul') {
                    return (
                      <ul key={idx} style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {block.items.map((item, itemIdx) => (
                          <li key={itemIdx}>
                            <FormattedText text={item} />
                          </li>
                        ))}
                      </ul>
                    );
                  }
                  if (block.type === 'ol') {
                    return (
                      <ol key={idx} style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                        {block.items.map((item, itemIdx) => (
                          <li key={itemIdx}>
                            <FormattedText text={item} />
                          </li>
                        ))}
                      </ol>
                    );
                  }
                  if (block.type === 'callout') {
                    return (
                      <div key={idx} className="callout-box" style={{ margin: '2rem 0' }}>
                        <p style={{ fontSize: '1.025rem', lineHeight: 1.6 }}>
                          <FormattedText text={block.text} />
                        </p>
                      </div>
                    );
                  }
                  return null;
                })}
              </div>

              {/* In-Article Contextual CTA */}
              {post.cta && (
                <div className="card" style={{ marginTop: '3.5rem', backgroundColor: 'var(--color-bg-light)', borderLeft: '5px solid var(--color-primary-dark)' }}>
                  <h3 style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>{post.cta.heading}</h3>
                  <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.25rem' }}>{post.cta.text}</p>
                  <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                    <a href={`tel:${business.phoneRaw}`} className="btn btn-primary btn-sm">
                      <PhoneIcon size={16} />
                      <span>Call for Same-Day Inspection</span>
                    </a>
                    <a
                      href={business.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-whatsapp btn-sm"
                    >
                      <span>WhatsApp Leak Photo</span>
                    </a>
                    {ctaService && (
                      <Link href={`/services/${ctaService.slug}/`} className="btn btn-outline btn-sm">
                        <span>{ctaService.name}</span>
                        <ArrowRightIcon size={16} />
                      </Link>
                    )}
                    {post.cta.extraLinks && post.cta.extraLinks.map((lnk) => (
                      <Link key={lnk.href} href={lnk.href} className="btn btn-outline btn-sm">
                        <span>{lnk.label}</span>
                        <ArrowRightIcon size={16} />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar with Enquiry Form & Related Services */}
            <div style={{ position: 'sticky', top: '100px' }}>
              <LeadForm
                title="Need Expert Advice?"
                subtitle="Connect with our technical team for a free on-site assessment."
              />

              {/* Related Services */}
              {relatedServices.length > 0 && (
                <div className="card" style={{ marginTop: '2rem' }}>
                  <h3 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>Related Waterproofing Services</h3>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {relatedServices.map((svc) => (
                      <li key={svc.slug}>
                        <Link
                          href={`/services/${svc.slug}/`}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            color: 'var(--color-text-dark)',
                            fontWeight: 600,
                            fontSize: '0.95rem',
                          }}
                        >
                          <span>{svc.name}</span>
                          <ArrowRightIcon size={16} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
