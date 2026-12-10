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

interface BlobEntry {
  pathname: string;
  url: string;
  uploadedAt?: string;
}

async function listVercelBlobs(prefix: string): Promise<BlobEntry[]> {
  const token = getBlobToken();
  if (!token) return [];
  try {
    const cleanPrefix = prefix.replace(/^\/+/, "");
    const res = await fetch(
      `https://blob.vercel-storage.com?prefix=${encodeURIComponent(cleanPrefix)}&limit=100`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "x-api-version": "7",
        },
        cache: "no-store",
      }
    );
    if (!res.ok) return [];
    const json = (await res.json()) as { blobs?: BlobEntry[] };
    return Array.isArray(json.blobs) ? json.blobs : [];
  } catch {
    return [];
  }
}

async function deleteVercelBlobs(urls: string[]): Promise<void> {
  const token = getBlobToken();
  if (!token || urls.length === 0) return;
  try {
    await fetch("https://blob.vercel-storage.com/delete", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "x-api-version": "7",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ urls }),
      cache: "no-store",
    });
  } catch {
    // ignore background cleanup failures
  }
}

/**
 * Save a CMS JSON document under a brand-new immutable versioned URL (`cms/<key>/v-<ts>-<rand>.json`)
 * so Vercel Blob's edge CDN can NEVER serve stale overwritten bytes across serverless lambdas.
 */
export async function putVersionedCmsBlob<T>(
  key: string,
  value: T
): Promise<{ ok: boolean; url?: string; error?: string }> {
  const safeKey = key.replace(/[^a-zA-Z0-9_-]+/g, "_");
  const versionPath = `cms/${safeKey}/v-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 6)}.json`;

  const res = await putVercelBlob(
    versionPath,
    JSON.stringify(value),
    "application/json",
    { cacheMaxAgeSeconds: 31536000 }
  );

  if (res.ok) {
    // Best-effort prune of older versions (keep newest 2) without blocking response
    const existing = await listVercelBlobs(`cms/${safeKey}/v-`);
    if (existing.length > 2) {
      const sorted = [...existing].sort((a, b) =>
        b.pathname.localeCompare(a.pathname)
      );
      const staleUrls = sorted.slice(2).map((b) => b.url);
      void deleteVercelBlobs(staleUrls);
    }
  }

  return res;
}

export async function getVersionedCmsBlob<T>(key: string): Promise<T | null> {
  const safeKey = key.replace(/[^a-zA-Z0-9_-]+/g, "_");

  // 1. Prefer newest immutable version under `cms/<key>/v-...`
  const versioned = await listVercelBlobs(`cms/${safeKey}/v-`);
  if (versioned.length > 0) {
    const newest = [...versioned].sort((a, b) =>
      b.pathname.localeCompare(a.pathname)
    )[0];
    try {
      const res = await fetch(newest.url, { cache: "no-store" });
      if (res.ok) return (await res.json()) as T;
    } catch {
      // fall through
    }
  }

  // 2. Fallback to legacy non-versioned `cms/<key>.json` if present
  const legacy = await listVercelBlobs(`cms/${safeKey}.json`);
  const exact = legacy.find((b) => b.pathname === `cms/${safeKey}.json`);
  if (exact) {
    try {
      const sep = exact.url.includes("?") ? "&" : "?";
      const res = await fetch(`${exact.url}${sep}t=${Date.now()}`, {
        cache: "no-store",
      });
      if (res.ok) return (await res.json()) as T;
    } catch {
      return null;
    }
  }

  return null;
}

export async function findVercelBlobUrl(
  pathname: string
): Promise<string | null> {
  const cleanPath = pathname.replace(/^\/+/, "");
  const blobs = await listVercelBlobs(cleanPath);
  const match = blobs.find((b) => b.pathname === cleanPath);
  return match?.url || null;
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
