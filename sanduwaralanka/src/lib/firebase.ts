import { initializeApp, getApps, cert, App } from "firebase-admin/app";
import { getFirestore, Firestore as AdminFirestore } from "firebase-admin/firestore";

// ============================================
// SERVER-SIDE FIREBASE ADMIN SDK (Firestore only)
// ============================================

let adminApp: App | null = null;

export function getFirebaseAdmin(): App | null {
  // Return existing app if already initialized
  if (getApps().length > 0) {
    adminApp = getApps()[0];
    return adminApp;
  }

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  // Debug: Log all env vars being read
  console.log("[Firebase Admin] Environment variables read:", {
    FIREBASE_PROJECT_ID: projectId ? "SET" : "MISSING",
    FIREBASE_CLIENT_EMAIL: clientEmail ? "SET" : "MISSING",
    FIREBASE_PRIVATE_KEY: privateKey ? "SET" : "MISSING",
  });

  // Validate required credentials
  if (!projectId || !clientEmail || !privateKey) {
    console.error("[Firebase Admin] Missing required credentials. Check .env.local for:");
    console.error("  - FIREBASE_PROJECT_ID");
    console.error("  - FIREBASE_CLIENT_EMAIL");
    console.error("  - FIREBASE_PRIVATE_KEY");
    return null;
  }

  console.log("[Firebase Admin] Initializing with:", { projectId });

  // Initialize Admin SDK - connects to default Firestore database automatically
  adminApp = initializeApp({
    credential: cert({
      projectId: projectId!,
      clientEmail: clientEmail!,
      privateKey: privateKey!,
    }),
  });

  return adminApp;
}

/**
 * Get Firestore instance connected to the DEFAULT database
 * No database ID needed - uses default database "(default)" automatically
 */
export function getAdminDb(): AdminFirestore | null {
  const app = getFirebaseAdmin();
  if (!app) return null;
  // Uses default database "(default)" automatically
  return getFirestore(app);
}

// ============================================
// CLIENT-SIDE FIREBASE SDK (Browser - Firestore only)
// ============================================
import {
  initializeApp as initializeClientApp,
  getApps as getClientApps,
  FirebaseApp
} from "firebase/app";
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
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  };

  const hasConfig = Object.values(firebaseConfig).every(v => v && v.length > 0);
  if (!hasConfig) {
    console.warn("[Firebase Client] Config incomplete. Check NEXT_PUBLIC_FIREBASE_* env vars.");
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

  clientDb = getClientFirestore(app); // Uses default database
  return clientDb;
}