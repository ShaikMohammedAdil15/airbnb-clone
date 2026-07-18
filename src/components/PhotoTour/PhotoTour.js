'use client';

import { useEffect, useRef, useCallback } from 'react';
import styles from './PhotoTour.module.css';
import { ArrowLeftIcon, ShareIcon, HeartIcon } from '../shared/Icons';

export default function PhotoTour({ photos, onClose, onPhotoClick }) {
  const closeRef = useRef(null);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    document.body.classList.add('modal-open');
    closeRef.current?.focus();
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label="Photo tour"
    >
      {/* Header */}
      <div className={styles.header}>
        <button
          className={styles.closeBtn}
          onClick={onClose}
          ref={closeRef}
          aria-label="Close photo tour"
        >
          <ArrowLeftIcon size={16} />
        </button>
        <div className={styles.actions}>
          <button className={styles.actionBtn} aria-label="Share">
            <ShareIcon size={16} />
            Share
          </button>
          <button className={styles.actionBtn} aria-label="Save">
            <HeartIcon size={16} />
            Save
          </button>
        </div>
      </div>

      {/* Photo Gallery */}
      <div className={styles.gallery}>
        {photos.map((photo, index) => (
          <div key={photo.id}>
            <div
              className={styles.photoItem}
              onClick={() => onPhotoClick(index)}
              role="button"
              tabIndex={0}
              aria-label={`View ${photo.alt}`}
              onKeyDown={(e) => e.key === 'Enter' && onPhotoClick(index)}
            >
              <img
                className={styles.photoImage}
                src={photo.url}
                alt={photo.alt}
                loading={index < 3 ? 'eager' : 'lazy'}
              />
              <div className={styles.photoOverlay} />
            </div>
            {photo.caption && (
              <div className={styles.photoCaption}>{photo.caption}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
