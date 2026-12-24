import { Outlet, ScrollRestoration } from "react-router-dom";
import SidebarNavigation from "@/layouts/SidebarNavigation";

export function AppLayout() {
  return (
    <div className="flex h-screen flex-row justify-center overflow-x-auto xl:pr-48 dark:bg-black">
      <SidebarNavigation />
      <main className="h-screen w-fit overflow-hidden border-r border-gray-600">
        {/* The active page from the router renders here. */}
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  );
}
