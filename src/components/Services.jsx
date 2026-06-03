import React from 'react';
import { motion } from 'framer-motion';
import styles from './Services.module.css';

const Services = () => {
  const servicesList = [
    {
      id: 1,
      category: <>Office of multiple<br/>interest content</>,
      title: "Colaborative & partnership"
    },
    {
      id: 2,
      category: <>The hanger US Air force<br/>digital experimental</>,
      title: "We talk about our weight"
    },
    {
      id: 3,
      category: <>Delta faucet content,<br/>social, digital</>,
      title: "Piloting digital confidence",
      hasDecor: true
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="services" className={styles.servicesSection}>
      <div className={`container ${styles.servicesContainer}`}>
        
        {/* Decorative connecting line from top */}
        <svg className={styles.servicesLine} viewBox="0 0 400 300" preserveAspectRatio="none">
          <filter id="shadowServices">
            <feDropShadow dx="0" dy="10" stdDeviation="5" floodColor="#000" floodOpacity="0.1"/>
          </filter>
          <path d="M400,-100 C200,-50 150,150 100,200 C50,220 20,200 0,180" stroke="#FF7171" strokeWidth="3" fill="none" filter="url(#shadowServices)" />
        </svg>

        <motion.h2 
          className={`${styles.heading} text-display`}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          What we <span className="highlightGreen">can</span><br/><span className="underlineYellow">offer</span> you!
        </motion.h2>

        <motion.div 
          className={styles.servicesList}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {servicesList.map((service) => (
            <motion.div variants={itemVariants} key={service.id} className={styles.serviceItem}>
              <div className={`${styles.category} text-body`}>
                {service.category}
              </div>
              <div className={`${styles.title} text-display`}>
                {service.title}
                {service.hasDecor && (
                  <motion.div 
                    className={styles.decorShape}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  ></motion.div>
                )}
              </div>
              <div className={styles.arrow}><span className={styles.longArrow}></span></div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Services;
