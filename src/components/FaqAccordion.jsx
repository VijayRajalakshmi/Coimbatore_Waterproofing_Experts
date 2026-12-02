import JsonLd from './JsonLd';
import styles from './FaqAccordion.module.css';

export default function FaqAccordion({ faqs = [] }) {
  if (!faqs || faqs.length === 0) return null;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };

  return (
    <>
      <JsonLd data={schema} />
      <div className={styles.faqList}>
        {faqs.map((faq, idx) => (
          <details key={idx} className={styles.faqItem} open={idx === 0}>
            <summary className={styles.faqQuestion}>{faq.q}</summary>
            <div className={styles.faqAnswer}>
              <p>{faq.a}</p>
            </div>
          </details>
        ))}
      </div>
    </>
  );
}
