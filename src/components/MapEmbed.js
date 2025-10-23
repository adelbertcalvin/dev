// src/components/MapEmbed.js
"use client";
import styles from "@/styles/MapEmbed.module.css";
import { useRef, useEffect, useState } from "react";

const locations = [
  {
    title: "Peneguhan",
    subtitle: "Gereja Katolik Paroki Gembala Yang Baik",
    time: "Pukul 09.00 - Selesai",
    address:
      "Jl. Medan - Pematang Siantar, Kec. Lubuk Pakam, Kabupaten Deli Serdang, Sumatera Utara",
    mapsUrl: "https://maps.app.goo.gl/EZGx52GU2cuW4zKF7",
  },
  {
    title: "Adat",
    subtitle: "Bintang Jaya Hall",
    time: "Pukul 13.00 - Selesai",
    address:
      "Jl. Medan - Pematang Siantar, Kec. Lubuk Pakam, Kabupaten Deli Serdang, Sumatera Utara",
    mapsUrl: "https://maps.app.goo.gl/CWvVuzFNX8pg8TLc7",
  },
];

// ✅ custom hook (diluar komponen utama)
function useRevealOnce(threshold = 0.2) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const currentRef = ref.current;
    if (!currentRef) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(currentRef);
        }
      },
      { threshold }
    );

    observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [threshold]);

  return [ref, visible];
}

export default function MapEmbed() {
  // 🔧 bikin refs dan visibility untuk semua lokasi di sini (bukan di dalam map)
  const revealHooks = locations.map(() => useRevealOnce());

  return (
    <section className={styles.mapSection} id="location">
      <h2 className={styles.title}>Lokasi Acara</h2>
      <div className={styles.container}>
        {locations.map((loc, index) => {
          const [cardRef, cardVisible] = revealHooks[index];
          return (
            <div
              ref={cardRef}
              key={index}
              className={`${styles.card} ${styles.fadeInUp} ${
                cardVisible ? styles.visible : ""
              }`}
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              <h3 className={styles.name}>{loc.title}</h3>
              <h3 className={styles.subtitle}>{loc.subtitle}</h3>
              <p className={styles.time}>{loc.time}</p>
              <p className={styles.address}>{loc.address}</p>
              <a
                href={loc.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mapButton}
              >
                Lihat di Maps
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
