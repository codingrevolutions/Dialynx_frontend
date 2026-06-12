import Card from '../ui/Card.jsx';
import StarRating from '../ui/StarRating.jsx';
import styles from './TestimonialsCarousel.module.css';

export default function TestimonialsCarousel() {
  const reviews = [
    {
      name: 'Ramesh Kumar',
      treatment: 'Laser Piles Treatment',
      comment: 'Superb service by DIALYNX. The laser piles treatment was done in Apollo Spectra. I went home the next day and didn’t feel any pain during recovery. Very helpful care coordinator.',
      rating: 5,
    },
    {
      name: 'Sneha Reddy',
      treatment: 'Kidney Stones RIRS',
      comment: 'Dr. Amit Sharma is a very calm and experienced doctor. My 12mm kidney stone was treated via RIRS laser. Fully cashless and insurance was handled by the coordinator.',
      rating: 5,
    },
    {
      name: 'Karan Malhotra',
      treatment: 'Cataract Eye Surgery',
      comment: 'Cataract surgery for my grandmother was done with absolute perfection. Dr. Priya Nair explained everything details. Recovered within 2 days. Highly recommended!',
      rating: 5,
    },
  ];

  return (
    <section className="section section-muted">
      <div className="container">
        <div className={styles.sectionHeader}>
          <h2>What Our Patients Say</h2>
          <p className="text-muted">Over 10,000+ happy patients treated with modern, cashless operations.</p>
        </div>

        <div className={styles.reviewsGrid}>
          {reviews.map((rev, index) => (
            <Card key={index} className={styles.reviewCard} hover={true}>
              <div className={styles.cardHeader}>
                <StarRating rating={rev.rating} showLabel={false} />
                <span className={styles.treatmentBadge}>{rev.treatment}</span>
              </div>
              <p className={styles.comment}>&ldquo;{rev.comment}&rdquo;</p>
              <div className={styles.authorSection}>
                <div className={styles.avatar}>
                  {rev.name.charAt(0)}
                </div>
                <div className={styles.meta}>
                  <span className={styles.authorName}>{rev.name}</span>
                  <span className={styles.verifiedText}>Verified Patient</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
