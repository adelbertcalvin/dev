import styles from "@/styles/Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.overlay}>
        <div className={styles.content}>
          <p className={styles.thankyou}>
            Tanpa mengurangi rasa hormat, izinkan kami mengharapkan kehadiran
            Bapak/Ibu/Saudara/i melalui undangan digital ini, serta dapat
            memberikan doa restu kepada kami.
          </p>
          <h2 className={styles.coupleName}>Calvin & Jennyfer</h2>
          {/* <button
            className={styles.backToTop}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            ↑ Kembali ke Atas
          </button> */}
        </div>
      </div>
    </footer>
  );
}

{
  /* <div className={styles.divider}></div>
<p className={styles.date}>Selasa, 11 November 2025</p> */
}
