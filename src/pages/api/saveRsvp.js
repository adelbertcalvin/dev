// src/pages/api/saveRsvp.js
import { db } from "@/lib/firebaseConfig";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Metode tidak diizinkan" });
  }

  const { name, guests, attendance } = req.body;

  // Ubah validasi: pastikan name & attendance wajib, guests bisa 0
  if (!name || typeof guests === "undefined" || !attendance) {
    return res.status(400).json({ error: "Data tidak lengkap" });
  }

  try {
    await addDoc(collection(db, "rsvp"), {
      name,
      guests,
      attendance,
      createdAt: serverTimestamp(),
    });
    res.status(200).json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Gagal menyimpan ke database" });
  }
}
