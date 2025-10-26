// src/components/BibleVerse.js
import styles from "@/styles/BibleVerse.module.css";

export default function BibleVerse() {
  return (
    <section className={styles.verseSection}>
      <div className={styles.verseCard}>
        <p className={styles.text}>
          “Ia membuat segala sesuatu indah pada waktunya, bahkan Ia memberikan
          kekekalan dalam hati mereka. Tetapi manusia tidak dapat menyelami
          pekerjaan yang dilakukan Allah dari awal sampai akhir.”
        </p>
        <span className={styles.reference}>Pengkhotbah 3:11</span>
      </div>
    </section>
  );
}
