import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.columns}>
        <div className={styles.column}>
          <h3 className={styles.columnTitle}>Support</h3>
          <ul className={styles.linkList}>
            <li className={styles.linkItem}>Help Centre</li>
            <li className={styles.linkItem}>AirCover</li>
            <li className={styles.linkItem}>Anti-discrimination</li>
            <li className={styles.linkItem}>Disability support</li>
            <li className={styles.linkItem}>Cancellation options</li>
            <li className={styles.linkItem}>Report neighbourhood concern</li>
          </ul>
        </div>
        <div className={styles.column}>
          <h3 className={styles.columnTitle}>Hosting</h3>
          <ul className={styles.linkList}>
            <li className={styles.linkItem}>Airbnb your home</li>
            <li className={styles.linkItem}>AirCover for Hosts</li>
            <li className={styles.linkItem}>Hosting resources</li>
            <li className={styles.linkItem}>Community forum</li>
            <li className={styles.linkItem}>Hosting responsibly</li>
            <li className={styles.linkItem}>Airbnb-friendly apartments</li>
          </ul>
        </div>
        <div className={styles.column}>
          <h3 className={styles.columnTitle}>Airbnb</h3>
          <ul className={styles.linkList}>
            <li className={styles.linkItem}>Newsroom</li>
            <li className={styles.linkItem}>New features</li>
            <li className={styles.linkItem}>Careers</li>
            <li className={styles.linkItem}>Investors</li>
            <li className={styles.linkItem}>Gift cards</li>
            <li className={styles.linkItem}>Airbnb.org emergency stays</li>
          </ul>
        </div>
      </div>
      <div className={styles.bottom}>
        <div className={styles.copyright}>
          &copy; 2024 Airbnb, Inc.
        </div>
        <div className={styles.bottomLinks}>
          <span className={styles.bottomLink}>Privacy</span>
          <span className={styles.bottomDot}>·</span>
          <span className={styles.bottomLink}>Terms</span>
          <span className={styles.bottomDot}>·</span>
          <span className={styles.bottomLink}>Sitemap</span>
        </div>
      </div>
    </footer>
  );
}
