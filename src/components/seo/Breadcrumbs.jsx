'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import JsonLd from './JsonLd.jsx';
import styles from './Breadcrumbs.module.css';

export default function Breadcrumbs() {
  const pathname = usePathname();
  if (pathname === '/') return null;

  const paths = pathname.split('/').filter(Boolean);
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

  const breadcrumbs = paths.map((path, idx) => {
    const url = `/${paths.slice(0, idx + 1).join('/')}`;
    const label = path
      .replace(/-/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());
    return { label, url };
  });

  const fullBreadcrumbs = [{ label: 'Home', url: '/' }, ...breadcrumbs];

  // Construct BreadcrumbList JSON-LD Schema
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: fullBreadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.label,
      item: `${baseUrl}${crumb.url}`,
    })),
  };

  return (
    <>
      <JsonLd schema={schema} />
      <nav aria-label="Breadcrumb" className={styles.nav}>
        <ol className={`container ${styles.list}`}>
          {fullBreadcrumbs.map((crumb, index) => {
            const isLast = index === fullBreadcrumbs.length - 1;
            return (
              <li key={crumb.url} className={styles.item}>
                {isLast ? (
                  <span className={styles.current} aria-current="page">
                    {crumb.label}
                  </span>
                ) : (
                  <>
                    <Link href={crumb.url} className={styles.link}>
                      {crumb.label}
                    </Link>
                    <span className={styles.separator} aria-hidden="true">
                      /
                    </span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
