/** Configures the generated API client: base URL, bearer token, and one error type for every failed request. */
import { client } from "@/api-client/client.gen";
import { clearSession, getToken } from "@/lib/auth";
import { API_BASE_URL } from "@/lib/config";

export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

/** Backend errors are { code, message, details }; FastAPI request validation errors are { detail: [...] }. */
function messageFrom(body: unknown, response?: Response): string {
  if (body && typeof body === "object") {
    const { message, detail } = body as { message?: unknown; detail?: unknown };
    if (typeof message === "string") return message;
    if (typeof detail === "string") return detail;
    if (Array.isArray(detail) && typeof detail[0]?.msg === "string") {
      return detail[0].msg;
    }
  }
  return response?.statusText || "Something went wrong. Please try again.";
}

export function configureApiClient(): void {
  client.setConfig({
    baseUrl: API_BASE_URL,
    auth: () => getToken() ?? undefined,
  });
  client.interceptors.error.use((error, response) => {
    // A rejected token (expired, or the user no longer exists): end the session.
    if (response?.status === 401 && getToken()) {
      clearSession();
      window.location.replace("/login");
    }
    return new ApiError(messageFrom(error, response), response?.status ?? 0);
  });
}

export function getErrorMessage(error: unknown): string {
  return error instanceof Error
    ? error.message
    : "Something went wrong. Please try again.";
}
