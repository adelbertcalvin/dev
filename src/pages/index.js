// src/pages/index.js
import { useState } from "react";
import Head from "next/head";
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

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenInvitation = () => {
    setIsOpen(true);

    // Auto-play musik 🎶
    const audio = document.getElementById("bgm");
    if (audio) {
      audio.play().catch((err) => {
        console.log("Autoplay blocked:", err);
      });
    }
  };

  return (
    <>
      <Head>
        <title>Jennyfer & Calvin | Undangan Pernikahan</title>
      </Head>

      {/* Background music */}
      <audio id="bgm" loop preload="auto" src="/music.mp3" />

      <div style={{ position: "relative", overflow: "hidden" }}>
        {/* Cover standby di atas Hero */}
        <AnimatePresence>
          {!isOpen && (
            <Cover onOpen={handleOpenInvitation} isOpen={isOpen} key="cover" />
          )}
        </AnimatePresence>

        {/* Hero langsung ada di belakang */}
        <main>
          <Hero />
          <MusicPlayer />
          <Profile />
          <SwiperGallery />
          <MapEmbed />
          <RsvpForm />
          <WeddingGift />
          <WishesForm />
          <Footer />
        </main>
      </div>
    </>
  );
}
