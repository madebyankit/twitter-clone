import { Outlet, ScrollRestoration } from "react-router-dom";

export function AuthLayout() {
  return (
    <div className="h-screen flex flex-row px-100">
      <main className="flex-1">
        {/* The active page from AppRouter gets injected here. */}
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  );
}
