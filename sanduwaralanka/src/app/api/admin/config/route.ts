import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase";

const COLLECTION = "site_config";
const DOC_ID = "main";

export async function GET() {
  try {
    console.log("GET /api/admin/config - Attempting to connect to Firestore");
    const db = getAdminDb();
    if (!db) {
      console.error("Firebase Admin DB not initialized - check credentials");
      return NextResponse.json(
        { error: "Firebase not configured" },
        { status: 503 }
      );
    }

    console.log("Firestore connected, fetching document:", COLLECTION, "/", DOC_ID);
    const doc = await db.collection(COLLECTION).doc(DOC_ID).get();
    if (!doc.exists) {
      console.log("Document does not exist yet");
      return NextResponse.json({ data: null });
    }

    console.log("Document fetched successfully");
    return NextResponse.json({ data: doc.data() });
  } catch (error) {
    console.error("Failed to fetch config:", error);
    return NextResponse.json(
      { error: "Failed to fetch configuration" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    console.log("POST /api/admin/config - Attempting to save to Firestore");
    const db = getAdminDb();
    if (!db) {
      console.error("Firebase Admin DB not initialized - check credentials");
      return NextResponse.json(
        { error: "Firebase not configured" },
        { status: 503 }
      );
    }

    const body = await request.json();
    const { data } = body;

    if (!data) {
      return NextResponse.json(
        { error: "Missing data in request body" },
        { status: 400 }
      );
    }

    console.log("Saving to Firestore:", COLLECTION, "/", DOC_ID);
    await db.collection(COLLECTION).doc(DOC_ID).set({
      ...data,
      updatedAt: new Date().toISOString(),
    }, { merge: true });

    console.log("Save successful");
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to save config:", error);
    return NextResponse.json(
      { error: "Failed to save configuration" },
      { status: 500 }
    );
  }
}