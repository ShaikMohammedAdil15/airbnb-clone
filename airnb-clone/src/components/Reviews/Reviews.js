'use client';

import { useState } from 'react';
import styles from './Reviews.module.css';
import { StarIcon, ChevronRightIcon } from '../shared/Icons';

function ReviewCard({ review }) {
  const [expanded, setExpanded] = useState(false);
  const needsExpand = review.text.length > 200;

  return (
    <div className={styles.reviewCard}>
      <div className={styles.reviewHeader}>
        <div className={styles.reviewAvatar}>
          {review.author.charAt(0)}
        </div>
        <div className={styles.reviewAuthorInfo}>
          <div className={styles.reviewAuthor}>{review.author}</div>
          <div className={styles.reviewMeta}>{review.yearsOnAirbnb}</div>
        </div>
      </div>
      <div className={styles.reviewStars}>
        {[1, 2, 3, 4, 5].map((star) => (
          <StarIcon key={star} size={10} />
        ))}
      </div>
      <div className={styles.reviewDate}>{review.date}</div>
      <div className={`${styles.reviewText} ${expanded ? styles.reviewTextFull : ''}`}>
        {review.text}
      </div>
      {needsExpand && (
        <button
          className={styles.reviewShowMore}
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
        >
          {expanded ? 'Show less' : 'Show more'}
          <ChevronRightIcon size={12} />
        </button>
      )}
    </div>
  );
}

export default function Reviews({ rating, reviews }) {
  return (
    <section className={styles.section} id="reviews">
      {/* Overall rating */}
      <div className={styles.overallRating}>
        <span className={styles.ratingNumber}>{rating.overall}</span>
        <div className={styles.ratingMeta}>
          <div className={styles.ratingStars}>
            {[1, 2, 3, 4, 5].map((star) => (
              <StarIcon key={star} size={14} />
            ))}
          </div>
          <span className={styles.ratingLabel}>Guest favorite</span>
        </div>
      </div>

      {/* Category breakdown */}
      <div className={styles.categories}>
        {rating.categories.map((category, index) => (
          <div key={index} className={styles.categoryItem}>
            <span className={styles.categoryName}>{category.name}</span>
            <div className={styles.categoryScoreRow}>
              <span className={styles.categoryScore}>{category.score}</span>
              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{ width: `${(category.score / 5) * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Review cards */}
      <div className={styles.reviewsGrid}>
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>

      <button className={styles.showAllReviewsBtn}>
        Show all {rating.totalReviews} reviews
      </button>
    </section>
  );
}
