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
          
          {reversed && (
            <>
              <div className={styles.topLeftTriangle}></div>
              <div className={styles.bottomRightTriangle}></div>
            </>
          )}

          <div className={styles.imageMask}>
            <img src={imageSrc} alt="Feature visual" className={styles.image} />
          </div>

        </motion.div>
        
      </div>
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
        imageSrc="/images/feature2.png"
        reversed={false}
      />
      
      <svg className={styles.connectingLine} viewBox="0 0 1466.63 730.594" preserveAspectRatio="none" style={{ overflow: 'visible' }}>
        <filter id="filter0_d_372_77" x="0" y="0" width="1466.63" height="730.594" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix"/>
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
          <feOffset dy="16"/>
          <feGaussianBlur stdDeviation="6"/>
          <feComposite in2="hardAlpha" operator="out"/>
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_372_77"/>
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_372_77" result="shape"/>
        </filter>
        <path 
          d="M1452.36 114.502C1402.86 5.50253 1005.49 -79.5229 926.989 136.477C819.565 432.062 760.489 426.477 676.989 430.477C593.489 434.477 279.364 285.069 161.615 405.964C30.6149 540.464 146.604 724.208 12.4887 697.477" 
          stroke="#FF6D6D" 
          strokeWidth="5" 
          fill="none" 
          filter="url(#filter0_d_372_77)"
        />
      </svg>

      <FeatureSection 
        titleNode={<><span className="highlightGreen">See</span> how we can <br className="desktopBr"/>help you <span className="underlineYellow">progress</span></>}
        subtext={<>We add a layer of fearless insights and action that allows change <br className="desktopBr"/>makers to accelerate their progress in areas such as brand, design <br className="desktopBr"/>digital, comms and social research.</>}
        imageSrc="/images/feature1.png" 
        reversed={true}
      />
    </div>
  );
};

export default Features;
