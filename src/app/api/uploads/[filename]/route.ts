import crypto from "node:crypto";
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

function detectContentType(buf: Buffer, filename: string): string {
  if (
    buf.length >= 12 &&
    buf[0] === 0x52 &&
    buf[1] === 0x49 &&
    buf[2] === 0x46 &&
    buf[3] === 0x46 &&
    buf[8] === 0x57 &&
    buf[9] === 0x45 &&
    buf[10] === 0x42 &&
    buf[11] === 0x50
  ) {
    return "image/webp";
  }
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return "image/jpeg";
  }
  if (
    buf.length >= 8 &&
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47
  ) {
    return "image/png";
  }
  if (buf.length >= 6 && buf.subarray(0, 4).toString("ascii") === "GIF8") {
    return "image/gif";
  }
  const ext = path.extname(filename).toLowerCase();
  return MIME_TYPES[ext] || "application/octet-stream";
}

function buildUploadResponse(
  req: NextRequest,
  buffer: Buffer,
  contentType: string
) {
  const etag = `"${crypto.createHash("sha1").update(buffer).digest("hex").slice(0, 16)}"`;
  if (req.headers.get("if-none-match") === etag) {
    return new NextResponse(null, {
      status: 304,
      headers: {
        ETag: etag,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  }

  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Content-Length": String(buffer.length),
      ETag: etag,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}

export async function GET(
  req: NextRequest,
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

  // 1. Fast async disk path
  try {
    const fileBuffer = await fs.promises.readFile(filePath);
    const contentType = detectContentType(fileBuffer, safeName);
    return buildUploadResponse(req, fileBuffer, contentType);
  } catch {
    // not on disk, fall through to DB / Blob
  }

  // 2. Fallback: serve from PostgreSQL uploaded_media
  const dbMedia = await getUploadedMedia(safeName);
  if (dbMedia) {
    const contentType = detectContentType(dbMedia.data, safeName) || dbMedia.contentType;
    return buildUploadResponse(req, dbMedia.data, contentType);
  }

  // 3. Fallback: serve from Vercel Blob storage if configured
  const blobMedia = await getVercelBlobBuffer(`uploads/${safeName}`);
  if (blobMedia) {
    const contentType = detectContentType(blobMedia.data, safeName) || blobMedia.contentType;
    return buildUploadResponse(req, blobMedia.data, contentType);
  }

  return NextResponse.json({ error: "File not found" }, { status: 404 });
}
