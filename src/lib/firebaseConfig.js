// src/lib/firebaseConfig.js
import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD5KezbfiwpaKZR9kdILvhQz5GczTPyi2Q",
  authDomain: "wedding-invitation-a43d3.firebaseapp.com",
  projectId: "wedding-invitation-a43d3",
  storageBucket: "wedding-invitation-a43d3.firebasestorage.app",
  messagingSenderId: "304589584621",
  appId: "1:304589584621:web:c1b4f5578563eb9e33f4e4",
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];

const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };
