// src/app/api/saveRsvp/route.js
import { db } from "@/lib/firebaseConfig";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, guests, attendance } = body;

    if (!name || typeof guests === "undefined" || !attendance) {
      return new Response(JSON.stringify({ error: "Data tidak lengkap" }), {
        status: 400,
      });
    }

    await addDoc(collection(db, "rsvp"), {
      name,
      guests,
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
