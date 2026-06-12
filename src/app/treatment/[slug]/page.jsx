import { api } from '../../../lib/api.js';
import JsonLd from '../../../components/seo/JsonLd.jsx';
import StarRating from '../../../components/ui/StarRating.jsx';
import Badge from '../../../components/ui/Badge.jsx';
import Card from '../../../components/ui/Card.jsx';
import Button from '../../../components/ui/Button.jsx';
import ReviewForm from '../../../components/ui/ReviewForm.jsx';
import Link from 'next/link';
import Image from 'next/image';
import styles from './TreatmentDetail.module.css';

// Dynamic SEO Metadata
export async function generateMetadata({ params }) {
  const { slug } = params;
  try {
    const res = await api.getTreatmentBySlug(slug);
    const t = res.data;
    return {
      title: t.metaTitle || `${t.name} | Advanced Surgical Care`,
      description: t.metaDesc || t.overview.substring(0, 155) + '...',
      alternates: {
        canonical: `/treatment/${slug}`,
      },
      openGraph: {
        title: t.metaTitle,
        description: t.metaDesc,
        url: `/treatment/${slug}`,
      },
    };
  } catch (err) {
    return {
      title: 'Treatment Details | DIALYNX',
      description: 'Advanced surgical care at partner hospitals.',
    };
  }
}

export default async function TreatmentDetail({ params }) {
  const { slug } = params;
  let treatment;

  try {
    const res = await api.getTreatmentBySlug(slug);
    treatment = res.data;
  } catch (err) {
    console.error('Error fetching treatment details:', err);
    return (
      <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
        <h2>Treatment Not Found</h2>
        <p className="text-muted" style={{ margin: '1rem 0 2rem' }}>The requested treatment could not be loaded.</p>
        <Link href="/">
          <Button variant="primary">Return Home</Button>
        </Link>
      </div>
    );
  }

  // Construct MedicalCondition JSON-LD Schema
  const medicalSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalCondition',
    'name': treatment.name,
    'description': treatment.overview,
    'possibleTreatment': [
      {
        '@type': 'MedicalTherapy',
        'name': treatment.name,
      }
    ],
    'signOrSymptom': treatment.symptoms.map(s => ({
      '@type': 'MedicalSignOrSymptom',
      'name': s
    })),
    'cause': treatment.causes.map(c => ({
      '@type': 'MedicalCause',
      'name': c
    }))
  };

  // Construct FAQPage JSON-LD Schema if FAQs exist
  const faqSchema = treatment.faqs && Array.isArray(treatment.faqs) ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': treatment.faqs.map(faq => ({
      '@type': 'Question',
      'name': faq.q,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.a
      }
    }))
  } : null;

  return (
    <>
      <JsonLd schema={medicalSchema} />
      {faqSchema ? <JsonLd schema={faqSchema} /> : null}

      {/* 1. Hero Section */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroText}>
            <div className={styles.categoryBadgeWrapper}>
              <Badge variant="info">{treatment.category?.name || 'Surgical Procedure'}</Badge>
              {treatment.recoveryTime ? (
                <Badge variant="success">{treatment.recoveryTime} Recovery</Badge>
              ) : null}
            </div>
            <h1>{treatment.name}</h1>
            <p className={styles.overview}>{treatment.overview}</p>
            
            <div className={styles.keyStats}>
              <div className={styles.statBox}>
                <span className={styles.statVal}>No-Cut</span>
                <span className={styles.statLbl}>Advanced Procedures</span>
              </div>
              <div className={styles.statBox}>
                <span className={styles.statVal}>Cashless</span>
                <span className={styles.statLbl}>Insurance Approvals</span>
              </div>
              <div className={styles.statBox}>
                <span className={styles.statVal}>Free</span>
                <span className={styles.statLbl}>Cab Pick & Drop</span>
              </div>
            </div>
          </div>

          <div className={styles.heroFormContainer}>
            <Card className={styles.formCard} hover={false}>
              <h4>Book Free Appointment</h4>
              <p className="text-muted">Enter details to schedule a consultation with an expert surgeon.</p>
              <TreatmentForm treatmentName={treatment.name} />
            </Card>
          </div>
        </div>
      </section>

      {/* 2. Cost Calculator Section */}
      {treatment.costMin && treatment.costMax ? (
        <section className="section">
          <div className={`container ${styles.narrowContainer}`}>
            <Card className={styles.costCard} hover={false}>
              <div className={styles.costHeader}>
                <h2>Estimated Treatment Cost</h2>
                <Badge variant="warning">Cashless Insurance Ready</Badge>
              </div>
              <p className="text-muted">DIALYNX provides transparent pricing. The estimated package cost includes surgery, hospital bed, medicines, and follow-ups.</p>
              
              <div className={styles.costRangeWrapper}>
                <div className={styles.costBlock}>
                  <span className={styles.costTitle}>Estimated Range</span>
                  <span className={styles.costPrice}>
                    ₹{treatment.costMin.toLocaleString('en-IN')} - ₹{treatment.costMax.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className={styles.emiBlock}>
                  <span className={styles.costTitle}>EMI Options</span>
                  <span className={styles.emiPrice}>Starting from ₹3,500/month</span>
                </div>
              </div>

              <div className={styles.insuranceBanner}>
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                </svg>
                <div>
                  <strong>Does your insurance cover this surgery?</strong>
                  <p>Our team handles 100% of the paperwork directly with your provider.</p>
                </div>
              </div>
            </Card>
          </div>
        </section>
      ) : null}

      {/* 3. Symptoms & Causes */}
      <section className="section section-muted">
        <div className="container">
          <div className="grid-cols-2">
            <div>
              <h2 className={styles.subTitle}>Symptoms of {treatment.name.replace('Laser ', '').replace('Laparoscopic ', '')}</h2>
              <ul className={styles.bulletList}>
                {treatment.symptoms.map((symptom, idx) => (
                  <li key={idx}>
                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{symptom}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={styles.subTitle}>Causes & Risk Factors</h2>
              <ul className={styles.bulletList}>
                {treatment.causes.map((cause, idx) => (
                  <li key={idx}>
                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                    </svg>
                    <span>{cause}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Doctors Performing This Treatment */}
      {treatment.doctors && treatment.doctors.length > 0 ? (
        <section className="section">
          <div className="container">
            <h2 className="text-center" style={{ marginBottom: '3rem' }}>Expert Surgeons for {treatment.name}</h2>
            <div className="grid-cols-3">
              {treatment.doctors.map((doc) => (
                <Card key={doc.id} className={styles.doctorCard} hover={true}>
                  <div className={styles.docHeader}>
                    {doc.photo ? (
                      <Image src={doc.photo} alt={doc.name} className={styles.docPhoto} width={64} height={64} />
                    ) : (
                      <div className={styles.docPhotoPlaceholder}>MD</div>
                    )}
                    <div>
                      <h3>{doc.name}</h3>
                      <span className={styles.docSpec}>{doc.specialization}</span>
                    </div>
                  </div>
                  <div className={styles.docStats}>
                    <div>
                      <span className={styles.docStatLbl}>Experience</span>
                      <span className={styles.docStatVal}>{doc.experienceYears}+ Years</span>
                    </div>
                    <div>
                      <span className={styles.docStatLbl}>City</span>
                      <span className={styles.docStatVal}>{doc.city?.name || 'Local'}</span>
                    </div>
                  </div>
                  <div className={styles.docRating}>
                    <StarRating rating={doc.rating} reviewsCount={doc.reviewsCount} />
                  </div>
                  <div className={styles.docActions}>
                    <Link href={`/doctor/${doc.slug}`} style={{ flex: 1 }}>
                      <Button variant="outline" size="sm" style={{ width: '100%' }}>View Profile</Button>
                    </Link>
                    <Link href="/book-appointment" style={{ flex: 1 }}>
                      <Button variant="primary" size="sm" style={{ width: '100%' }}>Book Free</Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* 5. Reviews */}
      {treatment.reviews && treatment.reviews.length > 0 ? (
        <section className="section section-muted">
          <div className="container">
            <h2 className="text-center" style={{ marginBottom: '3rem' }}>Patient Reviews & Feedback</h2>
            <div className="grid-cols-3">
              {treatment.reviews.map((rev) => (
                <Card key={rev.id} className={styles.reviewCard} hover={false}>
                  <div className={styles.revHeader}>
                    <StarRating rating={rev.rating} showLabel={false} />
                    <span className={styles.verifiedTag}>Verified Patient</span>
                  </div>
                  <p className={styles.revComment}>&ldquo;{rev.comment}&rdquo;</p>
                  <span className={styles.revAuthor}>{rev.patientName}</span>
                </Card>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Submit Review */}
      <section className="section">
        <div className={`container ${styles.narrowContainer}`}>
          <ReviewForm treatmentId={treatment.id} />
        </div>
      </section>

      {/* 6. FAQs Accordion */}
      {treatment.faqs && Array.isArray(treatment.faqs) ? (
        <section className="section">
          <div className={`container ${styles.narrowContainer}`}>
            <h2 className="text-center" style={{ marginBottom: '3rem' }}>Frequently Asked Questions</h2>
            <div className={styles.faqList}>
              {treatment.faqs.map((faq, idx) => (
                <details key={idx} className={styles.details}>
                  <summary className={styles.summary}>
                    <span>{faq.q}</span>
                    <svg className={styles.faqArrow} width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </summary>
                  <div className={styles.content}>
                    <p>{faq.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}

// Client-side Treatment Form inside Server Component (uses standard structure)
// We write this inline to keep this component standalone and avoid imports overhead
function TreatmentForm({ treatmentName }) {
  return (
    <form style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
      <input type="text" placeholder="Patient Name*" required style={inputStyle} />
      <input type="tel" placeholder="Mobile Number*" maxLength="10" required style={inputStyle} />
      <input type="text" value={treatmentName} readOnly style={{ ...inputStyle, backgroundColor: '#FAFAFA', color: '#666' }} />
      <Button variant="primary" size="md" style={{ width: '100%', marginTop: '0.5rem' }}>
        Confirm Free Booking
      </Button>
    </form>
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
