import React from 'react';
import { motion } from 'framer-motion';
import styles from './Features.module.css';

const FeatureSection = ({ titleNode, subtext, imageSrc, reversed }) => {
  return (
    <section className={`${styles.featureSection} ${reversed ? styles.reversed : ''}`}>
      <div className={`container ${styles.featureContainer}`}>
        
        <motion.div 
          className={styles.content}
          initial={{ opacity: 0, x: reversed ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className={`${styles.heading} text-display`}>
            {titleNode}
          </h2>
          <p className={`${styles.subtext} text-body`}>
            {subtext}
          </p>
          <a href="#readmore" className={`${styles.readMore} text-body`}>
            Read more <span className={styles.longArrow}></span>
          </a>
        </motion.div>

        <motion.div 
          className={styles.imageContainer}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          {/* Decorative shapes behind image */}
          {!reversed && <motion.div animate={{ rotate: [15, 375] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className={styles.redSquare}></motion.div>}
          
          <div className={styles.imageMask}>
            <img src={imageSrc} alt="Feature visual" className={styles.image} />
          </div>
          
          {/* Decorative lines connected to image */}
          {!reversed && (
            <>
              <svg className={styles.rightCurve} viewBox="0 0 200 300" fill="none">
                <path d="M0,0 C100,50 200,150 150,300" stroke="#FF7171" strokeWidth="3" fill="none" />
              </svg>
              <svg className={styles.leftCurve} viewBox="0 0 300 300" fill="none">
                <path d="M300,0 C200,100 100,200 0,300" stroke="#FF7171" strokeWidth="3" fill="none" />
              </svg>
            </>
          )}
        </motion.div>
        
      </div>
      {!reversed && <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className={styles.bottomTriangle}></motion.div>}
    </section>
  );
};

const Features = () => {
  return (
    <div id="studio" className={styles.featuresWrapper}>
      
      {/* Pink glow blob in the background */}
      <div className={styles.pinkGlow}></div>

      <FeatureSection 
        titleNode={<><span className="underlineYellow">Tomorrow</span> should <br className="desktopBr"/>be better than <span className="highlightGreen">today</span></>}
        subtext={<>We are a team of strategists, designers communicators, researchers. <br className="desktopBr"/>Togeather, we belive that progress only happens when you refuse <br className="desktopBr"/>to play things safe.</>}
        imageSrc="/images/avatar_2.png" 
        reversed={false}
      />
      
      {/* Removed the old generic connecting line */}

      <FeatureSection 
        titleNode={<><span className="highlightGreen">See</span> how we can <br className="desktopBr"/>help you <span className="underlineYellow">progress</span></>}
        subtext={<>We add a layer of fearless insights and action that allows change <br className="desktopBr"/>makers to accelerate their progress in areas such as brand, design <br className="desktopBr"/>digital, comms and social research.</>}
        imageSrc="/images/avatar_3.png" 
        reversed={true}
      />
    </div>
  );
};

export default Features;
