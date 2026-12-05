import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase";

const COLLECTION = "site_config";
const DOC_ID = "main";

export async function GET() {
  try {
    const db = getAdminDb();
    if (!db) {
      return NextResponse.json(
        { error: "Firebase not configured" },
        { status: 503 }
      );
    }

    const doc = await db.collection(COLLECTION).doc(DOC_ID).get();
    if (!doc.exists) {
      return NextResponse.json({ data: null });
    }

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
    const db = getAdminDb();
    if (!db) {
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

    await db.collection(COLLECTION).doc(DOC_ID).set({
      ...data,
      updatedAt: new Date().toISOString(),
    }, { merge: true });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to save config:", error);
    return NextResponse.json(
      { error: "Failed to save configuration" },
      { status: 500 }
    );
  }
}