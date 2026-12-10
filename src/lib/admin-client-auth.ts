const TOKEN_STORAGE_KEY = "chefanand_admin_token";

// In-memory fallback guarantees auth works even when browsers block both cookies and localStorage
let memoryToken: string | null = null;

export function saveClientAdminToken(token: string | undefined): void {
  if (!token) return;
  memoryToken = token;
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } catch {
    // ignore localStorage restrictions
  }
  try {
    window.sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
  } catch {
    // ignore sessionStorage restrictions
  }
}

export function getClientAdminToken(): string | null {
  if (memoryToken) return memoryToken;
  if (typeof window === "undefined") return null;
  try {
    const ls = window.localStorage.getItem(TOKEN_STORAGE_KEY);
    if (ls) {
      memoryToken = ls;
      return ls;
    }
  } catch {
    // ignore
  }
  try {
    const ss = window.sessionStorage.getItem(TOKEN_STORAGE_KEY);
    if (ss) {
      memoryToken = ss;
      return ss;
    }
  } catch {
    // ignore
  }
  return null;
}

export function clearClientAdminToken(): void {
  memoryToken = null;
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch {
    // ignore
  }
  try {
    window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function getAdminAuthHeaders(
  extra?: HeadersInit,
  tokenOverride?: string
): Headers {
  const headers = new Headers(extra);
  const token = tokenOverride || getClientAdminToken();
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
    headers.set("X-Admin-Token", token);
  }
  return headers;
}

export function adminFetch(
  input: string,
  init: RequestInit = {},
  tokenOverride?: string
): Promise<Response> {
  return fetch(input, {
    ...init,
    credentials: "include",
    cache: "no-store",
    headers: getAdminAuthHeaders(init.headers, tokenOverride),
  });
}
