// src/components/WeddingGift.js
import { useEffect, useState } from "react";
import styles from "@/styles/WeddingGift.module.css";
import { db } from "@/lib/firebaseConfig";
import toast from "react-hot-toast";
import {
  collection,
  getDocs,
  doc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";

const WHATSAPP_NUMBER = "6285270980450";
const ALAMAT_TUJUAN =
  "Jl. Kelud Blok E2 No.12, RT.004/RW.007, Karang Tim., Kec. Karang Tengah, Kota Tangerang, Banten 15157";

export default function WeddingGift() {
  const [gifts, setGifts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [giftsPerPage, setGiftsPerPage] = useState(() =>
    typeof window !== "undefined" && window.innerWidth <= 480 ? 4 : 6
  );
  const [selectedGift, setSelectedGift] = useState(null);
  const [senderName, setSenderName] = useState("");
  const [senderWhatsApp, setSenderWhatsApp] = useState("");
  const [activeTab, setActiveTab] = useState("angpao");
  const [showConfirm, setShowConfirm] = useState(false);
  const [isFading, setIsFading] = useState(false);
  const [hasVisitedGift, setHasVisitedGift] = useState(false); // NEW STATE

  useEffect(() => {
    const fetchGifts = async () => {
      const querySnapshot = await getDocs(collection(db, "gifts"));
      const giftData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setGifts(giftData);
      setCurrentPage(1);
    };
    fetchGifts();
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const next = window.innerWidth <= 480 ? 4 : 6;
      setGiftsPerPage(next);
    };
    // init + listen
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(gifts.length / giftsPerPage));
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [gifts.length, giftsPerPage, currentPage]);

  // FIXED: scroll hanya kalau user sudah interaksi (hasVisitedGift = true)
  useEffect(() => {
    if (hasVisitedGift) {
      const el = document.getElementById("gift");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }, [currentPage, hasVisitedGift]);

  const handleOpenModal = (gift) => {
    setSelectedGift(gift);
  };

  const handleCloseModal = () => {
    setSelectedGift(null);
    setSenderName("");
    setSenderWhatsApp("");
    setShowConfirm(false);
  };

  const handlePageChange = (newPage) => {
    setHasVisitedGift(true); // tandai kalau user sudah ganti halaman
    setIsFading(true);
    setTimeout(() => {
      setCurrentPage(newPage);
      setIsFading(false);
    }, 300);
  };

  const handleSubmitGift = async () => {
    const nameRegex = /^[a-zA-ZÀ-ž\s.'-]+$/;
    const phoneRegex = /^\+?[0-9]*$/;

    // Validasi nama
    if (!senderName) {
      toast.error("Mohon isi nama pengirim.");
      return;
    }
    if (!nameRegex.test(senderName)) {
      toast.error(
        "Nama hanya boleh huruf, spasi, titik, tanda petik, atau strip."
      );
      return;
    }
    if (senderName.length < 3 || senderName.length > 50) {
      toast.error("Nama harus minimal 3 huruf dan maksimal 50 huruf.");
      return;
    }

    // Validasi nomor WhatsApp (opsional, hanya kalau diisi)
    if (senderWhatsApp) {
      if (!phoneRegex.test(senderWhatsApp)) {
        toast.error("Nomor WhatsApp hanya boleh angka 08 atau diawali +62.");
        return;
      }
      const digitsOnly = senderWhatsApp.replace(/\D/g, ""); // ambil hanya angka
      if (digitsOnly.length < 8 || digitsOnly.length > 15) {
        toast.error("Nomor WhatsApp harus antara 8 sampai 15 digit.");
        return;
      }
    }

    try {
      const giftRef = doc(db, "gifts", selectedGift.id);
      await updateDoc(giftRef, {
        claimed: true,
        claimedAt: serverTimestamp(),
        donor: senderName,
        donorWhatsApp: senderWhatsApp,
      });

      // Update state lokal juga supaya langsung tampil tanpa refresh
      setGifts((prev) =>
        prev.map((g) =>
          g.id === selectedGift.id
            ? {
                ...g,
                claimed: true,
                donor: senderName,
                donorWhatsApp: senderWhatsApp,
              }
            : g
        )
      );

      setShowConfirm(true);
    } catch (err) {
      console.error("Gagal update status claimed:", err);
      toast.error("Gagal menyimpan data, coba lagi ya.");
    }
  };

  const handleRedirectWhatsApp = () => {
    const text = `Hi Calvin, saya ${senderName} mau kasih kamu kado pernikahan ${selectedGift.name} nih. Contoh barangnya ada di link ini kan? ${selectedGift.link}. Kado ini akan saya kirim ke alamat kamu di ${ALAMAT_TUJUAN}. Kapan bisa saya kirim ke kamu?`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, "_blank");
    handleCloseModal();
  };

  return (
    <section className={styles.section} id="gift">
      <h2 className={styles.title}>Hadiah Pernikahan</h2>

      <div className={styles.tabs}>
        <button
          className={
            activeTab === "angpao" ? styles.tabActive : styles.tabInactive
          }
          onClick={() => setActiveTab("angpao")}
        >
          Hadiah Digital
        </button>
        <button
          className={
            activeTab === "gift" ? styles.tabActive : styles.tabInactive
          }
          onClick={() => setActiveTab("gift")}
        >
          Hadiah Fisik
        </button>
      </div>

      {activeTab === "angpao" && (
        <h2
          className={`${styles.subtitle} ${styles.fadeIn}`}
          id="captionangpao"
        >
          Bagi yang ingin memberikan tanda kasih berupa digital, dapat
          mengirimkan melalui fitur di bawah ini:
        </h2>
      )}

      {activeTab === "gift" && (
        <h2 className={`${styles.subtitle} ${styles.fadeIn}`} id="captiongift">
          Bagi yang ingin memberikan tanda kasih berupa fisik, tapi bingung
          ingin memberikan apa? Kami memiliki beberapa kebutuhan yang dapat
          dikirimkan melalui fitur di bawah ini atau ke alamat ini: <br />
          Jl. Kelud Blok E2 No.12, RT.004/RW.007, Karang Tim., Kec. Karang
          Tengah, Kota Tangerang, Banten 15157
        </h2>
      )}

      {activeTab === "angpao" && (
        <div className={styles.angpaoList}>
          {[
            {
              bank: "BCA",
              name: "Calvin Adelbert Lumban Gaol",
              number: "7985640718",
            },
            {
              bank: "BCA",
              name: "Jennyfer Christine Sitorus",
              number: "7115374150",
            },
          ].map((acc, idx) => (
            <div key={idx} className={styles.accountCard}>
              <h3>{acc.bank}</h3>
              <h4>{acc.number}</h4>
              <p>{acc.name}</p>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(acc.number);
                  toast.success("Nomor rekening berhasil disalin!");
                }}
                className={styles.copyBtn}
              >
                Salin
              </button>
            </div>
          ))}
          <div>
            <p className={`${styles.subtitle} ${styles.fadeIn}`}>
              *Pastikan nama dan nomor rekening sudah sesuai dengan nama
              mempelai ketika melakukan proses transfer.
            </p>
          </div>
        </div>
      )}

      {activeTab === "gift" && (
        <>
          <div className={styles.giftGridWrapper}>
            <div
              className={`${styles.fixedGrid} ${
                isFading ? styles.fadeOut : styles.fadeIn
              }`}
            >
              {gifts
                .slice(
                  (currentPage - 1) * giftsPerPage,
                  currentPage * giftsPerPage
                )
                .map((gift) => (
                  <div
                    key={gift.id}
                    className={`${styles.card} ${
                      gift.claimed ? styles.claimed : ""
                    }`}
                    onClick={() => !gift.claimed && handleOpenModal(gift)}
                  >
                    <img
                      src={gift.image}
                      alt={gift.name}
                      className={styles.image}
                    />
                    <h3 className={styles.name}>{gift.name}</h3>
                    <p className={styles.price}>
                      Rp {gift.price.toLocaleString()}
                    </p>
                    <button className={styles.button} disabled={gift.claimed}>
                      {gift.claimed
                        ? `Akan diberikan oleh ${gift.donor || "..."}`
                        : "Berikan Hadiah"}
                    </button>
                  </div>
                ))}
            </div>
          </div>

          <div className={styles.paginationContainer}>
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={styles.paginationButton}
            >
              ← Sebelumnya
            </button>

            <span className={styles.pageNumber}>
              Halaman {currentPage} dari{" "}
              {Math.ceil(gifts.length / giftsPerPage)}
            </span>

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === Math.ceil(gifts.length / giftsPerPage)}
              className={styles.paginationButton}
            >
              Selanjutnya →
            </button>
          </div>
        </>
      )}

      {selectedGift && !showConfirm && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <button className={styles.close} onClick={handleCloseModal}>
              ×
            </button>
            <div className={styles.modalGrid}>
              {/* Kiri - Info Barang */}
              <div className={styles.modalLeft}>
                <img
                  src={selectedGift.image}
                  alt={selectedGift.name}
                  className={styles.modalImage}
                />
                <h3 className={styles.modalGiftName}>{selectedGift.name}</h3>
                <p className={styles.modalPrice}>
                  Rp {selectedGift.price.toLocaleString()}
                </p>
                <p className={styles.modalDesc}>
                  {selectedGift.desc || "Tidak ada deskripsi barang."}
                </p>
                <a
                  href={selectedGift.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.purchaseBtn}
                >
                  Lihat Barang
                </a>
              </div>

              {/* Kanan - Form Pengirim */}
              <div className={styles.modalRight}>
                <h4 className={styles.senderTitle}>Data Pengirim</h4>
                <input
                  type="text"
                  placeholder="Nama Pengirim"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  className={styles.input}
                />
                <input
                  type="text"
                  placeholder="Nomor WhatsApp (Opsional)"
                  value={senderWhatsApp}
                  onChange={(e) => setSenderWhatsApp(e.target.value)}
                  className={styles.input}
                />
                <button className={styles.sendBtn} onClick={handleSubmitGift}>
                  Konfirmasi Hadiah
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedGift && showConfirm && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <button className={styles.close} onClick={handleCloseModal}>
              ×
            </button>
            <div className={styles.confirmBox}>
              <p className={styles.confirmText}>
                Hadiah <strong>{selectedGift.name}</strong> akan dikirim oleh{" "}
                <strong>{senderName}</strong>.
              </p>
              <div className={styles.confirmActions}>
                <button
                  onClick={handleCloseModal}
                  className={styles.confirmBtn}
                >
                  Lanjut ke Undangan
                </button>
                <button
                  onClick={handleRedirectWhatsApp}
                  className={styles.confirmBtnPrimary}
                >
                  Konfirmasi ke WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
