// src/components/Hero.js
import styles from "@/styles/Hero.module.css";
import Countdown from "./Countdown";
import { FaRegCalendarAlt } from "react-icons/fa";

export default function Hero() {
  // Universal Save Date (Google Calendar link)
  const handleSaveDate = () => {
    const title = "Pernikahan Calvin & Jennyfer";
    // 09:00–18:00 WIB (UTC+7) -> 02:00–11:00 UTC
    const startDate = "20251111T020000Z";
    const endDate = "20251111T110000Z";
    const details =
      "Pernikahan Calvin & Jennyfer\n\nGoogle Maps: https://maps.app.goo.gl/M2GNze9sKTREQot48";
    const location =
      "Jl. Medan - Pematang Siantar No.111, Tj. Garbus Satu, Kec. Lubuk Pakam, Kabupaten Deli Serdang, Sumatera Utara 20551";

    const url = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      title
    )}&dates=${startDate}/${endDate}&details=${encodeURIComponent(
      details
    )}&location=${encodeURIComponent(location)}`;

    window.open(url, "_blank");
  };

  return (
    <section className={styles.hero}>
      <div className={styles.overlay}>
        <div className={styles.content}>
          <h1 className={styles.title}>Calvin & Jennyfer</h1>
          <p className={styles.subtitle}>
            Akan melangsungkan pemberkatan pernikahan pada:
          </p>

          {/* Tanggal fix */}
          <p className={styles.date}>Selasa, 11 November 2025</p>

          {/* Countdown */}
          <div className={styles.countdownWrap}>
            <Countdown />
          </div>

          {/* Universal Save Date Button */}
          <button className={styles.button} onClick={handleSaveDate}>
            <FaRegCalendarAlt className={styles.icon} />
            Simpan Tanggal ke Kalender
          </button>
        </div>
      </div>
    </section>
  );
}
