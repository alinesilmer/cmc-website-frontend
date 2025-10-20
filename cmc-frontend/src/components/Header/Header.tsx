"use client";

import { useState } from "react";
import Link from "next/link";
import { FiUser, FiMenu, FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./Header.module.scss";
import logo from "../../assets/images/logoCMC.png";
import Image from "next/image";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <div className={styles.logoIcon}>
            <Image src={logo} alt="Logo" width={400} height={500} />
          </div>
          <span>
            Colegio Médico <br /> de Corrientes
          </span>
        </Link>

        <nav className={styles.desktopNav}>
          <Link href="/">Inicio</Link>
          <Link href="/noticias">Noticias</Link>
        </nav>

        <div className={styles.actions}>
          <Link href="/admin/login" className={styles.loginLink}>
            <FiUser /> Ingresar
          </Link>
        </div>

        <button
          className={styles.menuToggle}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className={styles.mobileMenu}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Link href="/" onClick={() => setMenuOpen(false)}>
              Inicio
            </Link>
            <Link href="/noticias" onClick={() => setMenuOpen(false)}>
              Noticias
            </Link>

            <Link href="/admin/login" onClick={() => setMenuOpen(false)}>
              Ingresar
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
