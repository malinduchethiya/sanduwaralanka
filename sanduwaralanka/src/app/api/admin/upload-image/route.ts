import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    console.log("POST /api/admin/upload-image - Converting to base64");

    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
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

    // Validate file size (max 5MB for base64 storage)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: "File too large. Max size: 5MB for base64 storage" },
        { status: 400 }
      );
    }

    // Convert to base64
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64 = buffer.toString("base64");
    const dataUrl = `data:${file.type};base64,${base64}`;

    console.log("Image converted to base64, size:", Math.round(base64.length / 1024), "KB");

    return NextResponse.json({
      success: true,
      url: dataUrl,  // This is the base64 data URL
      mimeType: file.type,
      size: base64.length,
    });
  } catch (error) {
    console.error("Base64 conversion failed:", error);
    return NextResponse.json(
      { error: `Failed to process image: ${error instanceof Error ? error.message : "Unknown error"}` },
      { status: 500 }
    );
  }
}