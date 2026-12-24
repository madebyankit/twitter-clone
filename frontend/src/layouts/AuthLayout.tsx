import { Outlet, ScrollRestoration } from "react-router-dom";

export function AuthLayout() {
  return (
    <div className="relative flex min-h-screen flex-row overflow-hidden px-6">
      {/* Soft brand glow behind the form. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/15 blur-3xl"
      />
      <main className="relative flex-1">
        {/* The active page from the router renders here. */}
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  );
}
