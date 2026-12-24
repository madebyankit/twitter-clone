import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import RightRail from "@/layouts/RightRail";
import SidebarNavigation from "@/layouts/SidebarNavigation";

// Pages that use the whole width for a second panel (the open conversation).
const FULL_WIDTH_PATHS = ["/messages"];

export function AppLayout() {
  const { pathname } = useLocation();
  const showRail = !FULL_WIDTH_PATHS.some((path) => pathname.startsWith(path));

  return (
    <div className="flex h-screen flex-row justify-center overflow-x-auto">
      <SidebarNavigation />
      <main className="h-screen w-fit shrink-0 overflow-hidden border-x border-white/10">
        {/* The active page from the router renders here. */}
        <Outlet />
      </main>
      {showRail && <RightRail />}
      <ScrollRestoration />
    </div>
  );
}
