import { api } from '../../../lib/api.js';
import JsonLd from '../../../components/seo/JsonLd.jsx';
import StarRating from '../../../components/ui/StarRating.jsx';
import Card from '../../../components/ui/Card.jsx';
import Button from '../../../components/ui/Button.jsx';
import ReviewForm from '../../../components/ui/ReviewForm.jsx';
import Link from 'next/link';
import Image from 'next/image';
import styles from './DoctorDetail.module.css';

// Dynamic SEO Metadata
export async function generateMetadata({ params }) {
  const { slug } = params;
  try {
    const res = await api.getDoctorBySlug(slug);
    const d = res.data;
    return {
      title: `${d.name} | ${d.specialization} - DIALYNX`,
      description: d.bio || `Consult with ${d.name}, experienced ${d.specialization} at DIALYNX. Read reviews, check hospital affiliations and book free appointments.`,
      alternates: {
        canonical: `/doctor/${slug}`,
      },
    };
  } catch (err) {
    return {
      title: 'Doctor Profile | DIALYNX',
    };
  }
}

export default async function DoctorDetail({ params }) {
  const { slug } = params;
  let doctor;

  try {
    const res = await api.getDoctorBySlug(slug);
    doctor = res.data;
  } catch (err) {
    console.error('Error fetching doctor details:', err);
    return (
      <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
        <h2>Doctor Profile Not Found</h2>
        <p className="text-muted" style={{ margin: '1rem 0 2rem' }}>The requested doctor profile could not be loaded.</p>
        <Link href="/doctor">
          <Button variant="primary">View All Doctors</Button>
        </Link>
      </div>
    );
  }

  // Construct Physician JSON-LD Schema
  const physicianSchema = {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    'name': doctor.name,
    'image': doctor.photo || 'http://localhost:3000/doctor-avatar.png',
    'medicalSpecialty': doctor.specialization,
    'hospitalAffiliation': {
      '@type': 'Hospital',
      'name': doctor.hospital || 'DIALYNX Partner Hospital',
    },
    'address': {
      '@type': 'PostalAddress',
      'addressLocality': doctor.city?.name || 'Local',
      'addressCountry': 'IN'
    },
    'aggregateRating': {
      '@type': 'AggregateRating',
      'ratingValue': doctor.rating,
      'reviewCount': doctor.reviewsCount || 1,
    }
  };

  return (
    <>
      <JsonLd schema={physicianSchema} />

      <section className={styles.profileHeaderSection}>
        <div className={`container ${styles.grid}`}>
          <div className={styles.doctorProfileCard}>
            {doctor.photo ? (
              <Image src={doctor.photo} alt={doctor.name} className={styles.photo} width={120} height={120} />
            ) : (
              <div className={styles.photoPlaceholder}>MD</div>
            )}
            <div className={styles.meta}>
              <h1>{doctor.name}</h1>
              <span className={styles.specialization}>{doctor.specialization}</span>
              <span className={styles.qualification}>{doctor.qualification}</span>
              
              <div className={styles.starsBox}>
                <StarRating rating={doctor.rating} reviewsCount={doctor.reviewsCount} />
              </div>
            </div>
          </div>

          <div className={styles.quickStatsGrid}>
            <div className={styles.statItem}>
              <span className={styles.statVal}>{doctor.experienceYears}+ Yrs</span>
              <span className={styles.statLbl}>Clinical Experience</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statVal}>₹{doctor.consultationFee || 'Free'}</span>
              <span className={styles.statLbl}>Consultation Fee</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statVal}>{doctor.city?.name || 'Local'}</span>
              <span className={styles.statLbl}>Location City</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className={`container ${styles.contentGrid}`}>
          {/* Left Main Content */}
          <div className={styles.mainContent}>
            {/* Bio */}
            {doctor.bio ? (
              <div className={styles.sectionBlock}>
                <h2>About the Doctor</h2>
                <p className={styles.bioText}>{doctor.bio}</p>
              </div>
            ) : null}

            {/* Hospital Affiliation */}
            <div className={styles.sectionBlock}>
              <h2>Hospital Affiliation & Location</h2>
              <div className={styles.hospitalBox}>
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <div>
                  <h4>{doctor.hospital || 'DIALYNX Surgical Center'}</h4>
                  <p className="text-muted">A fully accredited partner hospital featuring state-of-the-art operation facilities.</p>
                </div>
              </div>
            </div>

            {/* Treatments performed */}
            {doctor.treatments && doctor.treatments.length > 0 ? (
              <div className={styles.sectionBlock}>
                <h2>Surgeries & Procedures Performed</h2>
                <div className={styles.treatmentsList}>
                  {doctor.treatments.map((treat) => (
                    <Link key={treat.slug} href={`/treatment/${treat.slug}`}>
                      <span className={styles.treatmentBadge}>
                        {treat.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Patient Reviews */}
            {doctor.reviews && doctor.reviews.length > 0 ? (
              <div className={styles.sectionBlock}>
                <h2>Patient Testimonials</h2>
                <div className={styles.reviewsList}>
                  {doctor.reviews.map((rev) => (
                    <Card key={rev.id} className={styles.reviewCard} hover={false}>
                      <div className={styles.revHeader}>
                        <StarRating rating={rev.rating} showLabel={false} />
                        <span className={styles.verifiedTag}>Verified Feedback</span>
                      </div>
                      <p className={styles.revComment}>&ldquo;{rev.comment}&rdquo;</p>
                      <span className={styles.revAuthor}>{rev.patientName}</span>
                    </Card>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Submit Review */}
            <ReviewForm doctorId={doctor.id} />
          </div>

          {/* Right Sidebar Form */}
          <div className={styles.sidebar}>
            <Card className={styles.formCard} hover={false}>
              <h3>Book a Free Visit</h3>
              <p className="text-muted">Schedule a free consultation appointment directly with {doctor.name}.</p>
              
              <form style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1.25rem' }}>
                <input type="text" placeholder="Patient Name*" required style={inputStyle} />
                <input type="tel" placeholder="Mobile Number*" maxLength="10" required style={inputStyle} />
                <input type="text" value={doctor.name} readOnly style={{ ...inputStyle, backgroundColor: '#FAFAFA', color: '#666' }} />
                <Button variant="primary" size="md" style={{ width: '100%', marginTop: '0.5rem' }}>
                  Book Free Consultation
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}

const inputStyle = {
  height: '2.5rem',
  padding: '0 0.75rem',
  borderRadius: '6px',
  border: '1px solid #CBD5E1',
  fontSize: '0.875rem',
  width: '100%',
  outline: 'none',
  fontFamily: 'inherit'
};
