// src/components/RsvpForm.js
import { useState } from "react";
import toast from "react-hot-toast";
import styles from "@/styles/RsvpForm.module.css";
import { saveRsvp } from "@/service/rsvp";

export default function RsvpForm() {
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("");
  const [attendance, setAttendance] = useState("Hadir");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || name.length < 3 || name.length > 50) {
      return toast.error("Nama harus 3–50 huruf.");
    }
    if (!/^[A-Za-zÀ-ÖØ-öø-ÿ\s'.-]+$/.test(name)) {
      return toast.error("Nama hanya boleh huruf dan spasi.");
    }

    if (attendance === "Hadir" && !guests) {
      return toast.error("Pilih jumlah tamu.");
    }

    const guestCount = attendance === "Tidak Hadir" ? 0 : parseInt(guests);

    setLoading(true);
    try {
      const res = await saveRsvp(name, guestCount, attendance);
      if (!res.ok) throw new Error("Gagal menyimpan RSVP");
      toast.success("Konfirmasi berhasil terkirim!");
      setName("");
      setGuests("");
      setAttendance("Hadir");
    } catch (err) {
      toast.error(err.message || "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={styles.rsvpSection} id="rsvp">
      <h2 className={styles.title}>Konfirmasi Kehadiran</h2>
      <p className={styles.subtitle}>
        Merupakan suatu kehormatan dan kebahagiaan bagi kami sekeluarga apabila
        Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada
        kedua mempelai. Atas kehadiran serta doa restu, kami ucapkan terima
        kasih.
      </p>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nama Tamu"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={styles.input}
        />

        <select
          value={attendance}
          onChange={(e) => setAttendance(e.target.value)}
          className={styles.select}
        >
          <option value="Hadir">Hadir</option>
          <option value="Tidak Hadir">Tidak Hadir</option>
        </select>

        <select
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className={styles.select}
          disabled={attendance === "Tidak Hadir"}
        >
          <option value="">Jumlah Tamu</option> {/* tetap pilih-able */}
          <option value="1">1 orang</option>
          <option value="2">2 orang</option>
          <option value="3">3 orang</option>
        </select>

        <button type="submit" className={styles.button} disabled={loading}>
          {loading ? "Mengirim..." : "Kirim Konfirmasi"}
        </button>
      </form>
    </section>
  );
}
