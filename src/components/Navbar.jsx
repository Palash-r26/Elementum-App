import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        <div className={`${styles.logo} text-display`}>
          Elementum
        </div>
        
        {/* Desktop Links */}
        <ul className={`${styles.navLinks} text-body`}>
          <li><a href="#home" className={styles.active}>Home</a></li>
          <li><a href="#studio">Studio</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Contact</a></li>
          <li><a href="#faqs">FAQ's</a></li>
        </ul>

        {/* Mobile Menu Button */}
        <button className={styles.menuBtn} onClick={toggleMenu} aria-label="Menu">
          <span className={`${styles.menuLine} ${isOpen ? styles.open : ''}`}></span>
          <span className={`${styles.menuLine} ${isOpen ? styles.open : ''}`}></span>
        </button>
      </div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className={styles.mobileSidebar}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
          >
            <ul className={`${styles.mobileLinks} text-body`}>
              <li><a href="#home" onClick={closeMenu}>Home</a></li>
              <li><a href="#studio" onClick={closeMenu}>Studio</a></li>
              <li><a href="#services" onClick={closeMenu}>Services</a></li>
              <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
              <li><a href="#faqs" onClick={closeMenu}>FAQ's</a></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
