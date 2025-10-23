// src/pages/api/saveRsvp.js
import { db } from "@/lib/firebaseConfig";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Metode tidak diizinkan" });
  }

  try {
    const { name, guests, attendance } = req.body;
    console.log("📩 Data diterima:", { name, guests, attendance });

    if (!name || typeof guests === "undefined" || !attendance) {
      console.log("❌ Data tidak lengkap");
      return res.status(400).json({ error: "Data tidak lengkap" });
    }

    console.log("🔥 Menulis ke Firestore...");
    await addDoc(collection(db, "rsvp"), {
      name,
      guests,
      attendance,
      createdAt: serverTimestamp(),
    });

    console.log("✅ RSVP tersimpan!");
    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("💥 Error di server:", error);
    return res
      .status(500)
      .json({ error: "Gagal menyimpan ke database", details: error.message });
  }
}
