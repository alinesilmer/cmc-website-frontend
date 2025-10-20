"use client";

import Link from "next/link";
import {
  FiFacebook,
  FiInstagram,
  FiMapPin,
  FiPhone,
  FiMail,
} from "react-icons/fi";
import styles from "./Footer.module.scss";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <div className={styles.brandRow}>
            <span className={styles.brandName}>
              Colegio Médico de Corrientes
            </span>
          </div>
          <p className={styles.brandText}>
            Tu trabajo, nuestra prioridad. Servicios para y por los médicos de
            Corrientes.
          </p>
        </div>

        <nav className={styles.linksCol} aria-label="Navegación">
          <h4>Navegación</h4>
          <ul>
            <li>
              <Link href="/">Inicio</Link>
            </li>
            <li>
              <Link href="/noticias">Noticias</Link>
            </li>
            <li>
              <Link href="/#about">Nosotros</Link>
            </li>
            <li>
              <Link href="/#servicios">Servicios</Link>
            </li>
          </ul>
        </nav>

        <nav className={styles.linksCol} aria-label="Enlaces rápidos">
          <h4>Enlaces Rápidos</h4>
          <ul>
            <li>
              <Link href="/#contacto">Contáctanos</Link>
            </li>
            <li>
              <Link href="/faqs">FAQs</Link>
            </li>
            <li>
              <Link href="/turnos">Registro</Link>
            </li>
            <li>
              <Link href="/noticias">Links</Link>
            </li>
          </ul>
        </nav>

        <nav className={styles.linksCol} aria-label="Servicios">
          <h4>Servicios</h4>
          <ul>
            <li>
              <Link href="/not-found">Facturación</Link>
            </li>
            <li>
              <Link href="/not-found">Liquidación</Link>
            </li>
            <li>
              <Link href="/not-found">Padrones</Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className={styles.contactBar}>
        <div className={styles.contactItem}>
          <span className={styles.iconWrap}>
            <FiMapPin />
          </span>
          <span>
            Carlos Pellegrini 1785, <br />
            Corrientes, Argentina
          </span>
        </div>
        <a className={styles.contactItem} href="tel:+542794515678">
          <span className={styles.iconWrap}>
            <FiPhone />
          </span>
          <span>+54 3794 42-7421</span>
        </a>
        <a
          className={styles.contactItem}
          href="mailto:secretaria@colegiomedicodecorrientes.com"
        >
          <span className={styles.iconWrap}>
            <FiMail />
          </span>
          <span>secretaria@colegiomedicodecorrientes.com</span>
        </a>

        <div className={styles.social}>
          <a href="#" aria-label="Facebook">
            <FiFacebook />
          </a>
          <a href="#" aria-label="Instagram">
            <FiInstagram />
          </a>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>
          © 2025 Colegio Médico de Corrientes — Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
