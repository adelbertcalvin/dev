// src/components/Countdown.js
import { useEffect, useState } from "react";
import styles from "@/styles/Countdown.module.css";

export default function Countdown() {
  const targetDate = new Date("2025-11-11T09:00:00+07:00"); // jam 9 pagi WIB
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const difference = targetDate - now;

      if (difference <= 0) {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / (1000 * 60)) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({
        days,
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className={styles.countdown}>
      <div className={styles.unit}>
        <span className={styles.number}>{timeLeft.days}</span>
        <span className={styles.label}>Hari</span>
      </div>
      <div className={styles.unit}>
        <span className={styles.number}>{timeLeft.hours}</span>
        <span className={styles.label}>Jam</span>
      </div>
      <div className={styles.unit}>
        <span className={styles.number}>{timeLeft.minutes}</span>
        <span className={styles.label}>Menit</span>
      </div>
      <div className={styles.unit}>
        <span className={styles.number}>{timeLeft.seconds}</span>
        <span className={styles.label}>Detik</span>
      </div>
    </div>
  );
}
