'use client';

import styles from './Header.module.css';
import { ShareIcon, HeartIcon } from '../shared/Icons';

export default function Header({ title, location, isWishlisted, onToggleWishlist }) {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: title,
        url: window.location.href,
      });
    }
  };

  return (
    <header className={styles.header}>
      <div className={styles.titleRow}>
        <h1 className={styles.title}>{title}</h1>
        <div className={styles.actions}>
          <button
            className={styles.actionBtn}
            onClick={handleShare}
            aria-label="Share this listing"
          >
            <ShareIcon size={16} />
            Share
          </button>
          <button
            className={styles.actionBtn}
            onClick={onToggleWishlist}
            aria-label={isWishlisted ? "Remove from wishlist" : "Save this listing"}
          >
            <HeartIcon size={16} filled={isWishlisted} />
            {isWishlisted ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>
      <div className={styles.metaRow}>
        <a href="#location" className={styles.metaLink}>
          {location.city}, {location.state}, {location.country}
        </a>
      </div>
    </header>
  );
}
