export async function onRequestPost(context: { request: Request }) {
  try {
    const formData = await context.request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return new Response(JSON.stringify({ error: "No file provided" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Validate file type
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/svg+xml"];
    if (!allowedTypes.includes(file.type)) {
      return new Response(JSON.stringify({ error: "Invalid file type. Allowed: JPEG, PNG, WebP, SVG" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Validate file size (max 5MB for base64 storage)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      return new Response(JSON.stringify({ error: "File too large. Max size: 5MB for base64 storage" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Convert to base64
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64 = buffer.toString("base64");
    const dataUrl = `data:${file.type};base64,${base64}`;

    return new Response(JSON.stringify({
      success: true,
      url: dataUrl,
      mimeType: file.type,
      size: base64.length,
    }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Base64 conversion failed:", error);
    return new Response(JSON.stringify({ error: `Failed to process image: ${error instanceof Error ? error.message : "Unknown error"}` }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}