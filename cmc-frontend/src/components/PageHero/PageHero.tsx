import type { StaticImageData } from "next/image";
import styles from "./PageHero.module.scss";

interface PageHeroProps {
  title: string;
  subtitle: string;
  backgroundImage: string | StaticImageData;
}

const PageHero = ({ title, subtitle, backgroundImage }: PageHeroProps) => {
  const bgSrc =
    typeof backgroundImage === "string" ? backgroundImage : backgroundImage.src;

  return (
    <section
      className={styles.hero}
      style={{ backgroundImage: `url(${bgSrc})` }}
    >
      <div className={styles.overlay}>
        <div className={styles.content}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>
      </div>
    </section>
  );
};

export default PageHero;
