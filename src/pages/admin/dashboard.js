import { useEffect, useState } from "react";
import { db } from "@/lib/firebaseConfig";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { useRouter } from "next/router";
import styles from "./AdminDashboard.module.css";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/lib/firebaseConfig";

export default function AdminDashboard() {
  const router = useRouter();
  const [rsvps, setRsvps] = useState([]);
  const [loading, setLoading] = useState(true);

  const [user, setUser] = useState(null);
  const [authChecking, setAuthChecking] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthChecking(false);
      if (!u) {
        router.replace("/admin/login");
      }
    });
    return () => unsubscribe();
  }, [router]);

  useEffect(() => {
    if (!user) return;
    const fetchRsvps = async () => {
      try {
        const snapshot = await getDocs(collection(db, "rsvp"));
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setRsvps(data);
      } catch (err) {
        console.error("Gagal ambil RSVP:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchRsvps();
  }, [user]);

  const handleDelete = async (id) => {
    if (!confirm("Yakin mau hapus data ini?")) return;
    try {
      await deleteDoc(doc(db, "rsvp", id));
      setRsvps((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      console.error("Gagal hapus data:", err);
    }
  };

  // logout handler
  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.replace("/admin/login");
    } catch (err) {
      console.error("Logout gagal:", err);
    }
  };

  // 🔹 Hitung statistik
  const total = rsvps.length;
  const hadir = rsvps.filter((r) => r.attendance === "Hadir").length;
  const tidakHadir = rsvps.filter((r) => r.attendance === "Tidak Hadir").length;
  // jumlah tamu (hanya yang hadir dihitung; jika rsvp.guests string -> parseInt)
  const totalTamu = rsvps.reduce((sum, r) => {
    if (r.attendance !== "Hadir") return sum;
    const n = Number(r.guests) || 0;
    return sum + n;
  }, 0);

  return (
    <div className={styles.container}>
      <aside className={styles.sidebar}>
        <h2 className={styles.logo}>🎉 Admin</h2>
        <nav>
          <ul>
            <li
              className={
                router.pathname === "/admin/dashboard" ? styles.active : ""
              }
              onClick={() => router.push("/admin/dashboard")}
            >
              Dashboard
            </li>
            <li
              className={
                router.pathname === "/admin/guests" ? styles.active : ""
              }
              onClick={() => router.push("/admin/guests")}
            >
              Daftar Tamu
            </li>
            <li onClick={() => router.push("/")}>Lihat Undangan</li>
            <li onClick={handleLogout}>Logout</li>
          </ul>
        </nav>
      </aside>

      <main className={styles.main}>
        <header className={styles.header}>
          <h1>Dashboard RSVP</h1>
        </header>

        {/* 🔹 Statistik ringkas */}
        <div className={styles.stats}>
          <div className={styles.statCard}>
            <h3>Total RSVP</h3>
            <p>{total}</p>
          </div>

          <div className={styles.statCard}>
            <h3>Hadir</h3>
            <p>{hadir}</p>
          </div>

          <div className={styles.statCard}>
            <h3>Tidak Hadir</h3>
            <p>{tidakHadir}</p>
          </div>

          <div className={styles.statCard}>
            <h3>Total Tamu</h3>
            <p>{totalTamu}</p>
          </div>
        </div>

        {loading ? (
          <p>Loading data...</p>
        ) : rsvps.length === 0 ? (
          <p>Belum ada RSVP masuk.</p>
        ) : (
          <div className={styles.card}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Nama</th>
                  <th>Tamu</th>
                  <th>Kehadiran</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {rsvps.map((rsvp) => (
                  <tr key={rsvp.id}>
                    <td>{rsvp.name}</td>
                    <td>{rsvp.guests}</td>
                    <td>{rsvp.attendance}</td>
                    <td>
                      <button
                        onClick={() => handleDelete(rsvp.id)}
                        className={styles.deleteBtn}
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
