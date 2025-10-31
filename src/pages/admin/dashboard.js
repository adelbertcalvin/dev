import React, { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/router";
import styles from "./AdminDashboard.module.css";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { app, db } from "@/lib/firebaseConfig";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";

const auth = getAuth(app);

export default function AdminDashboard() {
  const router = useRouter();
  const [rsvps, setRsvps] = useState([]);
  const [loading, setLoading] = useState(true);

  // auth state
  const [user, setUser] = useState(null);
  const [authChecking, setAuthChecking] = useState(true);

  // UI state
  const [searchTerm, setSearchTerm] = useState("");
  const [filterAttendance, setFilterAttendance] = useState("all");

  // Auth guard: redirect to /admin/login when not logged in
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthChecking(false);
      if (!u) {
        router.replace("/admin/login");
      }
    });
    return () => unsub();
  }, [router]);

  // Fetch RSVP data only when authenticated
  useEffect(() => {
    if (!user) return;
    let mounted = true;
    const fetchRsvps = async () => {
      try {
        const colName = "rsvp"; // ubah bila koleksi berbeda
        const snap = await getDocs(collection(db, colName));
        const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        if (!mounted) return;
        setRsvps(data);
      } catch (err) {
        console.error("Gagal ambil RSVP:", err);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchRsvps();
    return () => {
      mounted = false;
    };
  }, [user]);

  const handleDelete = async (id) => {
    if (!confirm("Yakin mau hapus data ini?")) return;
    try {
      await deleteDoc(doc(db, "rsvp", id));
      setRsvps((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      console.error("Gagal hapus data:", err);
      alert("Gagal menghapus data. Cek console.");
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.replace("/admin/login");
    } catch (err) {
      console.error("Logout error", err);
    }
  };

  const total = rsvps.length;
  const hadir = rsvps.filter((r) => r.attendance === "Hadir").length;
  const tidakHadir = rsvps.filter((r) => r.attendance === "Tidak Hadir").length;
  const totalTamu = rsvps.reduce((sum, r) => {
    if (r.attendance !== "Hadir") return sum;
    const n = Number(r.guests ?? 0) || 0;
    return sum + n;
  }, 0);

  const filteredRsvps = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return rsvps.filter((r) => {
      if (filterAttendance !== "all" && r.attendance !== filterAttendance)
        return false;
      if (!q) return true;
      const name = String(r.name ?? r.nama ?? r.fullName ?? "").toLowerCase();
      const email = String(r.email ?? r.mail ?? "").toLowerCase();
      const phone = String(
        r.phone ?? r.phoneNumber ?? r.hp ?? ""
      ).toLowerCase();
      return name.includes(q) || email.includes(q) || phone.includes(q);
    });
  }, [rsvps, searchTerm, filterAttendance]);

  if (authChecking) return <p>Memeriksa sesi...</p>;

  return (
    <div className={styles.container}>
      <aside className={styles.sidebar}>
        <h2 className={styles.logo}>Admin</h2>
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

          <div className={styles.headerControls}>
            <input
              type="search"
              placeholder="Cari nama / email / telepon..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={styles.searchInput}
            />
            <select
              value={filterAttendance}
              onChange={(e) => setFilterAttendance(e.target.value)}
              className={styles.filterSelect}
            >
              <option value="all">Semua</option>
              <option value="Hadir">Hadir</option>
              <option value="Tidak Hadir">Tidak Hadir</option>
            </select>
          </div>
        </header>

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
        ) : filteredRsvps.length === 0 ? (
          <p>Tidak ada data yang cocok.</p>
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
                {filteredRsvps.map((rsvp) => (
                  <tr key={rsvp.id}>
                    <td>{rsvp.name ?? rsvp.nama ?? rsvp.fullName ?? "-"}</td>
                    <td>{rsvp.guests ?? "-"}</td>
                    <td>{rsvp.attendance ?? "-"}</td>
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
