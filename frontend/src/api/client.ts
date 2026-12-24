//shared wrapper around fetch() call, without this every api call would need to do
// fetch(...), headers, JSON parsing, error handling, and base URL setup

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    // Example: new ApiError("Not Found", 404)
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function apiFetch<T>(
  path: string,
  init?: RequestInit, //we can pass our own configuration object
): Promise<T> {
  const url = `${BASE_URL}${path}`;

  const token = localStorage.getItem("token");

  const response = await fetch(url, {
    ...init,
    headers: {
      Accept: "application/json",
      ...(token && !path.startsWith("/auth/")
        ? { Authorization: `Bearer ${token}` }
        : {}),
      ...(init?.body && !(init.body instanceof FormData)
        ? { "Content-Type": "application/json" }
        : {}),
      ...(init?.headers ?? {}),
    },
  });

  if (!response.ok) {
    let detail = response.statusText;
    try {
      const body = await response.json();
      // App errors send { code, message, details }; FastAPI validation errors send { detail }.
      if (typeof body?.message === "string") {
        detail = body.message;
      } else if (typeof body?.detail === "string") {
        detail = body.detail;
      }
    } catch {
      // body wasn't JSON — that's fine, fall back to the HTTP status text
    }
    throw new ApiError(detail, response.status);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  // Parse and return JSON response.
  return (await response.json()) as T;
}
