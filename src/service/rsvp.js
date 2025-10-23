// src/service/saveRsvp/route.js
import { db } from "@/lib/firebaseConfig";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export async function saveRsvp(name, guestCount, attendance) {
  try {
    if (!name || typeof guestCount === "undefined" || !attendance) {
      return new Response(JSON.stringify({ error: "Data tidak lengkap" }), {
        status: 400,
      });
    }

    await addDoc(collection(db, "rsvp"), {
      name,
      guests: guestCount,
      attendance,
      createdAt: serverTimestamp(),
    });

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (error) {
    console.error("RSVP Error:", error);
    return new Response(
      JSON.stringify({ error: "Gagal menyimpan ke database" }),
      { status: 500 }
    );
  }
}
