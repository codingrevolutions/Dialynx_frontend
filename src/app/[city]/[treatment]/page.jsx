import { api } from '../../../lib/api.js';
import JsonLd from '../../../components/seo/JsonLd.jsx';
import StarRating from '../../../components/ui/StarRating.jsx';
import Card from '../../../components/ui/Card.jsx';
import Button from '../../../components/ui/Button.jsx';
import Badge from '../../../components/ui/Badge.jsx';
import Link from 'next/link';
import Image from 'next/image';
import styles from './CityTreatment.module.css';

// Dynamic SEO Metadata for Local SEO
export async function generateMetadata({ params }) {
  const { city: citySlug, treatment: treatmentSlug } = params;
  try {
    const cityRes = await api.getCityBySlug(citySlug);
    const treatRes = await api.getTreatmentBySlug(treatmentSlug);
    const city = cityRes.data;
    const t = treatRes.data;
    
    const pageTitle = `${t.name} in ${city.name} | Advanced Laser Surgery - DIALYNX`;
    const pageDesc = `Looking for ${t.name.toLowerCase()} in ${city.name}? Consult with DIALYNX specialist surgeons at modern partner hospitals. Cashless options & free cab service.`;

    return {
      title: pageTitle,
      description: pageDesc,
      alternates: {
        canonical: `/${citySlug}/${treatmentSlug}`,
      },
    };
  } catch (err) {
    return {
      title: 'Local Surgical Treatment | DIALYNX',
    };
  }
}

export default async function CityTreatmentDetail({ params }) {
  const { city: citySlug, treatment: treatmentSlug } = params;
  
  let city;
  let treatment;
  let doctors = [];

  try {
    const cityRes = await api.getCityBySlug(citySlug);
    const treatRes = await api.getTreatmentBySlug(treatmentSlug);
    
    city = cityRes.data;
    treatment = treatRes.data;

    // Fetch doctors matching both this city and treatment
    const docsRes = await api.getDoctors({
      city: citySlug,
      treatment: treatmentSlug,
    });
    doctors = docsRes.data;
  } catch (err) {
    console.error('Failed to load local treatment page data:', err);
    return (
      <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
        <h2>Service Not Found</h2>
        <p className="text-muted" style={{ margin: '1rem 0 2rem' }}>We currently do not offer this procedure in the selected location.</p>
        <Link href="/">
          <Button variant="primary">Return Home</Button>
        </Link>
      </div>
    );
  }

  // Construct Local Business / Physician list Schema
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    'name': `${treatment.name} in ${city.name}`,
    'description': `Find top clinics and partner hospitals for ${treatment.name.toLowerCase()} in ${city.name} with certified surgeons.`,
    'about': {
      '@type': 'MedicalCondition',
      'name': treatment.name,
    }
  };

  return (
    <>
      <JsonLd schema={schema} />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={`container ${styles.grid}`}>
          <div>
            <span className={styles.localBadge}>LOCAL SURGICAL CARE &bull; {city.name.toUpperCase()}</span>
            <h1>{treatment.name} in {city.name}</h1>
            <p className={styles.lead}>
              Get treated by leading specialists in {city.name}. We offer advanced painless surgeries, 
              complete insurance approvals, and free diagnostic booking support.
            </p>
            
            <div className={styles.badgesWrapper}>
              <Badge variant="success">24h Same-Day Discharge</Badge>
              <Badge variant="info">Cashless Insurance approved</Badge>
              <Badge variant="warning">Free Pickup & Drop cab</Badge>
            </div>
          </div>

          <div className={styles.formWrapper}>
            <Card className={styles.formCard} hover={false}>
              <h3>Get Free Callback in {city.name}</h3>
              <p className="text-muted">Fill out the form and our local medical coordinator will call you back shortly.</p>
              
              <form style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1.25rem' }}>
                <input type="text" placeholder="Patient Name*" required style={inputStyle} />
                <input type="tel" placeholder="Mobile Number*" maxLength="10" required style={inputStyle} />
                <input type="text" value={`${treatment.name} (${city.name})`} readOnly style={{ ...inputStyle, backgroundColor: '#FAFAFA', color: '#666' }} />
                <Button variant="primary" size="md" style={{ width: '100%', marginTop: '0.5rem' }}>
                  Request Callback
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Local Doctors list */}
      <section className="section">
        <div className="container">
          <h2 className={styles.sectionTitle}>Specialist Surgeons in {city.name}</h2>
          <p className={`${styles.sectionSubtitle} text-muted`}>
            Showing certified surgeons performing {treatment.name.toLowerCase()} in {city.name}.
          </p>

          {doctors.length > 0 ? (
            <div className="grid-cols-3" style={{ marginTop: '3rem' }}>
              {doctors.map((doc) => (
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
                      <span className={doc.docStatVal}>{doc.experienceYears}+ Years</span>
                    </div>
                    <div>
                      <span className={styles.docStatLbl}>Hospital</span>
                      <span className={styles.docStatVal}>{doc.hospital || 'Partner Hospital'}</span>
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
                      <Button variant="primary" size="sm" style={{ width: '100%' }}>Book Appointment</Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className={styles.noDoctors}>
              <h4>No surgeons found at this location</h4>
              <p className="text-muted">Please contact our helpline directly, or select a nearby city for booking.</p>
            </div>
          )}
        </div>
      </section>

      {/* Localized Details Section */}
      <section className="section section-muted">
        <div className={`container ${styles.narrowContainer}`}>
          <h2>About the Surgery in {city.name}</h2>
          <p className={styles.aboutText}>{treatment.overview}</p>
          
          <h3 style={{ marginTop: '2rem', marginBottom: '1rem', fontSize: '1.25rem' }}>How DIALYNX assists you in {city.name}:</h3>
          <ul className={styles.assistList}>
            <li>
              <strong>Accredited Hospital Network:</strong> We partner with top-rated multi-specialty hospitals in {city.name} to ensure premium healthcare standards.
            </li>
            <li>
              <strong>Painless Laser Surgery:</strong> High-end technology translates to sub-24h discharge and negligible post-surgery recovery intervals.
            </li>
            <li>
              <strong>End-to-End Insurance Support:</strong> Your local care coordinator coordinates directly with insurance desks for seamless cashless claims.
            </li>
          </ul>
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
