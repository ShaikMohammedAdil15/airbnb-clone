import styles from './HostSection.module.css';
import { StarIcon, ShieldIcon, SuperhostIcon } from '../shared/Icons';

export default function HostSection({ host }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Meet your Host</h2>
      <div className={styles.card}>
        <div className={styles.profileCard}>
          <div className={styles.avatar}>
            {host.name.charAt(0)}
            {host.isSuperhost && (
              <span className={styles.superhostBadge}>
                <ShieldIcon size={12} />
              </span>
            )}
          </div>
          <div className={styles.hostName}>{host.name}</div>
          <div className={styles.hostRole}>{host.isSuperhost ? 'Superhost' : 'Host'}</div>
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.statValue}>{host.reviewCount}</span>
              <span className={styles.statLabel}>Reviews</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statValue}>{host.rating}</span>
              <span className={styles.statLabel}>Rating <StarIcon size={10} /></span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statValue}>{host.yearsHosting}</span>
              <span className={styles.statLabel}>Years hosting</span>
            </div>
          </div>
        </div>
        <div className={styles.info}>
          {host.isSuperhost && (
            <div className={styles.superhostInfo}>
              <SuperhostIcon size={16} />
              {host.name} is a Superhost
            </div>
          )}
          <p className={styles.infoText}>{host.description}</p>
          <button className={styles.contactBtn}>Message Host</button>
          <div className={styles.responseInfo}>
            Response rate: {host.responseRate}<br />
            Responds {host.responseTime}
          </div>
        </div>
      </div>
    </section>
  );
}
