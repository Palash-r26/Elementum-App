import React from 'react';
import styles from './Navbar.module.css';

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        <div className={`${styles.logo} text-display`}>
          Elementum
        </div>
        
        <ul className={`${styles.navLinks} text-body`}>
          <li><a href="#home" className={styles.active}>Home</a></li>
          <li><a href="#studio">Studio</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Contact</a></li>
          <li><a href="#faqs">FAQ's</a></li>
        </ul>

        <button className={styles.menuBtn} aria-label="Menu">
          <span className={styles.menuLine}></span>
          <span className={styles.menuLine}></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
