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
            <motion.img animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }} src="/images/avatar_1.png" alt="Customer" className={`${styles.avatar} ${styles.avatar1}`} />
            <motion.img animate={{ y: [0, 10, 0] }} transition={{ duration: 4, repeat: Infinity }} src="/images/avatar_2.png" alt="Customer" className={`${styles.avatar} ${styles.avatar2}`} />
            <motion.img animate={{ y: [0, -8, 0] }} transition={{ duration: 2.5, repeat: Infinity }} src="/images/avatar_3.png" alt="Customer" className={`${styles.avatar} ${styles.avatar3}`} />
            <motion.img animate={{ y: [0, 12, 0] }} transition={{ duration: 5, repeat: Infinity }} src="/images/avatar_4.png" alt="Customer" className={`${styles.avatar} ${styles.avatar4}`} />
            <motion.img animate={{ y: [0, -15, 0] }} transition={{ duration: 3.5, repeat: Infinity }} src="/images/avatar_1.png" alt="Customer" className={`${styles.avatar} ${styles.avatar5}`} />
            <motion.img animate={{ y: [0, 8, 0] }} transition={{ duration: 4.5, repeat: Infinity }} src="/images/avatar_2.png" alt="Customer" className={`${styles.avatar} ${styles.avatar6}`} />
            <motion.img animate={{ y: [0, -5, 0] }} transition={{ duration: 6, repeat: Infinity }} src="/images/avatar_3.png" alt="Customer" className={`${styles.avatar} ${styles.avatar7}`} />
            <motion.img animate={{ y: [0, -12, 0] }} transition={{ duration: 5.5, repeat: Infinity }} src="/images/avatar_4.png" alt="Customer" className={`${styles.avatar} ${styles.avatar8}`} />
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
