// src/components/SwiperGallery.js
import { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import Lightbox from "yet-another-react-lightbox";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import "swiper/css";
import "swiper/css/navigation";
import styles from "@/styles/Gallery.module.css";

/**
 * NOTE:
 * - Make sure you have generated responsive images e.g.:
 *   /public/images/photo1-400.webp, photo1-800.webp, photo1-1200.webp (and webp fallback)
 * - The `images` array below should point to the "full" image (used by lightbox).
 *   For the slider we use next/image with `fill` + sizes so Next serves the best variant.
 */

const images = Array.from({ length: 10 }, (_, i) => ({
  // point to your optimized large image (e.g. 1200px wide)
  src: `/images/photo${i + 1}-1200.webp`,
  alt: `Foto ${i + 1} - Perayaan`,
}));

export default function SwiperGallery() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const handleClick = (i) => {
    setIndex(i);
    setOpen(true);
  };

  return (
    <section className={styles.gallerySection} id="gallery">
      <h2 className={styles.title}>Galeri</h2>

      <div className={styles.swiperWrapper}>
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={16}
          slidesPerView={1}
          navigation
          loop={true}
          autoplay={{ delay: 3500, disableOnInteraction: true }}
          breakpoints={{
            480: { slidesPerView: 1.2 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className={styles.swiper}
        >
          {images.map((img, i) => (
            <SwiperSlide key={i} className={styles.slide}>
              <div
                className={styles.imageWrapper}
                onClick={() => handleClick(i)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => (e.key === "Enter" ? handleClick(i) : null)}
                aria-label={`Buka galeri foto ${i + 1}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width:480px) 280px, (max-width:1024px) 400px, 600px"
                  style={{ objectFit: "cover" }}
                  loading="lazy"
                  priority={false}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={images.map((it) => ({ src: it.src, alt: it.alt }))}
        index={index}
        plugins={[Thumbnails]}
      />
    </section>
  );
}
