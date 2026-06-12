'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { api } from '../../lib/api.js';
import Card from '../ui/Card.jsx';
import Skeleton from '../ui/Skeleton.jsx';
import styles from './SpecialitiesGrid.module.css';

export default function SpecialitiesGrid() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCategories() {
      try {
        const res = await api.getCategories();
        setCategories(res.data);
      } catch (err) {
        console.error('Failed to load categories', err);
      } finally {
        setLoading(false);
      }
    }
    loadCategories();
  }, []);

  if (loading) {
    return (
      <section className="section section-muted">
        <div className="container">
          <h2 className="text-center" style={{ marginBottom: '3rem' }}>Our Surgical Specialities</h2>
          <div className="grid-cols-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <Card key={i} hover={false}>
                <Skeleton variant="circle" width="3rem" height="3rem" style={{ marginBottom: '1rem' }} />
                <Skeleton variant="text" width="60%" />
                <Skeleton variant="text" width="80%" />
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section section-muted">
      <div className="container">
        <div className={styles.sectionHeader}>
          <h2>Our Surgical Specialities</h2>
          <p className="text-muted">We provide dynamic laser and laparoscopic solutions for major specialities.</p>
        </div>

        <div className="grid-cols-4">
          {categories.map((cat) => (
            <Link key={cat.id} href={`/treatment?category=${cat.slug}`}>
              <Card className={styles.categoryCard}>
                <div className={styles.iconWrapper}>
                  {/* Render standard medical placeholder SVGs for clean look */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M4.5 16.5c-1.5 1.25-2.5 3-2.5 4.5h20c0-1.5-1-3.25-2.5-4.5"/>
                    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z"/>
                    <path d="M12 7v10M7 12h10"/>
                  </svg>
                </div>
                <h3>{cat.name}</h3>
                <p className="text-muted">{cat.description}</p>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
