'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { api } from '../../lib/api.js';
import Card from '../ui/Card.jsx';
import Skeleton from '../ui/Skeleton.jsx';
import styles from './CitiesGrid.module.css';

export default function CitiesGrid() {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCities() {
      try {
        const res = await api.getCities();
        setCities(res.data);
      } catch (err) {
        console.error('Failed to load cities list', err);
      } finally {
        setLoading(false);
      }
    }
    loadCities();
  }, []);

  if (loading) {
    return (
      <section className="section">
        <div className="container">
          <h2 className="text-center" style={{ marginBottom: '3rem' }}>Cities We Serve</h2>
          <div className={styles.grid}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} rect width="100%" height="2.5rem" style={{ borderRadius: '20px' }} />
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
          <h2>Cities We Serve</h2>
          <p className="text-muted">DIALYNX provides medical support and partner hospitals across major Indian cities.</p>
        </div>

        <div className={styles.grid}>
          {cities.map((city) => (
            <Link key={city.id} href={`/doctor?city=${city.slug}`}>
              <div className={`${styles.cityBadge} ${city.isPopular ? styles.popular : ''}`}>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M12 2a8 8 0 00-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 00-8-8z"/>
                </svg>
                <span>{city.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
