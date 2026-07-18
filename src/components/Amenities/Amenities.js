'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import styles from './Amenities.module.css';
import { CloseIcon, WifiIcon, KitchenIcon, ParkingIcon, TvIcon, WasherIcon, AcIcon, HeatingIcon, WorkspaceIcon, HotTubIcon, FirePitIcon, GrillIcon, FireplaceIcon, PatioIcon, MountainViewIcon, GardenViewIcon, IronIcon, HangersIcon, HairDryerIcon, ShampooIcon, FirstAidIcon, SmokeDetectorIcon, CoDetectorIcon, FireExtinguisherIcon, BreakfastIcon, ExtraPillowsIcon, DryerIcon } from '../shared/Icons';

const iconMap = {
  wifi: WifiIcon,
  kitchen: KitchenIcon,
  parking: ParkingIcon,
  tv: TvIcon,
  washer: WasherIcon,
  ac: AcIcon,
  heating: HeatingIcon,
  workspace: WorkspaceIcon,
  hottub: HotTubIcon,
  firepit: FirePitIcon,
  grill: GrillIcon,
  fireplace: FireplaceIcon,
  patio: PatioIcon,
  mountainview: MountainViewIcon,
  gardenview: GardenViewIcon,
  iron: IronIcon,
  hangers: HangersIcon,
  hairdryer: HairDryerIcon,
  shampoo: ShampooIcon,
  firstaid: FirstAidIcon,
  smokedetector: SmokeDetectorIcon,
  codetector: CoDetectorIcon,
  fireextinguisher: FireExtinguisherIcon,
  breakfast: BreakfastIcon,
  extrapillows: ExtraPillowsIcon,
  dryer: DryerIcon,
};

export default function Amenities({ amenities }) {
  const [showModal, setShowModal] = useState(false);
  const modalRef = useRef(null);
  const closeBtnRef = useRef(null);

  const displayAmenities = amenities.slice(0, 10);

  // Group amenities by category for modal
  const grouped = amenities.reduce((acc, amenity) => {
    if (!acc[amenity.category]) acc[amenity.category] = [];
    acc[amenity.category].push(amenity);
    return acc;
  }, {});

  const handleClose = useCallback(() => {
    setShowModal(false);
    document.body.classList.remove('modal-open');
  }, []);

  const handleOpen = () => {
    setShowModal(true);
    document.body.classList.add('modal-open');
  };

  useEffect(() => {
    if (showModal) {
      closeBtnRef.current?.focus();
      const handleKey = (e) => {
        if (e.key === 'Escape') handleClose();
      };
      window.addEventListener('keydown', handleKey);
      return () => window.removeEventListener('keydown', handleKey);
    }
  }, [showModal, handleClose]);

  const renderIcon = (iconName) => {
    const IconComponent = iconMap[iconName];
    return IconComponent ? <IconComponent size={24} /> : null;
  };

  return (
    <section className={styles.section} id="amenities">
      <h2 className={styles.title}>What this place offers</h2>
      <div className={styles.grid}>
        {displayAmenities.map((amenity, index) => (
          <div key={index} className={styles.amenityItem}>
            <span className={styles.amenityIcon}>{renderIcon(amenity.icon)}</span>
            {amenity.name}
          </div>
        ))}
      </div>
      <button className={styles.showAllBtn} onClick={handleOpen}>
        Show all {amenities.length} amenities
      </button>

      {/* Modal */}
      {showModal && (
        <div
          className={styles.modalOverlay}
          onClick={(e) => e.target === e.currentTarget && handleClose()}
          role="dialog"
          aria-modal="true"
          aria-label="All amenities"
        >
          <div className={styles.modal} ref={modalRef}>
            <div className={styles.modalHeader}>
              <button
                className={styles.modalCloseBtn}
                onClick={handleClose}
                ref={closeBtnRef}
                aria-label="Close"
              >
                <CloseIcon size={16} />
              </button>
              <span className={styles.modalTitle}>What this place offers</span>
            </div>
            <div className={styles.modalBody}>
              {Object.entries(grouped).map(([category, items]) => (
                <div key={category} className={styles.modalCategory}>
                  <h3 className={styles.modalCategoryTitle}>{category}</h3>
                  {items.map((amenity, index) => (
                    <div key={index} className={styles.modalAmenityItem}>
                      <span className={styles.amenityIcon}>{renderIcon(amenity.icon)}</span>
                      {amenity.name}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
