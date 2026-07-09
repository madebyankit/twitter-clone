import { Outlet, ScrollRestoration } from "react-router-dom";
import SidebarNavigation from "@/components/layout/SidebarNavigation";

export function AppLayout() {
  return (
    <div className="h-screen flex flex-row justify-center pr-48 dark:bg-black">
      <SidebarNavigation />
      <main className="h-screen w-fit overflow-hidden border-r border-gray-600">
        {/* The active page from AppRouter gets injected here. */}
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  );
}
