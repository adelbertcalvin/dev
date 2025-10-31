// src/components/FooterSmall.js
import styles from "@/styles/FooterSmall.module.css";
import Image from "next/image";

export default function FooterSmall() {
  const handleLogoClick = () => {
    window.open("https://www.instagram.com/tuhor.undangan", "_blank");
  };

  return (
    <footer className={styles.footer}>
      <p className={styles.text}>
        Powered by{" "}
        <a
          href="https://www.instagram.com/tuhor.undangan"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          @tuhor.undangan
        </a>
      </p>

      {/* <div className={styles.logoWrapper}>
        <Image
          src="/images/logo/tuhor-undangan-logo.png"
          alt="Tuhor Undangan Logo"
          className={styles.logo}
          width={40}
          height={40}
          priority
          onClick={handleLogoClick}
        />
      </div> */}
    </footer>
  );
}
