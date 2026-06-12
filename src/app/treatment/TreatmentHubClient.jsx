'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Card from '../../components/ui/Card.jsx';
import Button from '../../components/ui/Button.jsx';
import styles from './TreatmentIndex.module.css';

export default function TreatmentHubClient({ initialTreatments, categories }) {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Client-side filtering for sub-millisecond response
  const filteredTreatments = useMemo(() => {
    return initialTreatments.filter((t) => {
      const matchesCategory = !selectedCategory || t.category?.slug === selectedCategory;
      const matchesQuery = !searchQuery || 
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.overview.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [initialTreatments, selectedCategory, searchQuery]);

  // Count treatments per category for badge indicators
  const categoryCounts = useMemo(() => {
    const counts = { all: initialTreatments.length };
    initialTreatments.forEach((t) => {
      const catSlug = t.category?.slug;
      if (catSlug) {
        counts[catSlug] = (counts[catSlug] || 0) + 1;
      }
    });
    return counts;
  }, [initialTreatments]);

  return (
    <div className={styles.hubWrapper}>
      {/* 1. Interactive Top Search Section */}
      <div className={styles.searchSection}>
        <div className={styles.searchBarWrapper}>
          <svg className={styles.searchIcon} xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/>
            <path d="M21 21l-4.35-4.35"/>
          </svg>
          <input
            type="text"
            className={styles.searchBarInput}
            placeholder="Search surgeries, diseases or symptoms (e.g. piles, kidney stones, septoplasty)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className={styles.clearBtn} onClick={() => setSearchQuery('')}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            </button>
          )}
        </div>
      </div>

      <div className={styles.layoutContainer}>
        {/* 2. Left Sticky Navigation Panel */}
        <aside className={styles.sidebar}>
          <h3 className={styles.sidebarTitle}>Medical Specialties</h3>
          <ul className={styles.sidebarList}>
            <li 
              className={`${styles.sidebarItem} ${selectedCategory === '' ? styles.sidebarItemActive : ''}`}
              onClick={() => setSelectedCategory('')}
            >
              <span className={styles.sidebarItemText}>All Specialties</span>
              <span className={styles.sidebarItemBadge}>{categoryCounts.all}</span>
            </li>
            {categories.map((cat) => (
              <li 
                key={cat.id}
                className={`${styles.sidebarItem} ${selectedCategory === cat.slug ? styles.sidebarItemActive : ''}`}
                onClick={() => setSelectedCategory(cat.slug)}
              >
                <span className={styles.sidebarItemText}>{cat.name}</span>
                <span className={styles.sidebarItemBadge}>{categoryCounts[cat.slug] || 0}</span>
              </li>
            ))}
          </ul>
        </aside>

        {/* 3. Main Treatments Grid */}
        <main className={styles.mainContent}>
          <div className={styles.resultsHeader}>
            <h2>
              {selectedCategory 
                ? `${categories.find(c => c.slug === selectedCategory)?.name || 'Specialty'} Procedures` 
                : 'All Procedures'
              }
            </h2>
            <span className="text-muted">Showing {filteredTreatments.length} surgery types</span>
          </div>

          {filteredTreatments.length > 0 ? (
            <div className={styles.treatmentGrid}>
              {filteredTreatments.map((t) => (
                <Card key={t.id} className={styles.treatmentCard} hover={true}>
                  <div className={styles.cardHeader}>
                    <span className={styles.catLabel}>{t.category?.name || 'Procedure'}</span>
                    {t.recoveryTime && (
                      <span className={styles.recoveryLabel}>{t.recoveryTime} Recovery</span>
                    )}
                  </div>
                  <h3 className={styles.cardTitle}>{t.name}</h3>
                  <p className={styles.overviewText}>{t.overview}</p>
                  
                  {/* Localized Links to test cities */}
                  <div className={styles.citiesHelper}>
                    <span className={styles.citiesHelperLabel}>Cities:</span>
                    <div className={styles.citiesHelperLinks}>
                      <Link href={`/mumbai/${t.slug}`} className={styles.cityLink}>Mumbai</Link>
                      <Link href={`/delhi-ncr/${t.slug}`} className={styles.cityLink}>Delhi</Link>
                      <Link href={`/bangalore/${t.slug}`} className={styles.cityLink}>Bangalore</Link>
                    </div>
                  </div>

                  <div className={styles.footerRow}>
                    {t.costMin ? (
                      <div className={styles.costInfo}>
                        <span className={styles.costLabel}>EST. COST BOUNDS</span>
                        <span className={styles.costPrice}>
                          ₹{t.costMin.toLocaleString('en-IN')} - ₹{t.costMax ? t.costMax.toLocaleString('en-IN') : 'N/A'}
                        </span>
                      </div>
                    ) : (
                      <div />
                    )}
                    <Link href={`/treatment/${t.slug}`}>
                      <Button variant="outline" size="sm">Explore details</Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className={styles.noResults}>
              <svg className={styles.noResultsIcon} xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"/>
                <path d="M21 21l-4.35-4.35M11 8v6M8 11h6"/>
              </svg>
              <h3>No treatments found</h3>
              <p className="text-muted">We couldn&apos;t find any procedures matching your current category or search criteria.</p>
              <Button 
                variant="primary" 
                size="sm" 
                onClick={() => { setSelectedCategory(''); setSearchQuery(''); }}
                style={{ marginTop: '1rem' }}
              >
                Reset Filters
              </Button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
