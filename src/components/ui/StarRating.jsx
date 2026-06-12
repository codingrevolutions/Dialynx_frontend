import styles from './StarRating.module.css';

export default function StarRating({
  rating = 0,
  max = 5,
  size = 16,
  showLabel = true,
  reviewsCount,
}) {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  for (let i = 1; i <= max; i++) {
    if (i <= fullStars) {
      // Full star
      stars.push(
        <svg key={i} className={styles.star} width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
        </svg>
      );
    } else if (i === fullStars + 1 && hasHalfStar) {
      // Half star
      stars.push(
        <svg key={i} className={styles.star} width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03zM12 15.4V6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28z"/>
        </svg>
      );
    } else {
      // Empty star
      stars.push(
        <svg key={i} className={`${styles.star} ${styles.empty}`} width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28z"/>
        </svg>
      );
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.starsWrapper}>{stars}</div>
      {showLabel ? (
        <span className={styles.label}>
          {rating.toFixed(1)}
          {reviewsCount !== undefined ? ` (${reviewsCount} reviews)` : ''}
        </span>
      ) : null}
    </div>
  );
}
