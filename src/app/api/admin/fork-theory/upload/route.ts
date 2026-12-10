import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { saveUploadedMedia } from "@/lib/db";
import { putVercelBlob } from "@/lib/vercel-blob";
import {
  getForkTheoryData,
  saveForkTheoryData,
} from "@/lib/fork-theory-store";
import type { ForkTheoryPageItem } from "@/lib/fork-theory-types";

export const dynamic = "force-dynamic";

const execFileAsync = promisify(execFile);

const MAX_DOC_BYTES = 50 * 1024 * 1024; // 50MB
const ALLOWED_DOC_EXTS = new Set([".pdf", ".ppt", ".pptx"]);

const MIME_BY_EXT: Record<string, string> = {
  ".pdf": "application/pdf",
  ".ppt": "application/vnd.ms-powerpoint",
  ".pptx":
    "application/vnd.openxmlformats-officedocument.presentationml.presentation",
};

async function tryConvertPptToPdf(
  inputPath: string,
  outDir: string
): Promise<string | null> {
  const binaries =
    process.platform === "win32"
      ? ["soffice", "soffice.exe"]
      : ["soffice", "libreoffice"];

  for (const bin of binaries) {
    try {
      await execFileAsync(
        bin,
        ["--headless", "--convert-to", "pdf", "--outdir", outDir, inputPath],
        { timeout: 60_000 }
      );
      const pdfName = `${path.basename(inputPath, path.extname(inputPath))}.pdf`;
      const pdfPath = path.join(outDir, pdfName);
      if (fs.existsSync(pdfPath)) return pdfPath;
    } catch {
      // try next binary
    }
  }
  return null;
}

async function tryRenderPdfToJpegs(
  pdfPath: string,
  outDir: string
): Promise<string[]> {
  // 1. Try Python PyMuPDF (fast, crisp 1920px wide JPEGs)
  const pyScript = [
    "import sys, os, pymupdf",
    "doc = pymupdf.open(sys.argv[1])",
    "out_dir = sys.argv[2]",
    "for i, page in enumerate(doc):",
    "    scale = min(2.4, 1920.0 / max(page.rect.width, 1.0))",
    "    pix = page.get_pixmap(matrix=pymupdf.Matrix(scale, scale), alpha=False)",
    "    out = os.path.join(out_dir, f'page-{i+1:02d}.jpg')",
    "    pix.save(out, 'jpeg', jpg_quality=88)",
    "print(len(doc))",
  ].join("\n");

  const pyBins = process.platform === "win32" ? ["python", "python3"] : ["python3", "python"];
  for (const pyBin of pyBins) {
    try {
      await execFileAsync(pyBin, ["-c", pyScript, pdfPath, outDir], {
        timeout: 90_000,
      });
      const files = fs
        .readdirSync(outDir)
        .filter((f) => /^page-\d+\.jpg$/i.test(f))
        .sort();
      if (files.length > 0) {
        return files.map((f) => path.join(outDir, f));
      }
    } catch {
      // try next
    }
  }

  // 2. Fallback: pdftoppm (poppler-utils on Linux servers)
  try {
    const prefix = path.join(outDir, "page");
    await execFileAsync(
      "pdftoppm",
      ["-jpeg", "-jpegopt", "quality=88", "-r", "150", pdfPath, prefix],
      { timeout: 90_000 }
    );
    const files = fs
      .readdirSync(outDir)
      .filter((f) => /^page-\d+\.jpg$/i.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    if (files.length > 0) {
      return files.map((f) => path.join(outDir, f));
    }
  } catch {
    // fallback unavailable
  }

  return [];
}

export async function POST(req: NextRequest) {
  const session = await isAdminAuthenticated();
  if (!session.authenticated) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  let tempDir: string | null = null;

  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { success: false, message: "Please select a PDF, PPT, or PPTX file." },
        { status: 400 }
      );
    }

    if (file.size > MAX_DOC_BYTES) {
      return NextResponse.json(
        { success: false, message: "Document exceeds maximum size of 50MB." },
        { status: 400 }
      );
    }

    const originalName = file.name || "Fork_Theory.pdf";
    const ext = path.extname(originalName).toLowerCase();
    if (!ALLOWED_DOC_EXTS.has(ext)) {
      return NextResponse.json(
        {
          success: false,
          message: "Unsupported file type. Please upload a .PDF, .PPT, or .PPTX document.",
        },
        { status: 400 }
      );
    }

    const stamp = Date.now();
    const safeBase =
      path
        .basename(originalName, ext)
        .toLowerCase()
        .replace(/[^a-z0-9-_]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 40) || "fork-theory";

    const docFileName = `${stamp}-${safeBase}${ext}`;
    const docBuffer = Buffer.from(await file.arrayBuffer());
    const uploadDir = path.join(process.cwd(), "public", "images", "uploads");

    try {
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }
      fs.writeFileSync(path.join(uploadDir, docFileName), docBuffer);
    } catch {
      // continue if read-only host
    }

    const docMime = MIME_BY_EXT[ext] || "application/octet-stream";
    await saveUploadedMedia(docFileName, docMime, docBuffer);
    const docBlob = await putVercelBlob(`uploads/${docFileName}`, docBuffer, docMime);

    const documentUrl = docBlob.url || `/api/uploads/${docFileName}`;

    // Convert document pages into book-ready HD JPEGs
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "fork-theory-"));
    const tempInput = path.join(tempDir, `input${ext}`);
    fs.writeFileSync(tempInput, docBuffer);

    let pdfToRender: string | null = ext === ".pdf" ? tempInput : null;
    if (ext === ".ppt" || ext === ".pptx") {
      pdfToRender = await tryConvertPptToPdf(tempInput, tempDir);
    }

    const renderedPages: ForkTheoryPageItem[] = [];
    if (pdfToRender) {
      const renderOutDir = path.join(tempDir, "pages");
      fs.mkdirSync(renderOutDir, { recursive: true });
      const jpegPaths = await tryRenderPdfToJpegs(pdfToRender, renderOutDir);

      for (let i = 0; i < jpegPaths.length; i++) {
        const pageNum = i + 1;
        const pageFileName = `${stamp}-ft-page-${String(pageNum).padStart(2, "0")}.jpg`;
        const pageBuffer = fs.readFileSync(jpegPaths[i]);

        try {
          if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
          }
          fs.writeFileSync(path.join(uploadDir, pageFileName), pageBuffer);
        } catch {
          // continue
        }

        await saveUploadedMedia(pageFileName, "image/jpeg", pageBuffer);
        const pageBlob = await putVercelBlob(
          `uploads/${pageFileName}`,
          pageBuffer,
          "image/jpeg"
        );

        renderedPages.push({
          id: `ft-${stamp}-${pageNum}`,
          number: pageNum,
          label: pageNum === 1 ? "Cover" : `Page ${String(pageNum).padStart(2, "0")}`,
          src: pageBlob.url || `/api/uploads/${pageFileName}`,
        });
      }
    }

    const existing = await getForkTheoryData();
    const updated = {
      ...existing,
      documentName: originalName,
      documentType: (ext === ".pdf" ? "pdf" : "ppt") as "pdf" | "ppt",
      documentUrl,
      pages: renderedPages.length > 0 ? renderedPages : existing.pages,
    };

    const saved = await saveForkTheoryData(updated);
    revalidatePath("/fork-theory");

    const convertedCount = renderedPages.length;
    const message =
      convertedCount > 0
        ? `Uploaded "${originalName}" and converted all ${convertedCount} pages into the live Fork Theory book!`
        : ext === ".pdf"
        ? `Uploaded "${originalName}" (stored for download). Server PDF renderer was unavailable — you can also upload individual slide images below.`
        : `Uploaded "${originalName}" (stored for download). To auto-render PowerPoint slides into the 3D flip book on servers without LibreOffice, export the PPT as PDF and upload the PDF here.`;

    return NextResponse.json({
      success: true,
      data: saved.data,
      convertedCount,
      documentUrl,
      dbSaved: saved.dbSaved,
      fileSaved: saved.fileSaved,
      message,
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Failed to upload Fork Theory document.";
    return NextResponse.json({ success: false, message }, { status: 500 });
  } finally {
    if (tempDir) {
      try {
        fs.rmSync(tempDir, { recursive: true, force: true });
      } catch {
        // ignore cleanup errors
      }
    }
  }
}
