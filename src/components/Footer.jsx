import React from 'react';
import { motion } from 'framer-motion';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={`container ${styles.footerContainer}`}>
        
        <motion.div 
          className={styles.newsletterSection}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
        >
          <div className={styles.headingWrapper}>
            <svg width="250" height="120" viewBox="0 0 250 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.squigglyLines}>
              {/* Left Arrow (pointing to 'u') */}
              <path d="M180,-20 C100,20 80,50 60,100" stroke="#FF7171" strokeWidth="2" fill="none" />
              <path d="M45,90 L60,100 L75,85" stroke="#FF7171" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              
              {/* Right Arrow (pointing to 'b') */}
              <path d="M240,-40 C160,0 140,40 110,100" stroke="#FF7171" strokeWidth="2" fill="none" />
              <path d="M95,90 L110,100 L125,85" stroke="#FF7171" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <h2 className={`${styles.heading} text-display`}>
              Subscribe to <br className="desktopBr"/>our newsletter
            </h2>
          </div>
          <p className={`${styles.subtext} text-body`}>
            To make your stay special and even more memorable
          </p>
          <div className={styles.buttonWrapper}>
            <motion.button 
              className={`${styles.subscribeBtn} text-body`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Subscribe Now
            </motion.button>
          </div>
          {/* Decorative Purple Blob */}
          <motion.div 
            className={styles.blobPurple}
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          ></motion.div>
        </motion.div>

        <hr className={styles.divider} />

        <motion.div 
          id="faqs"
          className={styles.linksSection}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className={styles.linkColumn}>
            <h4 className={`${styles.columnTitle} text-display`}>Company</h4>
            <ul className={`${styles.linkList} text-body`}>
              <li><a href="#home">Home</a></li>
              <li><a href="#studio">Studio</a></li>
              <li><a href="#services">Service</a></li>
              <li><a href="#contact">Blog</a></li>
            </ul>
          </div>

          <div className={styles.linkColumn}>
            <h4 className={`${styles.columnTitle} text-display`}>Terms & Policies</h4>
            <ul className={`${styles.linkList} text-body`}>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms & Conditions</a></li>
              <li><a href="#explore">Explore</a></li>
              <li><a href="#faqs">Accesibility</a></li>
            </ul>
          </div>

          <div className={styles.linkColumn}>
            <h4 className={`${styles.columnTitle} text-display`}>Follow Us</h4>
            <ul className={`${styles.linkList} text-body`}>
              <li><a href="#instagram">Instagram</a></li>
              <li><a href="#linkedin">LinkedIn</a></li>
              <li><a href="#youtube">Youtube</a></li>
              <li><a href="#twitter">Twitter</a></li>
            </ul>
          </div>

          <div className={styles.linkColumn}>
            <h4 className={`${styles.columnTitle} text-display`}>Terms & Policies</h4>
            <p className={`${styles.address} text-body`}>
              1498w Fluton ste, STE<br/>
              2D Chicgo, IL 63867.<br/><br/>
              (123) 456789000<br/><br/>
              info@elementum.com
            </p>
          </div>
        </motion.div>

        <div className={styles.bottomBar}>
          <p className="text-body">©2023 Elementum. All rights reserved</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
