// Thin fetch wrapper for the MY-BI API server. In dev, Vite proxies /api to
// the server (see vite.config.ts). Override the base with VITE_API_BASE when
// the API is deployed elsewhere.

const API_BASE: string = import.meta.env.VITE_API_BASE ?? "/api";

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      // Auth integration point: attach a real token once auth is wired up.
      ...init?.headers,
    },
  });
  if (!response.ok) {
    throw new ApiError(response.status, `${init?.method ?? "GET"} ${path} -> ${response.status}`);
  }
  return (await response.json()) as T;
}
