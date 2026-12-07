import { Pool, type PoolConfig } from "pg";

declare global {
  // eslint-disable-next-line no-var
  var __pgPool: Pool | undefined;
}

function buildPoolConfig(): PoolConfig | null {
  const host = process.env.DB_HOST;
  const database = process.env.DB_NAME;
  const user = process.env.DB_USER;
  const password = process.env.DB_PASSWORD;
  const port = process.env.DB_PORT ? Number(process.env.DB_PORT) : undefined;
  const sslMode = (process.env.DB_SSL || "").toLowerCase();
  const ssl =
    sslMode === "true" || sslMode === "require" || sslMode === "1"
      ? { rejectUnauthorized: false }
      : undefined;

  if (host && database && user && password) {
    return {
      host,
      port,
      database,
      user,
      password,
      ssl,
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 10000,
    };
  }

  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      ssl,
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 10000,
    };
  }

  return null;
}

export function getDbPool(): Pool | null {
  if (global.__pgPool) {
    return global.__pgPool;
  }

  const config = buildPoolConfig();
  if (!config) {
    return null;
  }

  const pool = new Pool(config);
  pool.on("error", (err) => {
    console.error("[PostgreSQL Pool Error]", err.message);
  });

  global.__pgPool = pool;
  return pool;
}

let tableInitialized = false;

export async function ensureContactInquiriesTable(pool: Pool): Promise<void> {
  if (tableInitialized) return;

  await pool.query(`
    CREATE TABLE IF NOT EXISTS contact_inquiries (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      phone VARCHAR(64) NOT NULL,
      enquiry_type VARCHAR(128) NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  tableInitialized = true;
}

export interface ContactInquiryRecord {
  name: string;
  email: string;
  phone: string;
  enquiryType: string;
  message: string;
}

export async function saveContactInquiry(
  inquiry: ContactInquiryRecord
): Promise<{ saved: boolean; id?: number; error?: string }> {
  const pool = getDbPool();
  if (!pool) {
    return { saved: false, error: "Database environment variables not configured." };
  }

  try {
    await ensureContactInquiriesTable(pool);
    const result = await pool.query<{ id: number }>(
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

    return { saved: true, id: result.rows[0]?.id };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown database error";
    console.error("[DB] Failed to save contact inquiry:", message);
    return { saved: false, error: message };
  }
}
