import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getFirestore, Firestore } from "firebase-admin/firestore";

const COLLECTION = "site_config";
const DOC_ID = "main";

let adminDb: Firestore | null = null;

function getAdminDb(): Firestore | null {
  if (adminDb) return adminDb;

  const projectId = (globalThis as any).FIREBASE_PROJECT_ID;
  const clientEmail = (globalThis as any).FIREBASE_CLIENT_EMAIL;
  const privateKey = (globalThis as any).FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!projectId || !clientEmail || !privateKey) {
    console.error("Missing Firebase credentials");
    return null;
  }

  if (getApps().length === 0) {
    initializeApp({
      credential: cert({
        projectId,
        clientEmail,
        privateKey,
      }),
    });
  }

  adminDb = getFirestore();
  return adminDb;
}

export async function onRequestGet(context: { env: any }) {
  const db = getAdminDb();
  if (!db) {
    return new Response(JSON.stringify({ error: "Firebase not configured" }), {
      status: 503,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const doc = await db.collection(COLLECTION).doc(DOC_ID).get();
    if (!doc.exists) {
      return new Response(JSON.stringify({ data: null }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ data: doc.data() }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Failed to fetch config:", error);
    return new Response(JSON.stringify({ error: "Failed to fetch configuration" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export async function onRequestPost(context: { env: any; request: Request }) {
  const db = getAdminDb();
  if (!db) {
    return new Response(JSON.stringify({ error: "Firebase not configured" }), {
      status: 503,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const body = await context.request.json();
    const { data } = body;

    if (!data) {
      return new Response(JSON.stringify({ error: "Missing data in request body" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    await db.collection(COLLECTION).doc(DOC_ID).set({
      ...data,
      updatedAt: new Date().toISOString(),
    }, { merge: true });

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Failed to save config:", error);
    return new Response(JSON.stringify({ error: "Failed to save configuration" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}