import { NavLink } from "react-router-dom";
import { cn } from "@/utils/cn";
import { NAV_ITEMS } from "@/data/Navigation";
import { useState } from "react";
import LogoutModal from "../sections/LogoutModal";

export default function SidebarNavigation() {
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  return (
    <>
      <aside className="w-56 h-screen border-r border-gray-600 p-2">
        <nav className="h-full flex flex-col justify-between px-4">
          <div className="flex flex-col gap-6">
            <NavLink
              to="/"
              className="grid h-12 w-full place-content-center rounded-lg bg-gray-800 text-sm text-gray-400"
            >
              Logo
            </NavLink>
            <ul className="flex flex-col gap-4 sm:gap-6">
              {NAV_ITEMS.map((item) => (
                <li key={item.to} className="w-full">
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      cn(
                        "block rounded px-3 sm:px-4 py-1.5 text-sm text-center transition-colors",
                        isActive
                          ? "bg-white/15 text-white"
                          : "text-gray-400 hover:text-white hover:bg-white/10",
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-gray-600 pt-2 pb-4">
            <NavLink
              to={`/profile/${localStorage.getItem("user") ?? ""}`}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-2 p-4 hover:transition-colors",
                  isActive
                    ? "bg-white/15 text-white"
                    : "text-gray-400 hover:text-white hover:bg-white/10",
                )
              }
            >
              <span className="size-10 flex items-center justify-center rounded-full object-cover bg-gray">
                ED
              </span>

              <p className="text-xs text-white">
                <strong className="block font-medium">
                  {localStorage.getItem("user")}
                </strong>
              </p>
            </NavLink>
            <div className="flex flex-col gap-4 sm:gap-6">
              <button
                onClick={() => {
                  setIsLogoutOpen(true);
                }}
                className="block rounded px-3 sm:px-4 py-1.5 text-sm text-center transition-colors hover:text-white hover:bg-white/10"
              >
                Logout
              </button>
            </div>
          </div>
        </nav>
      </aside>
      <LogoutModal
        isOpen={isLogoutOpen}
        onClose={() => setIsLogoutOpen(false)}
      />
    </>
  );
}
