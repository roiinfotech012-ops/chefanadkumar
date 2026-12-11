import fs from "node:fs";
import path from "node:path";
import { Pool, type PoolConfig, type QueryResult, type QueryResultRow } from "pg";
import {
  getVersionedCmsBlob,
  hasVercelBlob,
  putVersionedCmsBlob,
} from "./vercel-blob";

const LOCAL_INQUIRIES_PATH = path.join(
  process.cwd(),
  "content",
  "contact-inquiries.json"
);

// Global declaration for singleton pool in development/server environments
declare global {
  // eslint-disable-next-line no-var
  var __pgPoolInstance: Pool | undefined;
}

function createPool(): Pool {
  const connectionString =
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.POSTGRESQL_URL;

  const sslEnabled =
    process.env.DB_SSL === "true" ||
    process.env.PGSSL === "true" ||
    (connectionString ? connectionString.includes("sslmode=require") : false);

  const poolConfig: PoolConfig = connectionString
    ? {
        connectionString,
        ssl: sslEnabled ? { rejectUnauthorized: false } : false,
        max: parseInt(process.env.DB_POOL_MAX || "20", 10),
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 1500,
      }
    : {
        host: process.env.DB_HOST || process.env.PGHOST || "localhost",
        port: parseInt(process.env.DB_PORT || process.env.PGPORT || "5432", 10),
        database: process.env.DB_NAME || process.env.PGDATABASE || "chefa713_chefanandkumar",
        user: process.env.DB_USER || process.env.PGUSER || "chefa713_chefanandkumar",
        password: process.env.DB_PASSWORD || process.env.PGPASSWORD || "",
        ssl: sslEnabled ? { rejectUnauthorized: false } : false,
        max: parseInt(process.env.DB_POOL_MAX || "20", 10),
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 1500,
      };

  const instance = new Pool(poolConfig);

  instance.on("error", (err) => {
    console.error("Unexpected error on idle PostgreSQL client:", err);
  });

  return instance;
}

export const pool: Pool = globalThis.__pgPoolInstance ?? createPool();
globalThis.__pgPoolInstance = pool;

export async function query<R extends QueryResultRow = Record<string, unknown>>(
  text: string,
  params?: unknown[]
): Promise<QueryResult<R>> {
  const start = Date.now();
  const res = await pool.query<R>(text, params);
  const duration = Date.now() - start;
  if (process.env.NODE_ENV === "development") {
    console.log("[PostgreSQL Query]", { text, duration, rows: res.rowCount });
  }
  return res;
}

export async function testDatabaseConnection(): Promise<{
  success: boolean;
  database?: string;
  serverTime?: string;
  version?: string;
  error?: string;
}> {
  if (!canAttemptDatabase()) {
    return {
      success: false,
      error: isDatabaseConfigured()
        ? "PostgreSQL unreachable (using Vercel Blob / local JSON fallback)."
        : "PostgreSQL not configured (using Vercel Blob / local JSON fallback).",
    };
  }
  try {
    const client = await pool.connect();
    try {
      const res = await client.query<{
        database: string;
        server_time: string;
        version: string;
      }>(
        "SELECT current_database() AS database, NOW() AS server_time, version() AS version;"
      );
      const row = res.rows[0];
      return {
        success: true,
        database: row.database,
        serverTime: String(row.server_time),
        version: row.version,
      };
    } finally {
      client.release();
    }
  } catch (err: unknown) {
    setDbUnavailableUntil(Date.now() + DB_FAILURE_COOLDOWN_MS);
    const message = err instanceof Error ? err.message : "Unknown database error";
    return {
      success: false,
      error: message,
    };
  }
}

export async function ensureAppTables(): Promise<void> {
  if (globalThis.__appTablesReady) return;
  if (globalThis.__appTablesReadyPromise) {
    return globalThis.__appTablesReadyPromise;
  }

  const initPromise = (async () => {
    await Promise.all([
      query(`
        CREATE TABLE IF NOT EXISTS contact_inquiries (
          id SERIAL PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          email VARCHAR(255) NOT NULL,
          phone VARCHAR(64) NOT NULL,
          enquiry_type VARCHAR(128) NOT NULL,
          message TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `),
      query(`
        CREATE TABLE IF NOT EXISTS site_settings (
          key VARCHAR(128) PRIMARY KEY,
          value JSONB NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `),
      query(`
        CREATE TABLE IF NOT EXISTS uploaded_media (
          filename VARCHAR(255) PRIMARY KEY,
          content_type VARCHAR(128) NOT NULL,
          data BYTEA NOT NULL,
          size INTEGER NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `),
    ]);
    globalThis.__appTablesReady = true;
  })().finally(() => {
    globalThis.__appTablesReadyPromise = undefined;
  });

  globalThis.__appTablesReadyPromise = initPromise;
  return initPromise;
}

export interface ContactInquiryRecord {
  name: string;
  email: string;
  phone: string;
  enquiryType: string;
  message: string;
}

function readLocalInquiries(): StoredContactInquiry[] {
  try {
    if (!fs.existsSync(LOCAL_INQUIRIES_PATH)) return [];
    const raw = fs.readFileSync(LOCAL_INQUIRIES_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredContactInquiry[]) : [];
  } catch {
    return [];
  }
}

function appendLocalInquiry(record: StoredContactInquiry): boolean {
  try {
    const dir = path.dirname(LOCAL_INQUIRIES_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const existing = readLocalInquiries();
    const updated = [record, ...existing].slice(0, 500);
    fs.writeFileSync(LOCAL_INQUIRIES_PATH, JSON.stringify(updated, null, 2), "utf8");
    return true;
  } catch {
    return false;
  }
}

const INQUIRIES_BLOB_KEY = "contact_inquiries";

export async function saveContactInquiry(
  inquiry: ContactInquiryRecord
): Promise<{ saved: boolean; id?: number; fileSaved?: boolean; error?: string }> {
  const nowIso = new Date().toISOString();
  let dbSaved = false;
  let dbId: number | undefined;
  let dbError: string | undefined;

  if (canAttemptDatabase()) {
    try {
      await ensureAppTables();
      const result = await query<{ id: number }>(
        `INSERT INTO contact_inquiries (name, email, phone, enquiry_type, message)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING id`,
        [
          inquiry.name,
          inquiry.email,
          inquiry.phone,
          inquiry.enquiryType,
          inquiry.message,
        ]
      );
      dbSaved = true;
      dbId = result.rows[0]?.id;
    } catch (err: unknown) {
      setDbUnavailableUntil(Date.now() + DB_FAILURE_COOLDOWN_MS);
      dbError = err instanceof Error ? err.message : "Unknown database error";
      console.error("[DB] Failed to save contact inquiry:", dbError);
    }
  }

  // Always save to local JSON fallback so enquiries appear in /admin even when PostgreSQL is offline locally
  const localRecord: StoredContactInquiry = {
    id: dbId ?? Date.now(),
    name: inquiry.name,
    email: inquiry.email,
    phone: inquiry.phone,
    enquiry_type: inquiry.enquiryType,
    message: inquiry.message,
    created_at: nowIso,
  };
  const fileSaved = appendLocalInquiry(localRecord);

  // Also persist to Vercel Blob when configured (for serverless deployments without PG)
  let blobSaved = false;
  if (hasVercelBlob()) {
    const existingBlob =
      (await getVersionedCmsBlob<StoredContactInquiry[]>(INQUIRIES_BLOB_KEY)) ||
      [];
    const updatedBlob = [localRecord, ...existingBlob].slice(0, 500);
    const putRes = await putVersionedCmsBlob(INQUIRIES_BLOB_KEY, updatedBlob);
    blobSaved = putRes.ok;
  }

  return {
    saved: dbSaved || fileSaved || blobSaved,
    id: localRecord.id,
    fileSaved: fileSaved || blobSaved,
    error: dbError,
  };
}

export interface StoredContactInquiry {
  id: number;
  name: string;
  email: string;
  phone: string;
  enquiry_type: string;
  message: string;
  created_at: string;
}

export async function listContactInquiries(limit = 50): Promise<StoredContactInquiry[]> {
  let dbRows: StoredContactInquiry[] = [];

  if (canAttemptDatabase()) {
    try {
      await ensureAppTables();
      const result = await query<StoredContactInquiry>(
        `SELECT id, name, email, phone, enquiry_type, message, created_at
         FROM contact_inquiries
         ORDER BY created_at DESC
         LIMIT $1`,
        [limit]
      );
      dbRows = result.rows;
    } catch {
      setDbUnavailableUntil(Date.now() + DB_FAILURE_COOLDOWN_MS);
    }
  }

  const localRows = readLocalInquiries();
  const blobRows = hasVercelBlob()
    ? (await getVersionedCmsBlob<StoredContactInquiry[]>(INQUIRIES_BLOB_KEY)) || []
    : [];

  const allFallback = [...blobRows, ...localRows];
  if (dbRows.length === 0 && allFallback.length === 0) {
    return [];
  }

  // Merge DB + Blob + local rows without duplicates
  const seen = new Set<string>();
  const merged: StoredContactInquiry[] = [];
  for (const row of [...dbRows, ...allFallback]) {
    const key = `${row.email.toLowerCase()}|${row.message.trim()}`;
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(row);
    }
  }

  return merged
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    )
    .slice(0, limit);
}

function isDatabaseConfigured(): boolean {
  return Boolean(
    process.env.DATABASE_URL ||
      process.env.POSTGRES_URL ||
      process.env.POSTGRESQL_URL ||
      process.env.DB_HOST ||
      process.env.PGHOST ||
      process.env.DB_PASSWORD ||
      process.env.PGPASSWORD
  );
}

const DB_FAILURE_COOLDOWN_MS = 60_000;
const SITE_SETTING_CACHE_TTL_MS = 60_000;

interface CachedSiteSetting {
  value: unknown;
  expiresAt: number;
}

declare global {
  // eslint-disable-next-line no-var
  var __dbUnavailableUntil: number | undefined;
  // eslint-disable-next-line no-var
  var __appTablesReady: boolean | undefined;
  // eslint-disable-next-line no-var
  var __appTablesReadyPromise: Promise<void> | undefined;
  // eslint-disable-next-line no-var
  var __siteSettingsCache: Map<string, CachedSiteSetting> | undefined;
}

function getSiteSettingsCache(): Map<string, CachedSiteSetting> {
  if (!globalThis.__siteSettingsCache) {
    globalThis.__siteSettingsCache = new Map<string, CachedSiteSetting>();
  }
  return globalThis.__siteSettingsCache;
}

function getDbUnavailableUntil(): number {
  return globalThis.__dbUnavailableUntil ?? 0;
}

function setDbUnavailableUntil(ts: number): void {
  globalThis.__dbUnavailableUntil = ts;
}

function canAttemptDatabase(): boolean {
  if (!isDatabaseConfigured()) return false;
  return Date.now() >= getDbUnavailableUntil();
}

export async function getSiteSetting<T>(key: string): Promise<T | null> {
  // Never attempt live DB sockets during `next build` static generation
  if (process.env.NEXT_PHASE === "phase-production-build") {
    return null;
  }

  const cache = getSiteSettingsCache();
  const cached = cache.get(key);
  if (cached && cached.expiresAt > Date.now()) {
    return (cached.value as T | null) ?? null;
  }

  // Try PostgreSQL first if configured and reachable
  if (canAttemptDatabase()) {
    try {
      await ensureAppTables();
      const result = await query<{ value: T }>(
        `SELECT value FROM site_settings WHERE key = $1 LIMIT 1`,
        [key]
      );
      const val = result.rows[0]?.value ?? null;
      if (val !== null) {
        cache.set(key, { value: val, expiresAt: Date.now() + SITE_SETTING_CACHE_TTL_MS });
        return val;
      }
    } catch {
      setDbUnavailableUntil(Date.now() + DB_FAILURE_COOLDOWN_MS);
    }
  }

  // Fallback / serverless persistence via Vercel Blob (immutable versioned URLs = zero CDN staleness)
  if (hasVercelBlob()) {
    const blobVal = await getVersionedCmsBlob<T>(key);
    if (blobVal !== null) {
      cache.set(key, { value: blobVal, expiresAt: Date.now() + SITE_SETTING_CACHE_TTL_MS });
      return blobVal;
    }
  }

  cache.set(key, { value: null, expiresAt: Date.now() + 15_000 });
  return null;
}

export async function setSiteSetting<T>(
  key: string,
  value: T
): Promise<{ saved: boolean; error?: string }> {
  setDbUnavailableUntil(0);
  const cache = getSiteSettingsCache();
  cache.set(key, { value, expiresAt: Date.now() + SITE_SETTING_CACHE_TTL_MS });

  let dbSaved = false;
  let dbError: string | undefined;

  if (isDatabaseConfigured()) {
    try {
      await ensureAppTables();
      await query(
        `INSERT INTO site_settings (key, value, updated_at)
         VALUES ($1, $2::jsonb, NOW())
         ON CONFLICT (key)
         DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
        [key, JSON.stringify(value)]
      );
      dbSaved = true;
    } catch (err: unknown) {
      dbError = err instanceof Error ? err.message : "Unknown database error";
      setDbUnavailableUntil(Date.now() + DB_FAILURE_COOLDOWN_MS);
    }
  }

  // Persist to Vercel Blob under immutable versioned URL so every lambda sees edits immediately
  let blobSaved = false;
  let blobError: string | undefined;
  if (hasVercelBlob()) {
    const blobRes = await putVersionedCmsBlob(key, value);
    blobSaved = blobRes.ok;
    blobError = blobRes.error;
  }

  if (!dbSaved && !blobSaved) {
    return { saved: false, error: dbError || blobError };
  }

  cache.set(key, { value, expiresAt: Date.now() + SITE_SETTING_CACHE_TTL_MS });
  return { saved: true };
}

export async function saveUploadedMedia(
  filename: string,
  contentType: string,
  data: Buffer
): Promise<{ saved: boolean; error?: string }> {
  if (!isDatabaseConfigured()) {
    return { saved: false, error: "PostgreSQL not configured" };
  }
  try {
    await ensureAppTables();
    await query(
      `INSERT INTO uploaded_media (filename, content_type, data, size)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (filename)
       DO UPDATE SET content_type = EXCLUDED.content_type, data = EXCLUDED.data, size = EXCLUDED.size`,
      [filename, contentType, data, data.length]
    );
    return { saved: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown database error";
    return { saved: false, error: message };
  }
}

export async function getUploadedMedia(
  filename: string
): Promise<{ contentType: string; data: Buffer } | null> {
  if (!canAttemptDatabase()) {
    return null;
  }
  try {
    await ensureAppTables();
    const result = await query<{ content_type: string; data: Buffer }>(
      `SELECT content_type, data FROM uploaded_media WHERE filename = $1 LIMIT 1`,
      [filename]
    );
    const row = result.rows[0];
    if (!row) return null;
    return {
      contentType: row.content_type,
      data: Buffer.isBuffer(row.data) ? row.data : Buffer.from(row.data),
    };
  } catch {
    setDbUnavailableUntil(Date.now() + DB_FAILURE_COOLDOWN_MS);
    return null;
  }
}

// Unified default export preventing "query is not a function" errors
export default Object.assign(pool, {
  query,
  pool,
  testDatabaseConnection,
});
