import Link from 'next/link';
import JsonLd from './JsonLd';
import { business } from '@/data/business.js';

export default function Breadcrumbs({ items }) {
  if (!items || items.length === 0) return null;

  const fullItems = [
    { name: 'Home', url: '/' },
    ...items,
  ];

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: fullItems.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${business.website}${item.url}`,
    })),
  };

  return (
    <>
      <JsonLd data={schema} />
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <div className="container">
          <ol>
            {fullItems.map((item, idx) => {
              const isLast = idx === fullItems.length - 1;
              return (
                <li key={item.url}>
                  {isLast ? (
                    <span aria-current="page">{item.name}</span>
                  ) : (
                    <Link href={item.url}>{item.name}</Link>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </nav>
    </>
  );
}
