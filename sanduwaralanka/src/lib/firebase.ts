import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

// Server-side Firebase Admin SDK (for API routes, server components)
export function getFirebaseAdmin() {
  if (getApps().length > 0) {
    return getApps()[0];
  }

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!projectId || !clientEmail || !privateKey) {
    console.warn("Firebase Admin credentials not configured. Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY in .env.local");
    return null;
  }

  return initializeApp({
    credential: cert({
      projectId,
      clientEmail,
      privateKey,
    }),
  });
}

export function getAdminDb() {
  const app = getFirebaseAdmin();
  if (!app) return null;
  return getFirestore(app);
}

// Client-side Firebase SDK (for browser)
import { initializeApp as initializeClientApp, getApps as getClientApps, FirebaseApp } from "firebase/app";
import { getFirestore as getClientFirestore, Firestore } from "firebase/firestore";

let clientApp: FirebaseApp | null = null;
let clientDb: Firestore | null = null;

export function getFirebaseClient(): FirebaseApp | null {
  if (typeof window === "undefined") return null; // Server-side guard

  if (getClientApps().length > 0) {
    clientApp = getClientApps()[0];
    return clientApp;
  }

  const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  };

  // Check if all required config is present
  const hasConfig = Object.values(firebaseConfig).every(v => v && v.length > 0);
  if (!hasConfig) {
    console.warn("Firebase client config incomplete. Check NEXT_PUBLIC_FIREBASE_* env vars.");
    return null;
  }

  clientApp = initializeClientApp(firebaseConfig);
  return clientApp;
}

export function getClientDb(): Firestore | null {
  if (typeof window === "undefined") return null;
  if (clientDb) return clientDb;

  const app = getFirebaseClient();
  if (!app) return null;

  clientDb = getClientFirestore(app);
  return clientDb;
}