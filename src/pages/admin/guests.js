import { useEffect, useState } from "react";
import { db } from "@/lib/firebaseConfig";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { useRouter } from "next/router";
import styles from "./AdminGuests.module.css";

export default function AdminGuests() {
  const router = useRouter();
  const [guests, setGuests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [search, setSearch] = useState("");

  // Ambil data tamu
  useEffect(() => {
    const fetchGuests = async () => {
      try {
        const snapshot = await getDocs(collection(db, "guests"));
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setGuests(data);
      } catch (err) {
        console.error("Gagal ambil data tamu:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchGuests();
  }, []);

  // Bikin slug otomatis dari nama
  const generateSlug = (text) =>
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");

  const normalizePhoneForWa = (phone) => {
    if (!phone) return "";
    let num = phone.replace(/\D/g, "");
    if (num.startsWith("0")) {
      num = "62" + num.slice(1);
    } else if (num.startsWith("8")) {
      num = "62" + num;
    } else if (num.startsWith("+")) {
      num = num.slice(1);
    }
    return num;
  };

  // Tambah tamu
  const handleAddGuest = async (e) => {
    e.preventDefault();
    if (!name) return alert("Isi nama tamu dulu!");

    const slug = generateSlug(name);
    const waNormalized = normalizePhoneForWa(whatsapp);

    try {
      const docRef = await addDoc(collection(db, "guests"), {
        name,
        slug,
        whatsapp: waNormalized || "",
        invitedAt: serverTimestamp(),
      });
      setGuests((prev) => [
        ...prev,
        { id: docRef.id, name, slug, whatsapp: waNormalized || "" },
      ]);
      setName("");
      setWhatsapp("");
    } catch (err) {
      console.error("Gagal tambah tamu:", err);
    }
  };

  // Hapus tamu
  const handleDelete = async (id) => {
    if (!confirm("Yakin mau hapus tamu ini?")) return;
    try {
      await deleteDoc(doc(db, "guests", id));
      setGuests((prev) => prev.filter((g) => g.id !== id));
    } catch (err) {
      console.error("Gagal hapus tamu:", err);
    }
  };

  // Copy link personal
  const handleCopyLink = (slug) => {
    const url = `${window.location.origin}/?to=${slug}`;
    navigator.clipboard.writeText(url);
    alert("Link berhasil disalin: " + url);
  };

  const handleSendWhatsApp = (guest) => {
    const number = guest.whatsapp || "";
    if (!number) return alert("Nomor WhatsApp belum disetel untuk tamu ini.");
    const waNum = normalizePhoneForWa(number);
    const inviteUrl = `${window.location.origin}/?to=${guest.slug}`;

    // Sesuaikan teks di bawah sesuai kebutuhan
    const text = `Kepada Ysh. ${guest.name},\n
    
    Salam Sejahtera Bagi Kita Semua.\n
    
    Tuhan membuat segala sesuatu indah pada waktunya dan mempersatukan kami dalam suatu ikatan pernikahan kudus, 
    semoga Tuhan memberkati dalam mengiringi pernikahan kami. Tanpa mengurangi rasa hormat, 
    perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara kami.
    Silakan buka undanganmu di ${inviteUrl}\n
    
    Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan 
    memberikan doa restu pada acara pernikahan kami.\n

    Mohon maaf perihal undangan hanya di bagikan melalui pesan ini.\n

    Terima kasih banyak atas perhatiannya.`;

    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${waNum}?text=${encoded}`, "_blank");
  };

  return (
    <div className={styles.container}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <h2 className={styles.logo}>🎉 Admin</h2>
        <nav>
          <ul>
            <li onClick={() => router.push("/admin/dashboard")}>Dashboard</li>
            <li
              className={
                router.pathname === "/admin/guests" ? styles.active : ""
              }
            >
              Daftar Tamu
            </li>
            <li onClick={() => router.push("/")}>Lihat Undangan</li>
            <li onClick={() => router.push("/admin/login")}>Logout</li>
          </ul>
        </nav>
      </aside>

      {/* Main */}
      <main className={styles.main}>
        <h1 className={styles.title}>Daftar Tamu</h1>

        {/* Form tambah tamu */}
        <form onSubmit={handleAddGuest} className={styles.form}>
          <input
            type="text"
            placeholder="Nama tamu"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            placeholder="WhatsApp (contoh: 0812xxxx atau +62812xxxx)"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
          />
          <button type="submit">Tambah</button>
        </form>

        <div className={styles.searchBox}>
          <input
            type="text"
            placeholder="Cari tamu (nama atau slug)..."
            value={search}
            onChange={(e) => setSearch(e.target.value.toLowerCase())}
          />
        </div>

        {/* List tamu */}
        {loading ? (
          <p>Loading...</p>
        ) : guests.length === 0 ? (
          <p>Belum ada tamu.</p>
        ) : (
          <div className={styles.card}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>No</th>
                  <th>Nama</th>
                  <th>Slug</th>
                  <th>Link</th>
                  <th>WhatsApp</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {guests
                  // filter sesuai keyword
                  .filter(
                    (guest) =>
                      guest.name.toLowerCase().includes(search) ||
                      guest.slug.toLowerCase().includes(search)
                  )
                  // sort: prioritas nama/slug yang diawali keyword
                  .sort((a, b) => {
                    if (!search) return 0;
                    const nameA = a.name.toLowerCase();
                    const nameB = b.name.toLowerCase();
                    const slugA = a.slug.toLowerCase();
                    const slugB = b.slug.toLowerCase();

                    const aStarts =
                      nameA.startsWith(search) || slugA.startsWith(search)
                        ? 1
                        : 0;
                    const bStarts =
                      nameB.startsWith(search) || slugB.startsWith(search)
                        ? 1
                        : 0;

                    if (aStarts !== bStarts) return bStarts - aStarts;
                    return nameA.length - nameB.length;
                  })
                  .map((guest, index) => {
                    const highlightText = (text) => {
                      if (!search) return text;
                      const regex = new RegExp(`(${search})`, "gi");
                      return text.replace(regex, "<mark>$1</mark>");
                    };

                    return (
                      <tr key={guest.id}>
                        <td>{index + 1}</td>
                        <td
                          dangerouslySetInnerHTML={{
                            __html: highlightText(guest.name),
                          }}
                        />
                        <td
                          dangerouslySetInnerHTML={{
                            __html: highlightText(guest.slug),
                          }}
                        />
                        <td>
                          <button onClick={() => handleCopyLink(guest.slug)}>
                            Copy Link
                          </button>
                        </td>
                        <td>{guest.whatsapp || "-"}</td>
                        <td>
                          <button
                            onClick={() => handleSendWhatsApp(guest)}
                            className={styles.whatsBtn}
                            disabled={!guest.whatsapp}
                          >
                            Kirim WA
                          </button>{" "}
                          <button
                            onClick={() => handleDelete(guest.id)}
                            className={styles.deleteBtn}
                          >
                            Hapus
                          </button>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
