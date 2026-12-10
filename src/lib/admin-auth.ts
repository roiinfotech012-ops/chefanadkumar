import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { cookies, headers } from "next/headers";

export const ADMIN_COOKIE_NAME = "chefanand_admin_session";

function stripQuotesAndBom(raw: string): string {
  const cleaned = raw.replace(/^\uFEFF/, "").trim();
  if (
    (cleaned.startsWith('"') && cleaned.endsWith('"')) ||
    (cleaned.startsWith("'") && cleaned.endsWith("'"))
  ) {
    return cleaned.slice(1, -1).trim();
  }
  return cleaned;
}

function readEnvKeyFromDisk(key: string): string | undefined {
  const candidates = [
    path.join(process.cwd(), ".env.local"),
    path.join(process.cwd(), ".env"),
  ];
  for (const filePath of candidates) {
    try {
      if (!fs.existsSync(/*turbopackIgnore: true*/ filePath)) continue;
      const content = fs.readFileSync(/*turbopackIgnore: true*/ filePath, "utf8");
      for (const rawLine of content.split(/\r?\n/)) {
        const line = rawLine.replace(/^\uFEFF/, "").trim();
        if (!line || line.startsWith("#")) continue;
        const eqIdx = line.indexOf("=");
        if (eqIdx === -1) continue;
        const k = line.slice(0, eqIdx).trim();
        if (k !== key) continue;
        const val = stripQuotesAndBom(line.slice(eqIdx + 1));
        if (val) return val;
      }
    } catch {
      // ignore read errors
    }
  }
  return undefined;
}

function resolveEnvValue(key: string, fallback: string): string {
  const fromProcess = process.env[key];
  if (typeof fromProcess === "string") {
    const cleaned = stripQuotesAndBom(fromProcess);
    if (cleaned) return cleaned;
  }
  const fromDisk = readEnvKeyFromDisk(key);
  if (fromDisk) return fromDisk;
  return fallback;
}

function getSecret(): string {
  return resolveEnvValue(
    "ADMIN_SESSION_SECRET",
    "chefanandkumar-admin-session-secret-fallback-2026"
  );
}

export function getAdminCredentials(): { username: string; password: string } {
  return {
    username: resolveEnvValue("ADMIN_USERNAME", "admin"),
    password: resolveEnvValue("ADMIN_PASSWORD", "ChefAnand@2026"),
  };
}

function signPayload(payloadB64: string): string {
  return crypto
    .createHmac("sha256", getSecret())
    .update(payloadB64)
    .digest("base64url");
}

export function createAdminSessionToken(username: string): string {
  const payload = JSON.stringify({
    u: username,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  });
  const payloadB64 = Buffer.from(payload, "utf8").toString("base64url");
  const sig = signPayload(payloadB64);
  return `${payloadB64}.${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined): {
  valid: boolean;
  username?: string;
} {
  if (!token) return { valid: false };
  const parts = token.split(".");
  if (parts.length !== 2) return { valid: false };
  const [payloadB64, sig] = parts;
  const expected = signPayload(payloadB64);

  try {
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return { valid: false };
    }
    const decoded = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as { u?: string; exp?: number };
    if (!decoded.u || !decoded.exp || decoded.exp < Date.now()) {
      return { valid: false };
    }
    return { valid: true, username: decoded.u };
  } catch {
    return { valid: false };
  }
}

export async function isAdminAuthenticated(): Promise<{
  authenticated: boolean;
  username?: string;
}> {
  // 1. Check HttpOnly session cookie first
  try {
    const cookieStore = await cookies();
    const cookieToken = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    const cookieResult = verifyAdminSessionToken(cookieToken);
    if (cookieResult.valid) {
      return { authenticated: true, username: cookieResult.username };
    }
  } catch {
    // ignore and fall through to header auth
  }

  // 2. Fallback: Check Authorization: Bearer <token> or X-Admin-Token header
  // (guarantees login works even behind proxies/cPanel/Apache/CDN that strip Set-Cookie)
  try {
    const hdrs = await headers();
    const authHeader = hdrs.get("authorization") || "";
    const bearerToken = authHeader.toLowerCase().startsWith("bearer ")
      ? authHeader.slice(7).trim()
      : undefined;
    const customToken = hdrs.get("x-admin-token")?.trim();
    const headerToken = bearerToken || customToken;
    const headerResult = verifyAdminSessionToken(headerToken);
    if (headerResult.valid) {
      return { authenticated: true, username: headerResult.username };
    }
  } catch {
    // ignore
  }

  return { authenticated: false };
}
