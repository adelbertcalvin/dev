// src/components/BibleVerse.js
import styles from "@/styles/BibleVerse.module.css";

export default function BibleVerse() {
  return (
    <section className={styles.verseSection}>
      <div className={styles.verseCard}>
        <p className={styles.text}>
          “Kiranya Engkau sekarang berkenan memberkati keluarga hamba-Mu ini,
          supaya tetap ada di hadapan-Mu untuk selama-lamanya. Sebab apa yang
          Engkau berkati, ya Tuhan, diberkati untuk selama-lamanya.”
        </p>
        <span className={styles.reference}>1 Tawarikh 17:27</span>
      </div>
    </section>
  );
}
