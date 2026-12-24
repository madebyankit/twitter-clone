import { Outlet, ScrollRestoration } from "react-router-dom";

export function AuthLayout() {
  return (
    <div className="flex h-screen flex-row px-6">
      <main className="flex-1">
        {/* The active page from the router renders here. */}
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  );
}
