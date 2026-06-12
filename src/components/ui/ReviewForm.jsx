'use client';

import { useState } from 'react';
import { api } from '../../lib/api.js';
import Button from './Button.jsx';
import styles from './ReviewForm.module.css';

export default function ReviewForm({ doctorId, treatmentId }) {
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }
    if (!comment.trim()) {
      setError('Please write a comment');
      return;
    }

    setLoading(true);
    setError('');
    try {
      await api.submitReview({
        patientName: name,
        rating,
        comment,
        doctorId: doctorId ? parseInt(doctorId, 10) : undefined,
        treatmentId: treatmentId ? parseInt(treatmentId, 10) : undefined,
      });
      setSuccess(true);
    } catch (err) {
      setError(err.message || 'Failed to submit review. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className={styles.successBox}>
        <div className={styles.checkIcon}>✓</div>
        <h4>Feedback Submitted!</h4>
        <p className="text-muted">Thank you for sharing your experience. Your review will appear on the site once approved by our care team.</p>
      </div>
    );
  }

  return (
    <div className={styles.formCard}>
      <h3>Share Your Treatment Experience</h3>
      <p className="text-muted">Help other patients make informed healthcare decisions. Your feedback is highly appreciated.</p>

      {error ? <div className={styles.errorAlert}>{error}</div> : null}

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label>Your Name*</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={loading}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label>Rating*</label>
          <div className={styles.starsWrapper}>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                className={styles.starButton}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                disabled={loading}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill={star <= (hoverRating || rating) ? 'var(--color-orange)' : 'none'}
                  stroke={star <= (hoverRating || rating) ? 'var(--color-orange)' : 'var(--color-border-dark)'}
                  strokeWidth="2"
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </button>
            ))}
            <span className={styles.ratingText}>
              {rating === 5 ? 'Excellent' : rating === 4 ? 'Very Good' : rating === 3 ? 'Good' : rating === 2 ? 'Fair' : 'Poor'}
            </span>
          </div>
        </div>

        <div className={styles.formGroup}>
          <label>Detailed Comment*</label>
          <textarea
            rows="4"
            placeholder="Write your review here. Mention details about the surgeon, hospital infrastructure, and laser recovery process..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            disabled={loading}
            required
          />
        </div>

        <Button type="submit" variant="primary" size="md" isLoading={loading}>
          Submit Patient Review
        </Button>
      </form>
    </div>
  );
}
