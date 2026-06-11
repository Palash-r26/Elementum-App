import React from 'react';
import { motion } from 'framer-motion';
import styles from './Services.module.css';
import rectangle661 from '../assets/Rectangle_661.png';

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
      <svg className={styles.smallServicesLine} viewBox="0 0 1466.63 730.594" preserveAspectRatio="none" style={{ overflow: 'visible' }}>
        <path 
          d="M1452.36 114.502C1402.86 5.50253 1005.49 -79.5229 926.989 136.477C819.565 432.062 760.489 426.477 676.989 430.477C593.489 434.477 279.364 285.069 161.615 405.964C30.6149 540.464 146.604 724.208 12.4887 697.477" 
          stroke="#FF6D6D" 
          strokeWidth="10" 
          fill="none" 
        />
      </svg>
      <div className={`container ${styles.servicesContainer}`}>
        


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
                  <motion.img 
                    src={rectangle661}
                    alt="Decorative spinning rectangle"
                    className={styles.decorShape}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  />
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
