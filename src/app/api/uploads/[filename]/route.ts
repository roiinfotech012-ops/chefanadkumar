import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { getUploadedMedia } from "@/lib/db";
import { getVercelBlobBuffer } from "@/lib/vercel-blob";

export const dynamic = "force-dynamic";

const MIME_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".pdf": "application/pdf",
  ".ppt": "application/vnd.ms-powerpoint",
  ".pptx":
    "application/vnd.openxmlformats-officedocument.presentationml.presentation",
};

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ filename: string }> }
) {
  const { filename } = await context.params;

  // Prevent path traversal — allow only single safe filename segment
  const safeName = path.basename(filename);
  if (!safeName || safeName !== filename || safeName.includes("..")) {
    return NextResponse.json({ error: "Invalid filename" }, { status: 400 });
  }

  const filePath = path.join(
    process.cwd(),
    "public",
    "images",
    "uploads",
    safeName
  );

  // 1. Fast path: serve from local disk if present
  if (fs.existsSync(filePath)) {
    const ext = path.extname(safeName).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";
    const fileBuffer = fs.readFileSync(filePath);

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  }

  // 2. Fallback: serve from PostgreSQL uploaded_media (for live hosts / containers / after redeploys)
  const dbMedia = await getUploadedMedia(safeName);
  if (dbMedia) {
    return new NextResponse(new Uint8Array(dbMedia.data), {
      status: 200,
      headers: {
        "Content-Type": dbMedia.contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  }

  // 3. Fallback: serve from Vercel Blob storage
  const blobMedia = await getVercelBlobBuffer(`uploads/${safeName}`);
  if (blobMedia) {
    return new NextResponse(new Uint8Array(blobMedia.data), {
      status: 200,
      headers: {
        "Content-Type": blobMedia.contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  }

  return NextResponse.json({ error: "File not found" }, { status: 404 });
}
