function getBlobToken(): string | null {
  const raw = process.env.BLOB_READ_WRITE_TOKEN?.trim();
  if (!raw) return null;
  return raw.replace(/^['"]|['"]$/g, "").trim() || null;
}

export function hasVercelBlob(): boolean {
  return Boolean(getBlobToken());
}

export async function putVercelBlob(
  pathname: string,
  body: Buffer | Uint8Array | string,
  contentType: string,
  options?: { cacheMaxAgeSeconds?: number }
): Promise<{ ok: boolean; url?: string; error?: string }> {
  const token = getBlobToken();
  if (!token) return { ok: false, error: "BLOB_READ_WRITE_TOKEN not set" };

  try {
    const cleanPath = pathname.replace(/^\/+/, "");
    const payload =
      typeof body === "string"
        ? Buffer.from(body, "utf8")
        : Buffer.isBuffer(body)
        ? body
        : Buffer.from(body);

    const res = await fetch(
      `https://blob.vercel-storage.com/${encodeURI(cleanPath)}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "x-api-version": "7",
          "x-content-type": contentType,
          "x-add-random-suffix": "0",
          "x-allow-overwrite": "1",
          "x-cache-control-max-age": String(
            options?.cacheMaxAgeSeconds ?? 31536000
          ),
        },
        body: new Uint8Array(payload),
        cache: "no-store",
      }
    );

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      return {
        ok: false,
        error: `Vercel Blob PUT ${res.status}: ${errText.slice(0, 180)}`,
      };
    }

    const json = (await res.json()) as { url?: string };
    return { ok: Boolean(json.url), url: json.url };
  } catch (err: unknown) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Vercel Blob upload error",
    };
  }
}

export async function findVercelBlobUrl(
  pathname: string
): Promise<string | null> {
  const token = getBlobToken();
  if (!token) return null;

  try {
    const cleanPath = pathname.replace(/^\/+/, "");
    const res = await fetch(
      `https://blob.vercel-storage.com?prefix=${encodeURIComponent(cleanPath)}&limit=5`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "x-api-version": "7",
        },
        cache: "no-store",
      }
    );
    if (!res.ok) return null;
    const json = (await res.json()) as {
      blobs?: { pathname?: string; url?: string }[];
    };
    const match = json.blobs?.find((b) => b.pathname === cleanPath);
    return match?.url || null;
  } catch {
    return null;
  }
}

export async function getVercelBlobJson<T>(pathname: string): Promise<T | null> {
  try {
    const url = await findVercelBlobUrl(pathname);
    if (!url) return null;
    const sep = url.includes("?") ? "&" : "?";
    const freshUrl = `${url}${sep}t=${Date.now()}`;
    const res = await fetch(freshUrl, {
      cache: "no-store",
      headers: {
        "Cache-Control": "no-cache, no-store, must-revalidate",
        Pragma: "no-cache",
      },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function getVercelBlobBuffer(
  pathname: string
): Promise<{ contentType: string; data: Buffer } | null> {
  try {
    const url = await findVercelBlobUrl(pathname);
    if (!url) return null;
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return null;
    const ab = await res.arrayBuffer();
    return {
      contentType: res.headers.get("content-type") || "application/octet-stream",
      data: Buffer.from(ab),
    };
  } catch {
    return null;
  }
}
