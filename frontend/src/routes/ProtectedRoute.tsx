import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { isTokenExpired } from "@/lib/auth";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const token = localStorage.getItem("token");

  if (!token || isTokenExpired(token)) {
    localStorage.clear();
    return <Navigate to="/login" state={{ from: location }} />;
  }
  // A malformed token passes through here; the first API call then fails with 401.
  return children;
}
