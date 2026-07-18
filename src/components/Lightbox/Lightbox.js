'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import styles from './Lightbox.module.css';
import { CloseIcon, ChevronLeftIcon, ChevronRightIcon, ShareIcon, HeartIcon } from '../shared/Icons';

export default function Lightbox({ photos, initialIndex = 0, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [imageKey, setImageKey] = useState(0);
  const closeRef = useRef(null);
  const overlayRef = useRef(null);

  const currentPhoto = photos[currentIndex];
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < photos.length - 1;

  const goToPrev = useCallback(() => {
    if (hasPrev) {
      setCurrentIndex(prev => prev - 1);
      setImageKey(prev => prev + 1);
    }
  }, [hasPrev]);

  const goToNext = useCallback(() => {
    if (hasNext) {
      setCurrentIndex(prev => prev + 1);
      setImageKey(prev => prev + 1);
    }
  }, [hasNext]);

  const handleKeyDown = useCallback((e) => {
    switch (e.key) {
      case 'Escape':
        onClose();
        break;
      case 'ArrowLeft':
        e.preventDefault();
        goToPrev();
        break;
      case 'ArrowRight':
        e.preventDefault();
        goToNext();
        break;
    }
  }, [onClose, goToPrev, goToNext]);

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
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${currentIndex + 1} of ${photos.length}`}
    >
      {/* Header */}
      <div className={styles.header}>
        <button
          className={styles.closeBtn}
          onClick={onClose}
          ref={closeRef}
          aria-label="Close lightbox"
        >
          <CloseIcon size={16} />
        </button>
        <span className={styles.counter}>{currentIndex + 1} / {photos.length}</span>
        <div className={styles.actions}>
          <button className={styles.actionBtn} aria-label="Share">
            <ShareIcon size={14} />
            Share
          </button>
          <button className={styles.actionBtn} aria-label="Save">
            <HeartIcon size={14} />
            Save
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className={styles.content}>
        {/* Previous button */}
        <button
          className={`${styles.navBtn} ${styles.navPrev}`}
          onClick={goToPrev}
          disabled={!hasPrev}
          aria-label="Previous photo"
        >
          <ChevronLeftIcon size={16} />
        </button>

        {/* Image */}
        <div className={styles.imageContainer} key={imageKey}>
          <img
            className={styles.image}
            src={currentPhoto.url}
            alt={currentPhoto.alt}
            draggable={false}
          />
        </div>

        {/* Next button */}
        <button
          className={`${styles.navBtn} ${styles.navNext}`}
          onClick={goToNext}
          disabled={!hasNext}
          aria-label="Next photo"
        >
          <ChevronRightIcon size={16} />
        </button>
      </div>

      {/* Caption */}
      {currentPhoto.caption && (
        <div className={styles.caption}>{currentPhoto.caption}</div>
      )}
    </div>
  );
}
