'use client';

import AppointmentForm from './AppointmentForm.jsx';
import styles from './HeroBanner.module.css';

export default function HeroBanner() {
  return (
    <section className={styles.heroSection}>
      <div className={`container ${styles.grid}`}>
        {/* Left: Text & Stats */}
        <div className={`${styles.textContent} animate-fade-in-up`}>
          <span className={styles.badge}>HASSLE-FREE SURGICAL CARE</span>
          <h1>
            Advanced Laser & Laparoscopic <span>Surgeries</span>
          </h1>
          <p className={styles.lead}>
            Get painless, day-care treatments with premium hospital facilities, 
            expert surgeons, and full insurance support. 24-Hour Recovery.
          </p>

          {/* Social Proof Stats */}
          <div className={styles.statsContainer}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>15+</span>
              <span className={styles.statLabel}>Specialities</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>450+</span>
              <span className={styles.statLabel}>Partner Hospitals</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>1,100+</span>
              <span className={styles.statLabel}>Expert Doctors</span>
            </div>
          </div>

          {/* Trust badges */}
          <div className={styles.trustBadges}>
            <div className={styles.badgeItem}>
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
              </svg>
              <span>100% Cashless Insurance</span>
            </div>
            <div className={styles.badgeItem}>
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <span>Free Consultation Follow-ups</span>
            </div>
          </div>
        </div>

        {/* Right: Appointment Lead Form */}
        <div className={styles.formContainer}>
          <div className={styles.formCard}>
            <h3>Book Free Consultation</h3>
            <p className={styles.formSubtitle}>Our medical coordinators will coordinate everything for you.</p>
            <AppointmentForm />
          </div>
        </div>
      </div>
    </section>
  );
}
