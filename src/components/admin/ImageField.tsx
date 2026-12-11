"use client";

import { useRef, useState } from "react";
import { Upload, Loader2, ImageIcon } from "lucide-react";
import { adminFetch } from "@/lib/admin-client-auth";

interface ImageFieldProps {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  aspectClass?: string;
}

const MAX_DIRECT_UPLOAD_BYTES = 220 * 1024; // Compress heavy uploads client-side for fast uploads & crisp fast page loads

async function compressImageIfNeeded(file: File): Promise<File> {
  if (
    file.size <= MAX_DIRECT_UPLOAD_BYTES ||
    file.type === "image/gif" ||
    typeof document === "undefined"
  ) {
    return file;
  }

  try {
    const bitmap = await createImageBitmap(file);
    const maxDim = 1600;
    const scale = Math.min(1, maxDim / Math.max(bitmap.width, bitmap.height));
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      bitmap.close();
      return file;
    }
    ctx.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();

    // Detect if transparent pixels exist; use WebP for transparency, JPEG otherwise for universal social/WhatsApp preview support
    let hasTransparency = false;
    if (file.type === "image/png" || file.type === "image/webp") {
      const pixels = ctx.getImageData(0, 0, width, height).data;
      const step = Math.max(4, Math.floor(pixels.length / 4096) * 4);
      for (let i = 3; i < pixels.length; i += step) {
        if (pixels[i] < 250) {
          hasTransparency = true;
          break;
        }
      }
    }

    const targetMime = hasTransparency ? "image/webp" : "image/jpeg";
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), targetMime, hasTransparency ? 0.85 : 0.84)
    );
    if (!blob || blob.size >= file.size) return file;

    const ext = blob.type === "image/webp" ? "webp" : blob.type === "image/png" ? "png" : "jpg";
    const base = file.name.replace(/\.[^.]+$/, "") || "upload";
    return new File([blob], `${base}.${ext}`, { type: blob.type || targetMime });
  } catch {
    return file;
  }
}

export default function ImageField({
  label,
  value,
  onChange,
  aspectClass = "aspect-video",
}: ImageFieldProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async (file: File) => {
    setError(null);
    setUploading(true);
    try {
      const preparedFile = await compressImageIfNeeded(file);
      const formData = new FormData();
      formData.append("file", preparedFile);
      const res = await adminFetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const rawText = await res.text();
      let json: {
        success?: boolean;
        url?: string;
        message?: string;
      } = {};
      try {
        json = JSON.parse(rawText);
      } catch {
        throw new Error(
          res.status === 413
            ? "Image file is too large for the web server limit (HTTP 413)."
            : `Upload endpoint returned HTTP ${res.status} (non-JSON).`
        );
      }
      if (!res.ok || !json.success || !json.url) {
        throw new Error(json.message || `Upload failed (HTTP ${res.status})`);
      }
      onChange(json.url);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold uppercase tracking-wider text-gold">
        {label}
      </label>

      <div className="flex flex-col sm:flex-row gap-3 items-start">
        <div
          className={`relative w-full sm:w-36 ${aspectClass} rounded-xl overflow-hidden bg-black/60 border border-white/15 shrink-0 flex items-center justify-center`}
        >
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt={label}
              className="w-full h-full object-cover"
            />
          ) : (
            <ImageIcon className="w-6 h-6 text-white/30" />
          )}
        </div>

        <div className="flex-1 w-full space-y-2">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/images/... or https://..."
            className="w-full rounded-lg bg-black/50 border border-white/15 px-3 py-2 text-xs text-white placeholder:text-white/35 focus:border-gold focus:outline-none"
          />

          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void handleUpload(file);
              }}
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gold/15 hover:bg-gold/25 border border-gold/40 text-gold text-xs font-medium transition-colors cursor-pointer disabled:opacity-50"
            >
              {uploading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Upload className="w-3.5 h-3.5" />
              )}
              <span>{uploading ? "Uploading..." : "Upload Image"}</span>
            </button>
            {error && <span className="text-xs text-red-400">{error}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
