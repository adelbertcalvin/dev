// src/components/WishesForm.js
import { useEffect, useState, useRef } from "react";
import styles from "@/styles/WishesForm.module.css";
import {
  collection,
  getDocs,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "@/lib/firebaseConfig";
import toast from "react-hot-toast";

export default function WishesForm() {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");
  const [wishes, setWishes] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [animating, setAnimating] = useState(false);

  const wishesPerPage = 5;
  const wishListRef = useRef(null);

  const fetchWishes = async () => {
    const q = query(collection(db, "wishes"), orderBy("timestamp", "desc"));
    const snapshot = await getDocs(q);
    const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    setWishes(data);
  };

  useEffect(() => {
    fetchWishes();
  }, []);

  const handleSubmit = async () => {
    if (!name || name.length < 3 || name.length > 50) {
      toast.error("Nama harus 3–50 huruf.");
      return;
    }

    // tambahan: validasi isi nama (hanya huruf + spasi + . , - ')
    const nameRegex = /^[\p{L}\s.,'-]+$/u;
    if (!nameRegex.test(name)) {
      toast.error(
        "Nama hanya boleh huruf, spasi, ., , - dan ' (tanpa angka/emoji)"
      );
      return;
    }

    if (from.length > 70) {
      toast.error("Bagian 'Dari' maksimal 70 huruf.");
      return;
    }

    if (!message || message.length < 5 || message.length > 300) {
      toast.error("Pesan harus 5–300 huruf.");
      return;
    }

    setLoading(true);
    try {
      const docRef = await addDoc(collection(db, "wishes"), {
        name,
        from,
        message,
        timestamp: serverTimestamp(),
      });

      setName("");
      setFrom("");
      setMessage("");
      setCurrentPage(1);
      toast.success("Ucapan kamu sudah terkirim, terima kasih ya.");

      const q = query(collection(db, "wishes"), orderBy("timestamp", "desc"));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setWishes(data);

      // scroll hanya dilakukan saat submit
      setTimeout(() => {
        wishListRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    } catch (err) {
      console.error("Gagal mengirim ucapan:", err);
      toast.error("Gagal mengirim ucapan, coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (newPage) => {
    setAnimating(true);
    setTimeout(() => {
      setCurrentPage(newPage);
      setAnimating(false);
      wishListRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      }); // ini tambahan
    }, 300); // Sesuaikan dengan durasi animasi di CSS
  };

  const paginatedWishes = wishes.slice(
    (currentPage - 1) * wishesPerPage,
    currentPage * wishesPerPage
  );

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Ucapan & Doa</h2>
      <p className={styles.subtitle}>Kirimkan ucapan dan doa untuk kami</p>

      <div className={styles.form}>
        <input
          type="text"
          placeholder="Nama Anda *"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={styles.input}
        />
        <div
          className={`${styles.counter} ${
            name.length > 50 || (name.length > 0 && name.length < 3)
              ? styles.overLimit
              : ""
          }`}
        >
          {name.length}/50
        </div>

        <input
          type="text"
          placeholder="Dari (opsional)"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className={styles.input}
        />
        <div
          className={`${styles.counter} ${
            from.length > 70 ? styles.overLimit : ""
          }`}
        >
          {from.length}/70
        </div>

        <textarea
          rows="3"
          placeholder="Tulis ucapan & doa... *"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={styles.textarea}
        />
        <div
          className={`${styles.counter} ${
            message.length > 300 || (message.length > 0 && message.length < 5)
              ? styles.overLimit
              : ""
          }`}
        >
          {message.length}/300
        </div>

        <button
          onClick={handleSubmit}
          className={styles.submitBtn}
          disabled={loading}
        >
          {loading ? "Mengirim..." : "Kirim Ucapan"}
        </button>
      </div>

      <hr className={styles.divider} />

      <div
        className={`${styles.wishList} ${
          animating ? styles.wishListAnimating : ""
        }`}
        ref={wishListRef}
      >
        {paginatedWishes.map((wish, index) => (
          <div
            key={wish.id}
            className={styles.wishCard}
            style={{
              animationDelay: `${index * 0.15}s`,
            }}
          >
            <p className={styles.wishSender}>
              <strong>
                {wish.name}
                {wish.from && ` dari ${wish.from}`}
              </strong>
            </p>
            <p className={styles.wishMessage}>
              <em>&quot;{wish.message}&quot;</em>
            </p>

            <p className={styles.wishTime}>
              {wish.timestamp?.toDate?.().toLocaleString("id-ID", {
                dateStyle: "medium",
                timeStyle: "short",
              })}
            </p>
          </div>
        ))}
      </div>

      <div className={styles.paginationContainer}>
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          className={styles.paginationButton}
          disabled={currentPage === 1}
        >
          {"<"}
        </button>

        <span className={styles.pageNumber}>
          {currentPage} / {Math.ceil(wishes.length / wishesPerPage)}
        </span>

        <button
          onClick={() => handlePageChange(currentPage + 1)}
          className={styles.paginationButton}
          disabled={currentPage === Math.ceil(wishes.length / wishesPerPage)}
        >
          {">"}
        </button>
      </div>
    </section>
  );
}
