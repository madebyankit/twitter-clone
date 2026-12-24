/** Build-time configuration. Only VITE_* variables reach the browser. */
export const API_BASE_URL: string =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

/** The product name shown in the UI. */
export const APP_NAME = "Echo";
