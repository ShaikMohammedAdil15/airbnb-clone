import styles from './ThingsToKnow.module.css';
import { ChevronRightIcon } from '../shared/Icons';

export default function ThingsToKnow({ houseRules, safety, cancellationPolicy }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Things to know</h2>
      <div className={styles.grid}>
        {/* House Rules */}
        <div className={styles.column}>
          <h3 className={styles.columnTitle}>House rules</h3>
          <ul className={styles.itemList}>
            <li className={styles.item}>Check-in: {houseRules.checkIn}</li>
            <li className={styles.item}>Checkout: {houseRules.checkout}</li>
            <li className={styles.item}>{houseRules.maxGuests} guests maximum</li>
            {houseRules.rules.slice(0, 2).map((rule, i) => (
              <li key={i} className={styles.item}>{rule}</li>
            ))}
          </ul>
          <button className={styles.showMoreLink}>
            Show more <ChevronRightIcon size={12} />
          </button>
        </div>

        {/* Safety & Property */}
        <div className={styles.column}>
          <h3 className={styles.columnTitle}>Safety & property</h3>
          <ul className={styles.itemList}>
            {safety.map((item, i) => (
              <li key={i} className={styles.item}>{item}</li>
            ))}
          </ul>
          <button className={styles.showMoreLink}>
            Show more <ChevronRightIcon size={12} />
          </button>
        </div>

        {/* Cancellation Policy */}
        <div className={styles.column}>
          <h3 className={styles.columnTitle}>Cancellation policy</h3>
          <ul className={styles.itemList}>
            <li className={styles.item}>{cancellationPolicy.type}</li>
            {cancellationPolicy.details.slice(0, 2).map((detail, i) => (
              <li key={i} className={styles.item}>{detail}</li>
            ))}
          </ul>
          <button className={styles.showMoreLink}>
            Show more <ChevronRightIcon size={12} />
          </button>
        </div>
      </div>
    </section>
  );
}
