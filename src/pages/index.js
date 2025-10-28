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
import BibleVerse from "@/components/BibleVerse";
import BibleVerse2 from "@/components/BibleVerse2";
import FooterSmall from "@/components/FooterSmall";
import KisahCinta from "@/components/KisahCinta";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenInvitation = () => {
    setIsOpen(true);

    // Auto-play musik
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
        <title>Calvin & Jennyfer | Undangan Pernikahan</title>
      </Head>

      {/* Background music */}
      <audio id="bgm" loop preload="auto" src="/isy-wedding-version.mp3" />

      <div style={{ position: "relative", overflow: "hidden" }}>
        {/* Cover standby di atas Hero */}
        <AnimatePresence>
          {!isOpen && (
            <Cover onOpen={handleOpenInvitation} isOpen={isOpen} key="cover" />
          )}
        </AnimatePresence>

        {/* Hero langsung ada di belakang */}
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
