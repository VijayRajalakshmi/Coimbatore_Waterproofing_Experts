import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import { getAllPosts } from '@/lib/posts';
import { ArrowRightIcon, ClockIcon } from '@/components/Icons';

export const metadata = {
  title: 'Waterproofing Guides & Technical Articles | Coimbatore Experts',
  description: 'Expert guides on terrace leakage, bathroom waterproofing without tile breaking, PU injection grouting, cool roof coatings, and monsoon preparation.',
  alternates: {
    canonical: '/blog/',
  },
};

export default function BlogHubPage() {
  const posts = getAllPosts();

  return (
    <>
      <Breadcrumbs items={[{ name: 'Blog', url: '/blog/' }]} />

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Waterproofing Knowledge Hub</span>
            <h1>Guides, Maintenance & Technical Articles</h1>
            <p>
              Authoritative, practical information for property owners in Coimbatore and Pollachi on preventing moisture damage, diagnosing leaks, and evaluating repair solutions.
            </p>
          </div>

          <div className="grid-3">
            {posts.map((post, idx) => (
              <AnimateOnScroll key={post.slug} animation="fade-up" delay={(idx % 3) * 100}>
                <article className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem', fontSize: '0.85rem' }}>
                      <span style={{ fontWeight: 700, color: 'var(--color-primary-dark)', textTransform: 'uppercase' }}>
                        {post.category}
                      </span>
                      <span style={{ color: 'var(--color-text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                        <ClockIcon size={14} />
                        <span>{post.readingMinutes} min read</span>
                      </span>
                    </div>

                    <h2 style={{ fontSize: '1.3rem', marginBottom: '0.75rem', lineHeight: 1.35 }}>
                      <Link href={`/blog/${post.slug}/`}>{post.title}</Link>
                    </h2>

                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.925rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                      {post.excerpt}
                    </p>
                  </div>

                  <Link
                    href={`/blog/${post.slug}/`}
                    style={{
                      color: 'var(--color-primary-dark)',
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontSize: '0.95rem',
                    }}
                  >
                    <span>Read Complete Guide</span>
                    <ArrowRightIcon size={16} />
                  </Link>
                </article>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
