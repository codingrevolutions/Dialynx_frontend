'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { api } from '../../lib/api.js';
import Card from '../ui/Card.jsx';
import Skeleton from '../ui/Skeleton.jsx';
import StarRating from '../ui/StarRating.jsx';
import Button from '../ui/Button.jsx';
import styles from './DoctorsSection.module.css';

export default function DoctorsSection() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDoctors() {
      try {
        const res = await api.getDoctors();
        setDoctors(res.data);
      } catch (err) {
        console.error('Failed to load doctors', err);
      } finally {
        setLoading(false);
      }
    }
    loadDoctors();
  }, []);

  if (loading) {
    return (
      <section className="section">
        <div className="container">
          <h2 className="text-center" style={{ marginBottom: '3rem' }}>Our Specialist Surgeons</h2>
          <div className="grid-cols-3">
            {[1, 2, 3].map((i) => (
              <Card key={i} hover={false}>
                <Skeleton rect width="100%" height="10rem" style={{ marginBottom: '1rem' }} />
                <Skeleton text width="70%" />
                <Skeleton text width="50%" />
              </Card>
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
          <h2>Our Specialist Surgeons</h2>
          <p className="text-muted">Consult with certified medical experts with decades of clinical excellence.</p>
        </div>

        <div className="grid-cols-3">
          {doctors.map((doc) => (
            <Card key={doc.id} className={styles.doctorCard} hover={true}>
              <div className={styles.profileSection}>
                {doc.photo ? (
                  <Image
                    src={doc.photo}
                    alt={doc.name}
                    className={styles.doctorPhoto}
                    width={72}
                    height={72}
                    priority={false}
                  />
                ) : (
                  <div className={styles.photoPlaceholder}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="40" height="40" fill="currentColor">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                    </svg>
                  </div>
                )}
                <div className={styles.metaInfo}>
                  <h3>{doc.name}</h3>
                  <span className={styles.specialization}>{doc.specialization}</span>
                  <span className={styles.qualification}>{doc.qualification}</span>
                </div>
              </div>

              <div className={styles.detailsSection}>
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>Experience</span>
                  <span className={styles.detailValue}>{doc.experienceYears} Years</span>
                </div>
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>Location</span>
                  <span className={styles.detailValue}>{doc.city?.name || 'Local'}</span>
                </div>
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>Hospital</span>
                  <span className={styles.detailValue}>{doc.hospital || 'Partner Hospital'}</span>
                </div>
              </div>

              <div className={styles.ratingSection}>
                <StarRating rating={doc.rating} reviewsCount={doc.reviewsCount} />
              </div>

              <div className={styles.cardActions}>
                <Link href={`/doctor/${doc.slug}`} style={{ flex: 1 }}>
                  <Button variant="outline" size="md" className={styles.actionBtn}>
                    View Profile
                  </Button>
                </Link>
                <Link href="/book-appointment" style={{ flex: 1 }}>
                  <Button variant="primary" size="md" className={styles.actionBtn}>
                    Book Consultation
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
