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
        <svg className={styles.leftLines} viewBox="0 0 200 600" fill="none">
          <path d="M-50,150 C80,150 150,250 50,350 C-50,450 50,550 -50,650" stroke="#FF7171" strokeWidth="6" fill="none" />
        </svg>

        {/* Faint Bottom Glow */}
        <div className={styles.bottomGlow}></div>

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
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.img variants={avatarVariants} src="/images/avatar_1.png" alt="Team member" className={`${styles.avatar} ${styles.avatar1}`} />
          <motion.img variants={avatarVariants} src="/images/avatar_2.png" alt="Team member" className={`${styles.avatar} ${styles.avatar2}`} />
          <motion.img variants={avatarVariants} src="/images/avatar_3.png" alt="Team member" className={`${styles.avatar} ${styles.avatar3}`} />
          <motion.img variants={avatarVariants} src="/images/avatar_4.png" alt="Team member" className={`${styles.avatar} ${styles.avatar4}`} />
          <motion.img variants={avatarVariants} src="/images/avatar_1.png" alt="Team member" className={`${styles.avatar} ${styles.avatar5}`} />
          <motion.img variants={avatarVariants} src="/images/avatar_2.png" alt="Team member" className={`${styles.avatar} ${styles.avatar6}`} />
          <motion.img variants={avatarVariants} src="/images/avatar_3.png" alt="Team member" className={`${styles.avatar} ${styles.avatar7}`} />
          <motion.img variants={avatarVariants} src="/images/avatar_4.png" alt="Team member" className={`${styles.avatar} ${styles.avatar8}`} />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
