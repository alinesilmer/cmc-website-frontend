"use client"

import { motion } from "framer-motion"
import { FiArrowUpRight } from "react-icons/fi"
import styles from "./CategoryCard.module.scss"

interface CategoryCardProps {
  title: string
  description: string
  image: string
  color: "coral" | "orange" | "teal" | "blue" | "mint"
}

export default function CategoryCard({ title, description, image, color }: CategoryCardProps) {
  return (
    <motion.div
      className={`${styles.card} ${styles[color]}`}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>

        <motion.button className={styles.button} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
          <FiArrowUpRight />
        </motion.button>
      </div>

      <div className={styles.imageWrapper}>
        <img src={image || "/placeholder.svg"} alt={title} />
      </div>
    </motion.div>
  )
}
