// src/components/Profile.js
import styles from "@/styles/Profile.module.css";
import Image from "next/image";
import { useRef, useEffect, useState } from "react";

export default function Profile() {
  const useReveal = () => {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible(true);
          }
        },
        { threshold: 0.2 }
      );
      if (ref.current) observer.observe(ref.current);
      return () => {
        if (ref.current) observer.unobserve(ref.current);
      };
    }, []);

    return [ref, visible];
  };

  const [introRef, introVisible] = useReveal();
  const [brideRef, brideVisible] = useReveal();
  const [groomRef, groomVisible] = useReveal();

  return (
    <section className={styles.profileSection}>
      {/* Foto berdua */}
      <div
        ref={introRef}
        className={`${styles.introCard} ${styles.fadeInUp} ${
          introVisible ? styles.visible : ""
        }`}
      >
        <Image
          src="/images/couple.webp"
          alt="Couple"
          className={styles.profileImage}
          width={700}
          height={400}
        />
        <h2 className={styles.sectionTitle}>Mempelai Pria dan Wanita</h2>
        <p className={styles.sectionDesc}>
          Kami adalah sepasang manusia yang sedang berbahagia. Kami mengundang
          Bapak/Ibu/Saudara/i sekalian untuk menghadiri hari bahagia kami.
          <br />
          Ini adalah kami:
        </p>
      </div>

      {/* Mempelai Pria dan Wanita detail */}
      <div className={styles.profilesGrid}>
        <div
          ref={groomRef}
          style={{ transitionDelay: "0.24s" }}
          className={`${styles.profileCard} ${styles.fadeInUp} ${
            groomVisible ? styles.visible : ""
          }`}
        >
          <Image
            src="/images/groom.webp"
            alt="Groom"
            className={styles.profileImage}
            width={400}
            height={400}
          />
          <h3 className={styles.name}>Calvin Adelbert Lumban Gaol</h3>
          <p className={styles.detail}>
            Putra dari <br />
            Bapak J. Lumban Gaol & Ibu S. Situmorang
          </p>
        </div>

        <div
          ref={brideRef}
          style={{ transitionDelay: "0.12s" }}
          className={`${styles.profileCard} ${styles.fadeInUp} ${
            brideVisible ? styles.visible : ""
          }`}
        >
          <Image
            src="/images/bride.webp"
            alt="Bride"
            className={styles.profileImage}
            width={400}
            height={400}
          />
          <h3 className={styles.name}>Jennyfer Christine Sitorus</h3>
          <p className={styles.detail}>
            Putri dari <br />
            Alm Bapak M. Sitorus & Ibu M. Sinaga
          </p>
        </div>
      </div>
    </section>
  );
}
