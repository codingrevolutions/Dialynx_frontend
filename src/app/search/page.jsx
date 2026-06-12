import { api } from '../../lib/api.js';
import Card from '../../components/ui/Card.jsx';
import Button from '../../components/ui/Button.jsx';
import StarRating from '../../components/ui/StarRating.jsx';
import Link from 'next/link';
import Image from 'next/image';
import styles from './SearchPage.module.css';

export const metadata = {
  title: 'Search Results | DIALYNX Surgical Care',
  description: 'Search results for treatments, doctors, and medical articles at DIALYNX.',
};

export default async function SearchPage({ searchParams }) {
  const query = searchParams?.q || '';
  const city = searchParams?.city || '';

  let treatments = [];
  let doctors = [];
  let blogs = [];
  
  let hasResults = false;

  if (query.trim()) {
    try {
      const res = await api.search(query, city);
      treatments = res.data.treatments || [];
      doctors = res.data.doctors || [];
      blogs = res.data.blogs || [];
      hasResults = treatments.length > 0 || doctors.length > 0 || blogs.length > 0;
    } catch (err) {
      console.error('Failed to execute search query', err);
    }
  }

  return (
    <div className={`container ${styles.searchWrapper}`}>
      <div className={styles.header}>
        <h1>Search Results</h1>
        <p className="text-muted">
          Showing results for &ldquo;<strong>{query}</strong>&rdquo; 
          {city ? ` in ${city.toUpperCase()}` : ''}
        </p>
      </div>

      {!hasResults ? (
        <Card className={styles.noResultsCard} hover={false}>
          <div className={styles.searchIcon}>🔍</div>
          <h3>No matches found</h3>
          <p className="text-muted">We couldn&apos;t find any surgeries, specialists, or articles matching your term. Try spelling it differently or search for a broad category like &ldquo;Piles&rdquo; or &ldquo;Urology&rdquo;.</p>
          <Link href="/">
            <Button variant="primary" size="md">Return Home</Button>
          </Link>
        </Card>
      ) : (
        <div className={styles.resultsGrid}>
          {/* 1. Treatments Section */}
          {treatments.length > 0 ? (
            <div className={styles.section}>
              <h2>Matching Treatments & Procedures ({treatments.length})</h2>
              <div className={styles.list}>
                {treatments.map((t) => (
                  <Card key={t.id} className={styles.resultCard} hover={true}>
                    <div className={styles.resultDetails}>
                      <span className={styles.categoryBadge}>{t.category?.name}</span>
                      <h3>{t.name}</h3>
                    </div>
                    <Link href={`/treatment/${t.slug}`}>
                      <Button variant="outline" size="sm">View Procedure</Button>
                    </Link>
                  </Card>
                ))}
              </div>
            </div>
          ) : null}

          {/* 2. Doctors Section */}
          {doctors.length > 0 ? (
            <div className={styles.section}>
              <h2>Available Surgeons & Specialists ({doctors.length})</h2>
              <div className={styles.cardsGrid}>
                {doctors.map((doc) => (
                  <Card key={doc.id} className={styles.doctorCard} hover={true}>
                    <div className={styles.docHeader}>
                      {doc.photo ? (
                        <Image src={doc.photo} alt={doc.name} className={styles.docPhoto} width={52} height={52} />
                      ) : (
                        <div className={styles.docPhotoPlaceholder}>MD</div>
                      )}
                      <div>
                        <h3>{doc.name}</h3>
                        <span className={styles.docSpec}>{doc.specialization}</span>
                        <span className={styles.docCity}>📍 {doc.city?.name}</span>
                      </div>
                    </div>
                    <div className={styles.cardActions}>
                      <Link href={`/doctor/${doc.slug}`} style={{ flex: 1 }}>
                        <Button variant="outline" size="sm" style={{ width: '100%' }}>Profile</Button>
                      </Link>
                      <Link href="/book-appointment" style={{ flex: 1 }}>
                        <Button variant="primary" size="sm" style={{ width: '100%' }}>Book Free</Button>
                      </Link>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ) : null}

          {/* 3. Blogs Section */}
          {blogs.length > 0 ? (
            <div className={styles.section}>
              <h2>Medical Blogs & Education ({blogs.length})</h2>
              <div className={styles.cardsGrid}>
                {blogs.map((post) => (
                  <Card key={post.id} className={styles.blogCard} hover={true}>
                    <div className={styles.blogBody}>
                      <span className={styles.authorTag}>By {post.author}</span>
                      <h3>{post.title}</h3>
                      <p className={styles.blogExcerpt}>{post.excerpt}</p>
                    </div>
                    <div className={styles.cardActions}>
                      <Link href={`/blog/${post.slug}`} style={{ width: '100%' }}>
                        <Button variant="outline" size="sm" style={{ width: '100%' }}>Read Article</Button>
                      </Link>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
