'use client';

import styles from './ReservationCard.module.css';
import { StarIcon, ChevronDownIcon } from '../shared/Icons';

export default function ReservationCard({ pricing, rating, onReserve }) {
  const nightlyTotal = pricing.perNight * pricing.nights;
  const total = nightlyTotal + pricing.cleaningFee + pricing.serviceFee;

  return (
    <aside className={styles.card} aria-label="Reservation details">
      {/* Price and rating */}
      <div className={styles.priceRow}>
        <span className={styles.price}>{pricing.currency}{pricing.perNight}</span>
        <span className={styles.priceUnit}>night</span>
        <div className={styles.ratingRow}>
          <span>
            <StarIcon size={12} />
            {rating.overall}
          </span>
          <span className={styles.dot}>·</span>
          <a href="#reviews" className={styles.reviewCount}>
            {rating.totalReviews} reviews
          </a>
        </div>
      </div>

      {/* Date picker */}
      <div className={styles.datePickerWrapper}>
        <div className={styles.dateRow}>
          <div className={styles.dateInput}>
            <label className={styles.dateLabel}>CHECK-IN</label>
            <span className={styles.dateValue}>11/14/2024</span>
          </div>
          <div className={styles.dateInput}>
            <label className={styles.dateLabel}>CHECKOUT</label>
            <span className={styles.dateValue}>11/19/2024</span>
          </div>
        </div>
        <div className={styles.guestRow}>
          <div>
            <label className={styles.guestLabel}>GUESTS</label>
            <span className={styles.guestValue}>1 guest</span>
          </div>
          <ChevronDownIcon size={16} className={styles.guestChevron} />
        </div>
      </div>

      {/* Reserve button */}
      <button 
        className={styles.reserveBtn} 
        aria-label="Reserve this listing"
        onClick={() => onReserve({
          checkIn: '2024-11-14',
          checkOut: '2024-11-19',
          guests: 1,
          pricePerNight: pricing.perNight,
          cleaningFee: pricing.cleaningFee,
          serviceFee: pricing.serviceFee,
          nights: pricing.nights
        })}
      >
        Reserve
      </button>
      <p className={styles.chargeNote}>You won&apos;t be charged yet</p>

      {/* Price breakdown */}
      <div className={styles.priceBreakdown}>
        <div className={styles.priceLineItem}>
          <span className={styles.priceLineLabel}>
            {pricing.currency}{pricing.perNight} x {pricing.nights} nights
          </span>
          <span className={styles.priceLineValue}>
            {pricing.currency}{nightlyTotal.toLocaleString()}
          </span>
        </div>
        <div className={styles.priceLineItem}>
          <span className={styles.priceLineLabel}>Cleaning fee</span>
          <span className={styles.priceLineValue}>
            {pricing.currency}{pricing.cleaningFee}
          </span>
        </div>
        <div className={styles.priceLineItem}>
          <span className={styles.priceLineLabel}>Airbnb service fee</span>
          <span className={styles.priceLineValue}>
            {pricing.currency}{pricing.serviceFee}
          </span>
        </div>
        <hr className={styles.totalDivider} />
        <div className={styles.totalRow}>
          <span>Total before taxes</span>
          <span>{pricing.currency}{total.toLocaleString()}</span>
        </div>
      </div>
    </aside>
  );
}
