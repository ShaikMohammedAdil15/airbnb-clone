'use client';

import styles from './Navbar.module.css';
import { SearchIcon, GlobeIcon, MenuIcon, UserIcon } from '../shared/Icons';

export default function Navbar() {
  return (
    <nav className={styles.navbar} aria-label="Main navigation">
      {/* Logo */}
      <a href="/" className={styles.logo} aria-label="Airbnb home">
        <svg
          width="30"
          height="32"
          viewBox="0 0 1000 1053.36"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M499.3 0C315.3 0 174 93.4 131.1 233.3c-29.7 96.3-14.9 199.2 36.8 278.1 18.4 28.1 41.9 54.8 69.9 79.7 20.7 18.5 44.3 36.3 70.2 52.8l131.5 84.5c17.6 11.3 31.8 20.4 42.3 27.2 10.5 6.8 18.5 11.7 23.9 14.7 5.4 3 8.3 4.5 8.3 4.5s2.9-1.5 8.3-4.5c5.4-3 13.5-7.9 23.9-14.7 10.5-6.8 24.7-15.9 42.3-27.2l131.5-84.5c25.9-16.6 49.5-34.4 70.2-52.8 28-24.9 51.5-51.5 69.9-79.7 51.7-78.9 66.5-181.8 36.8-278.1C823.6 93.4 683.3 0 499.3 0zm239.8 483.6c-14.1 21.6-33.1 42.1-56.3 61.3-16.8 13.8-36.2 27.6-57.5 41.2l-131.5 84.5c-15.8 10.1-28.5 18.3-38 24.3-9.4 6.1-16.2 10.2-20.3 12.6-4.1-2.4-10.9-6.5-20.3-12.6-9.4-6.1-22.2-14.2-38-24.3l-131.5-84.5c-21.3-13.6-40.7-27.5-57.5-41.2-23.2-19.2-42.2-39.7-56.3-61.3-40.4-61.6-51.8-141.4-28.8-216.1C137.4 151.5 253.5 74.5 499.3 74.5s361.9 77 396.2 193c23 74.7 11.6 154.5-28.8 216.1l-127.6.0z" />
        </svg>
        <span className={styles.logoText}>airbnb</span>
      </a>

      {/* Search Bar */}
      <div className={styles.searchBar}>
        <button className={styles.searchBtn}>Anywhere</button>
        <button className={styles.searchBtn}>Any week</button>
        <button className={`${styles.searchBtn} ${styles.searchBtnLight}`}>
          Add guests
        </button>
        <div className={styles.searchIcon}>
          <SearchIcon size={12} />
        </div>
      </div>

      {/* Right Section */}
      <div className={styles.rightSection}>
        <button className={styles.airbnbHomeBtn}>Airbnb your home</button>
        <button className={styles.globeBtn} aria-label="Choose language">
          <GlobeIcon size={16} />
        </button>
        <button className={styles.userMenu} aria-label="User menu">
          <MenuIcon size={16} />
          <div className={styles.userAvatar}>
            <UserIcon size={16} />
          </div>
        </button>
      </div>
    </nav>
  );
}
