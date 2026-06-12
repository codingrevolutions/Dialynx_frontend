'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { api } from '../../lib/api.js';
import Card from '../ui/Card.jsx';
import Skeleton from '../ui/Skeleton.jsx';
import styles from './SpecialitiesExplore.module.css';

// SVG Icon Helper based on specialty slug
function CategoryIcon({ slug, className }) {
  const size = 20;
  switch (slug) {
    case 'proctology':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      );
    case 'laparoscopy':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" />
          <path d="m10 15 5-3-5-3v6Z" />
        </svg>
      );
    case 'urology':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-11-7-11S5 10.7 5 15a7 7 0 0 0 7 7z" />
        </svg>
      );
    case 'gynecology':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="12" cy="9" r="6" />
          <path d="M12 15v7M9 19h6" />
        </svg>
      );
    case 'vascular':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      );
    case 'ophthalmology':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case 'orthopedics':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path d="M9 17v-5M12 17V7M15 17v-3" />
        </svg>
      );
    case 'ent':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M12 6c-3.866 0-7 3.134-7 7s3.134 7 7 7 7-3.134 7-7-3.134-7-7-7z" />
          <path d="M12 10c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3z" />
        </svg>
      );
    case 'aesthetics':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
        </svg>
      );
    default:
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      );
  }
}

export default function SpecialitiesExplore() {
  const [categories, setCategories] = useState([]);
  const [treatments, setTreatments] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch initial specialties & treatments
  useEffect(() => {
    async function loadData() {
      try {
        const categoriesRes = await api.getCategories();
        const treatmentsRes = await api.getTreatments();
        
        const cats = categoriesRes.data || [];
        const treats = treatmentsRes.data || [];
        
        setCategories(cats);
        setTreatments(treats);
        
        if (cats.length > 0) {
          setSelectedCategory(cats[0].slug); // Default to first specialty (e.g. Proctology)
        }
      } catch (err) {
        console.error('Failed to fetch home page surgical explore data', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Compute dynamic counts per category for the sidebar badges
  const categoryCounts = useMemo(() => {
    const counts = {};
    treatments.forEach((t) => {
      const catSlug = t.category?.slug;
      if (catSlug) {
        counts[catSlug] = (counts[catSlug] || 0) + 1;
      }
    });
    return counts;
  }, [treatments]);

  // Filter surgeries dynamically based on tab selection AND/OR active search query
  const filteredSurgeries = useMemo(() => {
    return treatments.filter((t) => {
      const matchesCategory = !selectedCategory || searchQuery || t.category?.slug === selectedCategory;
      const matchesQuery = !searchQuery || 
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (t.category?.name && t.category.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (t.overview && t.overview.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesQuery;
    });
  }, [treatments, selectedCategory, searchQuery]);

  const activeCategoryName = useMemo(() => {
    if (searchQuery) return `Search results for "${searchQuery}"`;
    const cat = categories.find((c) => c.slug === selectedCategory);
    return cat ? cat.name : 'Surgical Procedures';
  }, [categories, selectedCategory, searchQuery]);

  if (loading) {
    return (
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <Skeleton variant="text" width="40%" height="2.5rem" style={{ margin: '0 auto var(--spacing-2)' }} />
            <Skeleton variant="text" width="60%" height="1.25rem" style={{ margin: '0 auto' }} />
          </div>
          <div className={styles.layout} style={{ marginTop: '2rem' }}>
            <div style={{ width: '22rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} variant="rect" width="100%" height="2.75rem" />
              ))}
            </div>
            <div style={{ flexGrow: 1, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem' }}>
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className={styles.skeletonCard}>
                  <Skeleton variant="text" width="30%" style={{ marginBottom: '0.75rem' }} />
                  <Skeleton variant="text" width="80%" height="1.5rem" style={{ marginBottom: '0.75rem' }} />
                  <Skeleton variant="rect" width="100%" height="3rem" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.section} id="specialties-hub">
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2>Surgical Specialties &amp; Advanced Treatments</h2>
          <p>
            Explore daycare laser operations, laparoscopic repairs, and custom healthcare packages. 
            All procedures are handled by expert local surgeons at partner clinics.
          </p>
        </div>

        {/* Search Input Box */}
        <div className={styles.searchWrapper}>
          <svg className={styles.searchIcon} xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/>
            <path d="M21 21l-4.35-4.35"/>
          </svg>
          <input
            type="text"
            className={styles.searchBarInput}
            placeholder="Search for any surgery or disease (e.g. Piles, Hernia, Cataract)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className={styles.clearBtn} onClick={() => setSearchQuery('')} aria-label="Clear Search">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            </button>
          )}
        </div>

        <div className={styles.layout}>
          {/* Left Sidebar Category Selection (Hidden/Horizontal Scroll on mobile) */}
          {!searchQuery && (
            <aside className={styles.sidebar}>
              <h3 className={styles.sidebarTitle}>Our Specialties</h3>
              <ul className={styles.sidebarList}>
                {categories.map((cat) => (
                  <li
                    key={cat.id}
                    className={`${styles.sidebarItem} ${selectedCategory === cat.slug ? styles.sidebarItemActive : ''}`}
                    onClick={() => setSelectedCategory(cat.slug)}
                  >
                    <CategoryIcon slug={cat.slug} className={styles.sidebarIcon} />
                    <span className={styles.sidebarText}>{cat.name}</span>
                    <span className={styles.sidebarBadge}>{categoryCounts[cat.slug] || 0}</span>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {/* Right Main Surgery Grid */}
          <main className={styles.mainContent}>
            <div className={styles.gridHeader}>
              <h3>{activeCategoryName}</h3>
              <span>Showing {filteredSurgeries.length} procedures</span>
            </div>

            {filteredSurgeries.length > 0 ? (
              <div className={styles.surgeryGrid}>
                {filteredSurgeries.map((t) => (
                  <Link href={`/treatment/${t.slug}`} key={t.id} style={{ textDecoration: 'none' }}>
                    <div className={styles.surgeryCard}>
                      <div className={styles.cardHeader}>
                        <span className={styles.catBadge}>{t.category?.name || 'Procedure'}</span>
                        {t.recoveryTime && (
                          <span className={styles.recoveryBadge}>{t.recoveryTime} Recovery</span>
                        )}
                      </div>
                      
                      <h4 className={styles.surgeryName}>{t.name}</h4>
                      <p className={styles.overviewText}>{t.overview}</p>
                      
                      <div className={styles.cardFooter}>
                        {t.costMin ? (
                          <div className={styles.costSection}>
                            <span className={styles.costLabel}>EST. COST BOUNDS</span>
                            <span className={styles.costValue}>
                              ₹{t.costMin.toLocaleString('en-IN')} - ₹{t.costMax ? t.costMax.toLocaleString('en-IN') : 'N/A'}
                            </span>
                          </div>
                        ) : (
                          <div />
                        )}
                        <span className={styles.exploreLink}>
                          Explore Info
                          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <polyline points="9 18 15 12 9 6" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className={styles.noResults}>
                <svg className={styles.noResultsIcon} xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="m21 21-4.3-4.3m-5.7.3V9m-3 3h6"/>
                </svg>
                <h4>No procedures found</h4>
                <p>We couldn&apos;t find any surgery matching the search criteria. Please try a different query.</p>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    setSearchQuery('');
                    if (categories.length > 0) setSelectedCategory(categories[0].slug);
                  }}
                  style={{
                    backgroundColor: 'var(--color-secondary)',
                    borderColor: 'var(--color-secondary)',
                    color: '#FFF',
                    padding: '0.5rem 1rem',
                    borderRadius: '8px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    border: 'none',
                    fontSize: '0.875rem'
                  }}
                >
                  Clear search
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </section>
  );
}
