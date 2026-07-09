import React from "react";
import { Navigate, useLocation } from "react-router-dom";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const token = localStorage.getItem("token");

  if (!token) return <Navigate to="/login" state={{ from: location }} />;
  // Optionally validate expiry: parse JWT exp claim and treat as expired if past
  try {
    const b64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const { exp } = JSON.parse(atob(b64));
    // Example JWT:  header.eyJ1c2VySWQiOjEyMywiZXhwIjoxNzUyMDAwMDAwfQ.signature
    // -> Decodes the payload to { userId: 123, exp: 1752000000 } and extracts `exp`
    if (exp && Date.now() / 1000 > exp) {
      localStorage.clear();
      return <Navigate to="/login" state={{ from: location }} />;
    }
  } catch {
    // malformed token — fall through and let the API call fail
  }

  return children;
}
