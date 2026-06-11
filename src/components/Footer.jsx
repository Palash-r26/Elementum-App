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
            <div className={styles.arrowsWrapper}>
              <svg viewBox="0 0 178 123" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.leftArrow1}>
                <motion.path 
                  d="M12.5435 122.809C13.2662 123.214 14.1804 122.956 14.5854 122.233L21.1855 110.457C21.5905 109.734 21.333 108.82 20.6103 108.415C19.8876 108.01 18.9735 108.267 18.5684 108.99L12.7017 119.458L2.23359 113.591C1.51092 113.186 0.596747 113.444 0.191733 114.167C-0.213281 114.889 0.0442324 115.803 0.766905 116.208L12.5435 122.809ZM13.2769 121.5L14.7207 121.093C13.2467 115.861 14.7418 106.161 25.4135 94.9465C36.0671 83.7509 55.7637 71.1882 90.2238 60.4319L89.7769 59L89.3299 57.5681C54.59 68.4118 34.37 81.1824 23.2402 92.8785C12.1286 104.555 9.97373 115.306 11.8331 121.907L13.2769 121.5ZM89.7769 59L90.2238 60.4319C124.946 49.5938 146.763 37.4335 159.932 26.5565C173.03 15.7387 177.777 6.00587 177.777 1.64509e-05L176.277 0L174.777 -1.64509e-05C174.777 4.6608 170.874 13.628 158.022 24.2435C145.241 34.7998 123.808 46.8062 89.3299 57.5681L89.7769 59Z" 
                  fill="#FF6D6D"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  animate={{ y: [0, -4, 0], x: [0, 3, 0] }}
                  transition={{
                    opacity: { duration: 0.6 },
                    scale: { duration: 0.6 },
                    y: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' },
                    x: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' }
                  }}
                />
              </svg>
              <svg viewBox="0 0 178 123" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.leftArrow2}>
                <motion.path 
                  d="M12.5435 122.809C13.2662 123.214 14.1804 122.956 14.5854 122.233L21.1855 110.457C21.5905 109.734 21.333 108.82 20.6103 108.415C19.8876 108.01 18.9735 108.267 18.5684 108.99L12.7017 119.458L2.23359 113.591C1.51092 113.186 0.596747 113.444 0.191733 114.167C-0.213281 114.889 0.0442324 115.803 0.766905 116.208L12.5435 122.809ZM13.2769 121.5L14.7207 121.093C13.2467 115.861 14.7418 106.161 25.4135 94.9465C36.0671 83.7509 55.7637 71.1882 90.2238 60.4319L89.7769 59L89.3299 57.5681C54.59 68.4118 34.37 81.1824 23.2402 92.8785C12.1286 104.555 9.97373 115.306 11.8331 121.907L13.2769 121.5ZM89.7769 59L90.2238 60.4319C124.946 49.5938 146.763 37.4335 159.932 26.5565C173.03 15.7387 177.777 6.00587 177.777 1.64509e-05L176.277 0L174.777 -1.64509e-05C174.777 4.6608 170.874 13.628 158.022 24.2435C145.241 34.7998 123.808 46.8062 89.3299 57.5681L89.7769 59Z" 
                  fill="#FF6D6D"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  animate={{ y: [0, -4, 0], x: [0, 3, 0] }}
                  transition={{
                    opacity: { duration: 0.6 },
                    scale: { duration: 0.6 },
                    y: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' },
                    x: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' },
                    delay: 0.2
                  }}
                />
              </svg>
            </div>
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
          <div className={styles.blobPurple}></div>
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
