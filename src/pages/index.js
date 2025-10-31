// src/pages/index.js
import { useState, useEffect } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import { doc, getDoc } from "firebase/firestore";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebaseConfig";

import Cover from "@/components/Cover";
import Hero from "@/components/Hero";
import { AnimatePresence } from "framer-motion";
import MusicPlayer from "@/components/MusicPlayer";
import Profile from "@/components/Profile";
import SwiperGallery from "@/components/SwiperGallery";
import MapEmbed from "@/components/MapEmbed";
import RsvpForm from "@/components/RsvpForm";
import WeddingGift from "@/components/WeddingGift";
import WishesForm from "@/components/WishesForm";
import Footer from "@/components/Footer";
import BibleVerse from "@/components/BibleVerse";
import BibleVerse2 from "@/components/BibleVerse2";
import FooterSmall from "@/components/FooterSmall";
import KisahCinta from "@/components/KisahCinta";

export default function Home() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [guest, setGuest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    const audio = document.getElementById("bgm");
    if (audio) {
      audio.play().catch((err) => console.log("Autoplay blocked:", err));
    }
  };

  // Cek slug & validasi ke Firestore
  useEffect(() => {
    const checkGuest = async () => {
      const { to } = router.query;
      if (!to) {
        setLoading(false);
        return;
      }

      try {
        // Query berdasarkan field "slug", bukan ID dokumen
        const q = query(collection(db, "guests"), where("slug", "==", to));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          const guestData = querySnapshot.docs[0].data();
          setGuest(guestData);
        } else {
          setNotFound(true);
        }
      } catch (error) {
        console.error("Error checking guest:", error);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    if (router.isReady) checkGuest();
  }, [router.isReady, router.query]);

  // Loading state
  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "5rem", color: "#fff" }}>
        <p>Mengecek undangan...</p>
      </div>
    );
  }

  // Not found state
  if (notFound) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          backgroundColor: "#2a1b1f",
          color: "#fff",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <h2>Undangan Tidak Ditemukan</h2>
        <p style={{ marginTop: "1rem", maxWidth: "500px" }}>
          Mohon maaf, tautan undangan yang Anda buka tidak valid atau tidak
          terdaftar.
        </p>
      </div>
    );
  }

  // Jika tamu valid → tampilkan undangan normal
  return (
    <>
      <Head>
        <title>Calvin & Jennyfer | Undangan Pernikahan</title>
      </Head>

      {/* Background Music */}
      <audio id="bgm" loop preload="auto" src="/isy-wedding-version.mp3" />

      <div style={{ position: "relative", overflow: "hidden" }}>
        {/* Cover */}
        <AnimatePresence>
          {!isOpen && (
            <Cover
              onOpen={handleOpenInvitation}
              isOpen={isOpen}
              guest={guest}
              key="cover"
            />
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main>
          <div id="main-content">
            <Hero />
            <BibleVerse />
            <MusicPlayer />
            <Profile />
            <KisahCinta />
            <SwiperGallery />
            <MapEmbed />
            <RsvpForm />
            <WeddingGift />
            <WishesForm />
            <BibleVerse2 />
            <Footer />
            <FooterSmall />
          </div>
        </main>
      </div>
    </>
  );
}
