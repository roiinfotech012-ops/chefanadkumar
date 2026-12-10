const TOKEN_STORAGE_KEY = "chefanand_admin_token";

export function saveClientAdminToken(token: string | undefined): void {
  if (typeof window === "undefined") return;
  try {
    if (token) {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
    }
  } catch {
    // ignore storage restrictions
  }
}

export function getClientAdminToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function clearClientAdminToken(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function getAdminAuthHeaders(extra?: HeadersInit): Headers {
  const headers = new Headers(extra);
  const token = getClientAdminToken();
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
    headers.set("X-Admin-Token", token);
  }
  return headers;
}

export function adminFetch(input: string, init: RequestInit = {}): Promise<Response> {
  return fetch(input, {
    ...init,
    credentials: "include",
    cache: "no-store",
    headers: getAdminAuthHeaders(init.headers),
  });
}
