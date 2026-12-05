import { NextRequest, NextResponse } from "next/server";
import { getAdminStorage } from "@/lib/firebase";

export async function POST(request: NextRequest) {
  try {
    console.log("POST /api/admin/upload-image - Starting upload");
    const storage = getAdminStorage();
    if (!storage) {
      console.error("Firebase Admin Storage not initialized - check credentials and FIREBASE_STORAGE_BUCKET");
      return NextResponse.json(
        { error: "Firebase Storage not configured. Check FIREBASE_STORAGE_BUCKET in .env.local" },
        { status: 503 }
      );
    }

    console.log("Firebase Storage initialized, bucket:", storage.bucket().name);

    const formData = await request.formData();
    const file = formData.get("file") as File;
    const path = formData.get("path") as string; // e.g., "hero", "products/coconut-husks", "about/hero"

    console.log("File received:", file?.name, file?.type, file?.size);
    console.log("Upload path:", path);

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      );
    }

    if (!path) {
      return NextResponse.json(
        { error: "No path provided" },
        { status: 400 }
      );
    }

    // Validate file type
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/svg+xml"];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Invalid file type. Allowed: JPEG, PNG, WebP, SVG" },
        { status: 400 }
      );
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: "File too large. Max size: 5MB" },
        { status: 400 }
      );
    }

    // Generate unique filename
    const timestamp = Date.now();
    const extension = file.name.split(".").pop() || "jpg";
    const filename = `${timestamp}.${extension}`;
    const fullPath = `site-images/${path}/${filename}`;

    console.log("Uploading to:", fullPath);

    // Upload to Firebase Storage
    const bucket = storage.bucket();
    const fileRef = bucket.file(fullPath);

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    await fileRef.save(buffer, {
      metadata: {
        contentType: file.type,
        cacheControl: "public, max-age=31536000",
      },
    });

    console.log("File saved to bucket, making public...");

    // Make file publicly accessible
    await fileRef.makePublic();

    // Get public URL
    const publicUrl = `https://storage.googleapis.com/${bucket.name}/${fullPath}`;

    console.log("Upload successful:", publicUrl);

    return NextResponse.json({
      success: true,
      url: publicUrl,
      path: fullPath,
    });
  } catch (error) {
    console.error("Upload failed:", error);
    return NextResponse.json(
      { error: `Failed to upload image: ${error instanceof Error ? error.message : "Unknown error"}` },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    console.log("DELETE /api/admin/upload-image - Deleting file");
    const storage = getAdminStorage();
    if (!storage) {
      console.error("Firebase Admin Storage not initialized");
      return NextResponse.json(
        { error: "Firebase Storage not configured" },
        { status: 503 }
      );
    }

    const { searchParams } = new URL(request.url);
    const path = searchParams.get("path");

    if (!path) {
      return NextResponse.json(
        { error: "No path provided" },
        { status: 400 }
      );
    }

    console.log("Deleting:", path);

    const bucket = storage.bucket();
    const fileRef = bucket.file(path);
    await fileRef.delete();

    console.log("Delete successful");
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete failed:", error);
    return NextResponse.json(
      { error: `Failed to delete image: ${error instanceof Error ? error.message : "Unknown error"}` },
      { status: 500 }
    );
  }
}