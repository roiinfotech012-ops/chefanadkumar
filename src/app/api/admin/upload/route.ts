import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { saveUploadedMedia } from "@/lib/db";
import { putVercelBlob } from "@/lib/vercel-blob";

export const dynamic = "force-dynamic";

const ALLOWED_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"]);
const MIME_BY_EXT: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
};
const MAX_FILE_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB

export async function POST(req: NextRequest) {
  const session = await isAdminAuthenticated();
  if (!session.authenticated) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { success: false, message: "No image file provided." },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { success: false, message: "Image exceeds maximum size of 15MB." },
        { status: 400 }
      );
    }

    const originalName = file.name || "image.jpg";
    const ext = path.extname(originalName).toLowerCase() || ".jpg";
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      return NextResponse.json(
        {
          success: false,
          message: "Unsupported file type. Allowed: JPG, JPEG, PNG, WEBP, AVIF, GIF.",
        },
        { status: 400 }
      );
    }

    const baseName =
      path
        .basename(originalName, ext)
        .toLowerCase()
        .replace(/[^a-z0-9-_]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 48) || "upload";

    const fileName = `${Date.now()}-${baseName}${ext}`;
    const contentType = MIME_BY_EXT[ext] || file.type || "application/octet-stream";

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // 1. Save to local disk (safe on read-only serverless/container hosts)
    let diskSaved = false;
    try {
      const uploadDir = path.join(process.cwd(), "public", "images", "uploads");
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }
      fs.writeFileSync(path.join(uploadDir, fileName), buffer);
      diskSaved = true;
    } catch (diskErr) {
      console.warn("[Upload] Disk write skipped (read-only or restricted host):", diskErr);
    }

    // 2. Save to PostgreSQL uploaded_media table so images survive restarts & redeploys
    const dbResult = await saveUploadedMedia(fileName, contentType, buffer);

    // 3. Save to Vercel Blob (persistent CDN storage on Vercel / serverless hosts)
    const blobResult = await putVercelBlob(
      `uploads/${fileName}`,
      buffer,
      contentType,
      { cacheMaxAgeSeconds: 31536000 }
    );

    if (!diskSaved && !dbResult.saved && !blobResult.ok) {
      return NextResponse.json(
        {
          success: false,
          message: `Upload storage failed (${blobResult.error || dbResult.error || "check permissions / storage"}).`,
        },
        { status: 500 }
      );
    }

    // Prefer permanent Vercel Blob CDN URL when running on serverless without disk/PG, else /api/uploads/<fileName>
    const publicUrl =
      !diskSaved && !dbResult.saved && blobResult.url
        ? blobResult.url
        : `/api/uploads/${fileName}`;

    return NextResponse.json({
      success: true,
      url: publicUrl,
      blobUrl: blobResult.url,
      fileName,
      size: file.size,
      diskSaved,
      dbSaved: dbResult.saved,
      blobSaved: blobResult.ok,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Image upload failed.";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}
