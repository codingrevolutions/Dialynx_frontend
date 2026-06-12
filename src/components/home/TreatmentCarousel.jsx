'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { api } from '../../lib/api.js';
import Card from '../ui/Card.jsx';
import Skeleton from '../ui/Skeleton.jsx';
import Badge from '../ui/Badge.jsx';
import styles from './TreatmentCarousel.module.css';

export default function TreatmentCarousel() {
  const [treatments, setTreatments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTreatments() {
      try {
        const res = await api.getTreatments();
        setTreatments(res.data);
      } catch (err) {
        console.error('Failed to load treatments', err);
      } finally {
        setLoading(false);
      }
    }
    loadTreatments();
  }, []);

  if (loading) {
    return (
      <section className="section">
        <div className="container">
          <h2 className="text-center" style={{ marginBottom: '3rem' }}>Popular Laser & Laparoscopic Surgeries</h2>
          <div className={styles.carouselWrapper}>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className={styles.carouselItem}>
                <Card hover={false}>
                  <Skeleton rect width="100%" height="8rem" style={{ marginBottom: '1rem' }} />
                  <Skeleton text width="80%" />
                  <Skeleton text width="50%" />
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <div className={styles.sectionHeader}>
          <h2>Popular Laser & Laparoscopic Surgeries</h2>
          <p className="text-muted">Explore our dynamic range of highly advanced medical operations.</p>
        </div>

        <div className={styles.carouselWrapper}>
          {treatments.map((t) => (
            <div key={t.id} className={styles.carouselItem}>
              <Card className={styles.treatmentCard}>
                <div className={styles.cardHeader}>
                  <span className={styles.categoryName}>{t.category?.name || 'Surgery'}</span>
                  {t.recoveryTime ? (
                    <Badge variant="success">{t.recoveryTime} Recovery</Badge>
                  ) : null}
                </div>
                <h3>{t.name}</h3>
                <p className={styles.overviewText}>{t.overview}</p>
                <div className={styles.costAndAction}>
                  {t.costMin && t.costMax ? (
                    <div className={styles.costInfo}>
                      <span className={styles.costLabel}>EST. COST</span>
                      <span className={styles.costRange}>
                        ₹{t.costMin.toLocaleString('en-IN')} - ₹{t.costMax.toLocaleString('en-IN')}
                      </span>
                    </div>
                  ) : null}
                  <Link href={`/treatment/${t.slug}`} className={styles.learnMoreLink}>
                    <span>Learn More</span>
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <line x1="5" y1="12" x2="19" y2="12"/>
                      <polyline points="12 5 19 12 12 19"/>
                    </svg>
                  </Link>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
