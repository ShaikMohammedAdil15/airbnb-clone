'use client';

import styles from './PhotoGallery.module.css';
import { GridIcon } from '../shared/Icons';

export default function PhotoGallery({ photos, onShowAllPhotos, onPhotoClick }) {
  const displayPhotos = photos.slice(0, 5);

  return (
    <div className={styles.galleryContainer}>
      {/* Main large image */}
      <div
        className={styles.mainImage}
        onClick={() => onPhotoClick(0)}
        role="button"
        tabIndex={0}
        aria-label={`View photo: ${displayPhotos[0]?.alt}`}
        onKeyDown={(e) => e.key === 'Enter' && onPhotoClick(0)}
      >
        <div className={styles.imageOverlay} />
        <img
          src={displayPhotos[0]?.url}
          alt={displayPhotos[0]?.alt}
          loading="eager"
        />
      </div>

      {/* Four sub images */}
      {displayPhotos.slice(1).map((photo, index) => (
        <div
          key={photo.id}
          className={styles.subImage}
          onClick={() => onPhotoClick(index + 1)}
          role="button"
          tabIndex={0}
          aria-label={`View photo: ${photo.alt}`}
          onKeyDown={(e) => e.key === 'Enter' && onPhotoClick(index + 1)}
        >
          <div className={styles.imageOverlay} />
          <img
            src={photo.url}
            alt={photo.alt}
            loading={index < 2 ? 'eager' : 'lazy'}
          />
        </div>
      ))}

      {/* Show all photos button */}
      <button
        className={styles.showAllBtn}
        onClick={(e) => {
          e.stopPropagation();
          onShowAllPhotos();
        }}
        aria-label="Show all photos"
      >
        <GridIcon size={16} />
        Show all photos
      </button>
    </div>
  );
}
