import React from 'react';
import { motion } from 'framer-motion';
import styles from './Hero.module.css';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const avatarVariants = {
    hidden: { opacity: 0, scale: 0.5 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: "backOut" } }
  };

  return (
    <section id="home" className={styles.heroSection}>
      <div className={`container ${styles.heroContainer}`}>
        
        {/* Left Edge Decorations */}
        <svg className={styles.leftLines} viewBox="0 0 84 355" fill="none" style={{ overflow: 'visible' }}>
          <motion.path 
            d="M3.99996 3.81927C36.9367 14.0704 103.271 45.1331 71.6979 87.3753C32.2314 140.178 4 121.61 4 157.005C4 192.4 57.006 192.4 57.006 267.833C57.006 328.179 15.427 351.389 4 350.809" 
            stroke="#0E0E0E" 
            strokeWidth="8" 
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
          />
          <motion.path 
            d="M-0.125563 3.81958C32.8912 14.0867 91.0122 45.1979 59.3623 87.5062C19.8 140.391 -8.5 121.794 -8.5 157.245C-8.5 192.696 44.6348 192.696 44.6348 268.246C44.6348 328.686 2.95478 362.393 -8.5 361.812" 
            stroke="#FF7171" 
            strokeWidth="8" 
            transform="translate(-25, 0)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: 'easeInOut', delay: 0.3 }}
          />
        </svg>

        <motion.div 
          className={styles.content}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 variants={itemVariants} className={`${styles.heading} text-display`}>
            The <span className="underlineYellow">thinkers</span> and <br className="desktopBr"/>
            doers were <span className="highlightPink">changing</span> <br className="desktopBr"/>
            the <span className="highlightGreen">status</span> Quo with
          </motion.h1>
          <motion.p variants={itemVariants} className={`${styles.subtext} text-body`}>
            We are a team of strategists, designers communicators, researchers. Togeather, <br className="desktopBr"/>
            we belive that progress only hghappens when you refuse to play things safe.
          </motion.p>
        </motion.div>

        {/* Floating Avatars Below Text */}
        <motion.div 
          className={styles.avatars}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          {/* We use 8 distinct avatars for the Hero section */}
          <motion.img src="/images/Ellipse 255.png" alt="Avatar 1" className={`${styles.avatar} ${styles.avatar1}`} 
            animate={{ y: [0, -15, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0 }} />
          <motion.img src="/images/Ellipse 256.png" alt="Avatar 2" className={`${styles.avatar} ${styles.avatar2}`} 
            animate={{ y: [0, -20, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }} />
          <motion.img src="/images/Ellipse 257.png" alt="Avatar 3" className={`${styles.avatar} ${styles.avatar3}`} 
            animate={{ y: [0, -10, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }} />
          <motion.img src="/images/Ellipse 258.png" alt="Avatar 4" className={`${styles.avatar} ${styles.avatar4}`} 
            animate={{ y: [0, -25, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.2 }} />
          <motion.img src="/images/Ellipse 259.png" alt="Avatar 5" className={`${styles.avatar} ${styles.avatar5}`} 
            animate={{ y: [0, -15, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }} />
          <motion.img src="/images/Ellipse 260.png" alt="Avatar 6" className={`${styles.avatar} ${styles.avatar6}`} 
            animate={{ y: [0, -12, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }} />
          <motion.img src="/images/Ellipse 261.png" alt="Avatar 7" className={`${styles.avatar} ${styles.avatar7}`} 
            animate={{ y: [0, -18, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }} />
          <motion.img src="/images/Ellipse 262.png" alt="Avatar 8" className={`${styles.avatar} ${styles.avatar8}`} 
            animate={{ y: [0, -22, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.1 }} />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
