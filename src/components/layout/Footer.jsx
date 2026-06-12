import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        {/* Column 1: Brand Info */}
        <div className={styles.column}>
          <span className={styles.logo}>DIALYNX</span>
          <p className={styles.description}>
            DIALYNX is a leading healthcare service provider enabling seamless surgical care experiences 
            with expert surgeons, state-of-the-art clinics, and partner hospitals.
          </p>
          <div className={styles.socials}>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8H7v3h2v9h4v-9h3l1-3h-4V7c0-.5.5-1 1-1h3V2h-4c-3 0-5 2-5 5v1z"/></svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M23.95 4.57a10 10 0 01-2.82.77 5 5 0 002.16-2.72 10 10 0 01-3.12 1.2 5 5 0 00-8.38 4.55 14 14 0 01-10.2-5.17 5 5 0 001.52 6.57 5 5 0 01-2.22-.61v.06a5 5 0 003.95 4.88 5 5 0 01-2.2.08 5 5 0 004.62 3.42A10 10 0 010 19.54a14 14 0 007.55 2.21c9.05 0 14-7.5 14-14v-.64a10 10 0 002.4-2.54z"/></svg>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M23.5 6.25a3 3 0 00-2.1-2.1c-1.85-.5-9.4-.5-9.4-.5s-7.55 0-9.4.5a3 3 0 00-2.1 2.1C0 8.1 0 12 0 12s0 3.9.5 5.75a3 3 0 002.1 2.1c1.85.5 9.4.5 9.4.5s7.55 0 9.4-.5a3 3 0 002.1-2.1c.5-1.85.5-5.75.5-5.75s0-3.9-.5-5.75zM9.5 15.5V8.5l6.5 3.5-6.5 3.5z"/></svg>
            </a>
          </div>
        </div>

        {/* Column 2: Treatments (Organic SEO links) */}
        <div className={styles.column}>
          <h3>Popular Treatments</h3>
          <ul>
            <li><Link href="/treatment/piles">Laser Piles Treatment</Link></li>
            <li><Link href="/treatment/hernia">Laparoscopic Hernia Repair</Link></li>
            <li><Link href="/treatment/kidney-stones">Kidney Stones RIRS</Link></li>
            <li><Link href="/treatment/cataract">Cataract MICS Surgery</Link></li>
            <li><Link href="/treatment/varicose-veins">Varicose Veins EVLT</Link></li>
          </ul>
        </div>

        {/* Column 3: Company */}
        <div className={styles.column}>
          <h3>Company</h3>
          <ul>
            <li><Link href="/company/about">About Us</Link></li>
            <li><Link href="/company/contact">Contact Us</Link></li>
            <li><Link href="/doctor">Our Doctors</Link></li>
            <li><Link href="/faq">Patient FAQs</Link></li>
            <li><Link href="/sitemap.xml">Sitemap</Link></li>
          </ul>
        </div>

        {/* Column 4: Contact info */}
        <div className={styles.column}>
          <h3>Contact DIALYNX</h3>
          <p className={styles.contactItem}>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
            </svg>
            <a href="tel:+918005550199">+91 800 555 0199</a>
          </p>
          <p className={styles.contactItem}>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            <a href="mailto:contact@dialynx.com">contact@dialynx.com</a>
          </p>
          <p className={styles.contactItem}>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <span>Connaught Place, New Delhi, India</span>
          </p>
        </div>
      </div>

      <div className={styles.disclaimerSection}>
        <div className="container">
          <p>
            <strong>Disclaimer:</strong> DIALYNX is an aggregator and facilitator of healthcare services, not a hospital. 
            All surgeries, diagnoses, and medical advice are provided by certified specialists and operating partner hospitals. 
            Please read the detailed terms and consult your physician before booking any elective surgeries.
          </p>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className={`container ${styles.bottomContent}`}>
          <p>&copy; {currentYear} DIALYNX Care Private Limited. All rights reserved.</p>
          <div className={styles.bottomLinks}>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-of-service">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
