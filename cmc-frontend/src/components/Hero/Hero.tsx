"use client";

import { motion } from "framer-motion";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import Image from "next/image";
import styles from "./Hero.module.scss";

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Subtle background pattern */}
      <div className={styles.backgroundPattern} />

      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={styles.content}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className={styles.badge}>
                <FiCheckCircle />
                Excelencia Profesional
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className={styles.title}
            >
              Colegio Médico de Corrientes
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className={styles.description}
            >
              Únase al colegio y acceda a servicios profesionales de
              facturación, liquidación, gestión con obras sociales y mucho más.
              Simplificamos su práctica médica.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className={styles.buttons}
            >
              <button className={styles.primaryButton}>
                Asociarse Ahora
                <FiArrowRight />
              </button>
              <button className={styles.secondaryButton}>
                Más Información
              </button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className={styles.trustBadges}
            >
              <div className={styles.trustBadge}>
                <FiCheckCircle />
                <span>Gestión Simplificada</span>
              </div>
              <div className={styles.trustBadge}>
                <FiCheckCircle />
                <span>Soporte Profesional</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className={styles.imageWrapper}
          >
            <div className={styles.imageContainer}>
              <Image
                src="https://i.pinimg.com/1200x/c3/69/e2/c369e2ee710c2d19217f85c5627c7095.jpg"
                alt="Profesional médico"
                fill
                priority
              />
            </div>

            {/* Decorative elements */}
            <div className={styles.decorativeBlur1} />
            <div className={styles.decorativeBlur2} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
