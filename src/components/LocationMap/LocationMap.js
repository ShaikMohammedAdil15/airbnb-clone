import styles from './LocationMap.module.css';

export default function LocationMap({ location }) {
  return (
    <section className={styles.section} id="location">
      <h2 className={styles.title}>Where you&apos;ll be</h2>
      <div className={styles.mapContainer}>
        <div className={styles.mapPlaceholder}>
          <div className={styles.mapPin}>
            <div className={styles.mapPinInner} />
          </div>
        </div>
      </div>
      <div className={styles.locationCity}>
        {location.city}, {location.state}, {location.country}
      </div>
      <p className={styles.locationDescription}>
        {location.description}
      </p>
    </section>
  );
}
