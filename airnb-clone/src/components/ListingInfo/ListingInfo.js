'use client';

import { useState } from 'react';
import styles from './ListingInfo.module.css';
import { StarIcon, DoorIcon, SuperhostIcon, LocationPinIcon, CalendarIcon, BedIcon, ChevronRightIcon } from '../shared/Icons';

export default function ListingInfo({ listing }) {
  const [showFullDescription, setShowFullDescription] = useState(false);
  const { capacity, host, rating, highlights, description, sleepingArrangements } = listing;

  const getHighlightIcon = (iconName) => {
    const icons = {
      door: <DoorIcon size={24} />,
      superhost: <SuperhostIcon size={24} />,
      location: <LocationPinIcon size={24} />,
      calendar: <CalendarIcon size={24} />,
    };
    return icons[iconName] || <DoorIcon size={24} />;
  };

  return (
    <div className={styles.container}>
      {/* Property type and capacity */}
      <div className={styles.topRow}>
        <div className={styles.propertyInfo}>
          <h2 className={styles.propertyType}>{listing.type} hosted by {host.name}</h2>
          <p className={styles.capacity}>
            {capacity.guests} guests
            <span className={styles.capacityDot}> · </span>
            {capacity.bedrooms} bedrooms
            <span className={styles.capacityDot}> · </span>
            {capacity.beds} beds
            <span className={styles.capacityDot}> · </span>
            {capacity.baths} baths
          </p>
        </div>

        {/* Guest Favorite Badge */}
        <div className={styles.guestFavoriteBadge}>
          <span className={styles.badgeLabel}>Guest<br />favorite</span>
          <div className={styles.badgeRating}>
            <span className={styles.badgeRatingNumber}>{rating.overall}</span>
            <div className={styles.badgeStars}>
              {[1, 2, 3, 4, 5].map((star) => (
                <StarIcon key={star} size={10} />
              ))}
            </div>
          </div>
          <div className={styles.badgeDivider} />
          <div className={styles.badgeReviews}>
            <span className={styles.badgeReviewCount}>{rating.totalReviews}</span>
            <a href="#reviews" className={styles.badgeReviewLabel}>Reviews</a>
          </div>
        </div>
      </div>

      {/* Host Row */}
      <div className={styles.hostRow}>
        <div className={styles.hostAvatar} style={{ backgroundColor: '#ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', fontWeight: '600' }}>
          {host.name.charAt(0)}
        </div>
        <div className={styles.hostInfo}>
          <div className={styles.hostName}>Hosted by {host.name}</div>
          <div className={styles.hostMeta}>
            {host.isSuperhost ? 'Superhost' : 'Host'} · {host.yearsHosting} years hosting
          </div>
        </div>
      </div>

      {/* Highlights */}
      <div className={styles.highlights}>
        {highlights.map((highlight, index) => (
          <div key={index} className={styles.highlightItem}>
            <div className={styles.highlightIcon}>
              {getHighlightIcon(highlight.icon)}
            </div>
            <div className={styles.highlightContent}>
              <div className={styles.highlightTitle}>{highlight.title}</div>
              <div className={styles.highlightDesc}>{highlight.description}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Description */}
      <div className={styles.description}>
        <div className={`${styles.descriptionText} ${!showFullDescription ? styles.descriptionCollapsed : ''}`}>
          {showFullDescription
            ? `${description.summary}\n\nThe space\n${description.space}\n\nGuest access\n${description.guestAccess}\n\nOther things to note\n${description.otherThings}`
            : description.summary}
        </div>
        <button
          className={styles.showMoreBtn}
          onClick={() => setShowFullDescription(!showFullDescription)}
          aria-expanded={showFullDescription}
        >
          {showFullDescription ? 'Show less' : 'Show more'}
          <ChevronRightIcon size={12} />
        </button>
      </div>

      {/* Sleeping Arrangements */}
      <div className={styles.sleeping}>
        <h2 className={styles.sleepingTitle}>Where you&apos;ll sleep</h2>
        <div className={styles.sleepingGrid}>
          {sleepingArrangements.map((arrangement, index) => (
            <div key={index} className={styles.sleepingCard}>
              <BedIcon size={24} />
              <div className={styles.sleepingCardTitle}>{arrangement.room}</div>
              <div className={styles.sleepingCardBeds}>{arrangement.beds}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
