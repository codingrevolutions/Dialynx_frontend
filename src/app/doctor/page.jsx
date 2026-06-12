import { api } from '../../lib/api.js';
import Card from '../../components/ui/Card.jsx';
import Button from '../../components/ui/Button.jsx';
import StarRating from '../../components/ui/StarRating.jsx';
import Link from 'next/link';
import Image from 'next/image';
import styles from './DoctorIndex.module.css';

export const metadata = {
  title: 'Consult Expert Surgeons Online | DIALYNX Doctors',
  description: 'Book consultations with certified medical specialists and general surgeons across India. Read patient reviews and check doctor experience.',
};

export default async function DoctorIndex({ searchParams }) {
  const currentCity = searchParams?.city || '';
  const currentSpec = searchParams?.specialization || '';

  let doctors = [];
  let cities = [];
  
  // Available specialization categories
  const specializations = [
    'General & Laparoscopic Surgeon',
    'Urologist & Andrologist',
    'Ophthalmic Surgeon',
  ];

  try {
    const doctorsRes = await api.getDoctors({
      city: currentCity,
      specialization: currentSpec,
    });
    const citiesRes = await api.getCities();
    
    doctors = doctorsRes.data;
    cities = citiesRes.data;
  } catch (err) {
    console.error('Failed to load doctor directory data:', err);
  }

  return (
    <div className={`container ${styles.section}`}>
      <div className={styles.header}>
        <h1>Find Expert Surgeons & Specialists</h1>
        <p className="text-muted">DIALYNX has verified physicians and certified medical specialists ready to consult.</p>
      </div>

      {/* Filter layout */}
      <div className={styles.filtersWrapper}>
        {/* City Filter */}
        <div className={styles.filterGroup}>
          <span className={styles.filterLabel}>Filter by City:</span>
          <div className={styles.buttonsRow}>
            <Link href={`/doctor?specialization=${currentSpec}`}>
              <span className={`${styles.btn} ${!currentCity ? styles.active : ''}`}>All Cities</span>
            </Link>
            {cities.map((city) => (
              <Link key={city.id} href={`/doctor?city=${city.slug}&specialization=${currentSpec}`}>
                <span className={`${styles.btn} ${currentCity === city.slug ? styles.active : ''}`}>
                  {city.name}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Specialization Filter */}
        <div className={styles.filterGroup}>
          <span className={styles.filterLabel}>Specialization:</span>
          <div className={styles.buttonsRow}>
            <Link href={`/doctor?city=${currentCity}`}>
              <span className={`${styles.btn} ${!currentSpec ? styles.active : ''}`}>All Specialities</span>
            </Link>
            {specializations.map((spec) => (
              <Link key={spec} href={`/doctor?city=${currentCity}&specialization=${spec}`}>
                <span className={`${styles.btn} ${currentSpec === spec ? styles.active : ''}`}>
                  {spec.split(' ')[0]} {/* Shorten name for tag */}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Doctor listing */}
      {doctors.length > 0 ? (
        <div className="grid-cols-3">
          {doctors.map((doc) => (
            <Card key={doc.id} className={styles.doctorCard} hover={true}>
              <div className={styles.profileSection}>
                {doc.photo ? (
                  <Image src={doc.photo} alt={doc.name} className={styles.doctorPhoto} width={72} height={72} />
                ) : (
                  <div className={styles.photoPlaceholder}>MD</div>
                )}
                <div>
                  <h3>{doc.name}</h3>
                  <span className={styles.specializationLabel}>{doc.specialization}</span>
                  <span className={styles.qualification}>{doc.qualification}</span>
                </div>
              </div>

              <div className={styles.infoSection}>
                <div className={styles.infoRow}>
                  <span className={styles.infoLbl}>Experience</span>
                  <span className={styles.infoVal}>{doc.experienceYears} Years</span>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLbl}>Location</span>
                  <span className={styles.infoVal}>{doc.city?.name || 'Local'}</span>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLbl}>Consultation Fee</span>
                  <span className={styles.infoVal}>₹{doc.consultationFee || 'Free'}</span>
                </div>
              </div>

              <div className={styles.ratingBox}>
                <StarRating rating={doc.rating} reviewsCount={doc.reviewsCount} />
              </div>

              <div className={styles.cardActions}>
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
      ) : (
        <div className={styles.noResults}>
          <h3>No specialists found</h3>
          <p className="text-muted">We currently don&apos;t have surgeons listed matching these exact filters.</p>
        </div>
      )}
    </div>
  );
}
