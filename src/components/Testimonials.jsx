import React from 'react';
import { motion } from 'framer-motion';
import styles from './Testimonials.module.css';

const Testimonials = () => {
  return (
    <section className={styles.testimonialsSection}>
      <div className={`container ${styles.testimonialsContainer}`}>
        
        <motion.h2 
          className={`${styles.heading} text-display`}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="highlightGreen">What</span> our customer<br/>says <span className="underlineYellow">About Us</span>
        </motion.h2>

        <div className={styles.quoteWrapper}>
          
          <motion.div 
            className={styles.avatars}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <motion.img src="/images/Ellipse 263.png" alt="Avatar 1" className={`${styles.avatar} ${styles.avatar1}`} 
              animate={{ y: [0, 10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0 }} />
            <motion.img src="/images/Ellipse 264.png" alt="Avatar 2" className={`${styles.avatar} ${styles.avatar2}`} 
              animate={{ y: [0, -15, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }} />
            <motion.img src="/images/Ellipse 265.png" alt="Avatar 3" className={`${styles.avatar} ${styles.avatar3}`} 
              animate={{ y: [0, 12, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }} />
            <motion.img src="/images/Ellipse 266.png" alt="Avatar 4" className={`${styles.avatar} ${styles.avatar4}`} 
              animate={{ y: [0, -10, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }} />
            <motion.img src="/images/Ellipse 267.png" alt="Avatar 5" className={`${styles.avatar} ${styles.avatar5}`} 
              animate={{ y: [0, 15, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }} />
            <motion.img src="/images/Ellipse 268.png" alt="Avatar 6" className={`${styles.avatar} ${styles.avatar6}`} 
              animate={{ y: [0, -12, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }} />
            <motion.img src="/images/Ellipse 269.png" alt="Avatar 7" className={`${styles.avatar} ${styles.avatar7}`} 
              animate={{ y: [0, 18, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.4 }} />
            <motion.img src="/images/Ellipse 270.png" alt="Avatar 8" className={`${styles.avatar} ${styles.avatar8}`} 
              animate={{ y: [0, -20, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.1 }} />
          </motion.div>

          <motion.div 
            className={styles.quoteBox}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
          >
            <div className={styles.quoteMarksTop}>“</div>
            <p className={`${styles.quoteText} text-body`}>
              Elementum  delivered the site with inthe timeline <br className="desktopBr"/>
              as they requested. Inthe end, the client found a 50% <br className="desktopBr"/>
              increase in traffic with in days since its launch. They <br className="desktopBr"/>
              also had an impressive ability to use technologies that <br className="desktopBr"/>
              the company hasn't used, which have also proved to <br className="desktopBr"/>
              be easy to use and reliable
            </p>
            <div className={styles.quoteMarksBottom}>”</div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
