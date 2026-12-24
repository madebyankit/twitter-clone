import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { clearSession, getToken, isTokenExpired } from "@/lib/auth";

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const location = useLocation();
  const token = getToken();

  if (!token || isTokenExpired(token)) {
    clearSession();
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  // A malformed token passes through; the first API call then returns 401 and the client logs out.
  return children;
}
