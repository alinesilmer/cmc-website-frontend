"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FiArrowLeft, FiHome, FiPhoneCall, FiHeart } from "react-icons/fi";
import { FaStethoscope } from "react-icons/fa";
import styles from "./not-found.module.scss";

export default function NotFound() {
  const router = useRouter();

  return (
    <main className={styles.wrapper}>
      <div className={styles.bgDecor} aria-hidden="true" />

      <motion.section
        className={styles.card}
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <div className={styles.badge} aria-hidden="true">
          <FaStethoscope />
        </div>

        <h1 className={styles.code}>404</h1>
        <h2 className={styles.title}>Página no encontrada</h2>
        <p className={styles.text}>
          No pudimos encontrar lo que buscás. Explora nuestros servicios para
          profesionales de la salud o volvé al inicio.
        </p>

        <div className={styles.actions}>
          <button
            onClick={() => router.back()}
            className={`${styles.btn} ${styles.ghost}`}
          >
            <FiArrowLeft />
            Volver
          </button>
        </div>
      </motion.section>
    </main>
  );
}
