// src/components/Cover.js
import { motion } from "framer-motion";
import styles from "@/styles/Cover.module.css";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebaseConfig";
import { collection, query, where, getDocs } from "firebase/firestore";

export default function Cover({ onOpen, isOpen }) {
  const router = useRouter();
  const [guestName, setGuestName] = useState("");

  useEffect(() => {
    if (!router.isReady) return;
    if (!router.query.to) return;

    const fetchGuest = async () => {
      try {
        const q = query(
          collection(db, "guests"),
          where("slug", "==", router.query.to)
        );
        const snap = await getDocs(q);

        if (!snap.empty) {
          setGuestName(snap.docs[0].data().name);
        } else {
          // fallback kalau slug gak ditemukan
          const formatted = router.query.to
            .toString()
            .replace(/-/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase());
          setGuestName(formatted);
        }
      } catch (err) {
        console.error("🔥 Gagal ambil nama tamu:", err);
      }
    };

    fetchGuest();
  }, [router.isReady, router.query.to]);

  useEffect(() => {
    // 🔒 Kunci scroll & interaksi di seluruh halaman kecuali cover
    const mainContent = document.querySelector("#main-content"); // bagian isi undangan lo
    if (!isOpen) {
      document.body.style.overflow = "hidden";
      if (mainContent) mainContent.style.pointerEvents = "none";
    } else {
      document.body.style.overflow = "auto";
      if (mainContent) mainContent.style.pointerEvents = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
      if (mainContent) mainContent.style.pointerEvents = "auto";
    };
  }, [isOpen]);

  return (
    <motion.div
      className={styles.cover}
      initial={{ y: 0 }}
      animate={{ y: isOpen ? "-100%" : 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 1, ease: "easeInOut" }}
    >
      <div className={styles.overlay}></div>
      <div className={styles.content}>
        <p className={styles.intro}>The Wedding of</p>
        <h1 className={styles.names}>Jennyfer & Calvin</h1>
        <p className={styles.date}>11 November 2025</p>
        <p className={styles.invitation}>
          Kepada Yth.
          <br />
          {guestName
            ? `Bapak/Ibu/Saudara/i ${guestName}`
            : "Bapak/Ibu/Saudara/i"}
        </p>
        <button className={styles.button} onClick={onOpen}>
          Buka Undangan
        </button>
      </div>
    </motion.div>
  );
}
