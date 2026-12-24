import { useState } from "react";
import { NavLink } from "react-router-dom";
import Avatar from "@/components/ui/Avatar";
import LogoutModal from "@/features/auth/LogoutModal";
import { getSessionUser } from "@/lib/auth";
import { cn } from "@/lib/cn";

const NAV_ITEMS = [
  { to: "/", label: "Home", end: true },
  { to: "/explore", label: "Explore", end: false },
  { to: "/notification", label: "Notifications", end: false },
  { to: "/messages", label: "Messages", end: false },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "transition-colors",
    isActive ? "bg-white/15 text-white" : "text-gray-400 hover:bg-white/10 hover:text-white",
  );

export default function SidebarNavigation() {
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  const username = getSessionUser()?.username ?? "";

  return (
    <>
      <aside className="h-screen w-56 shrink-0 border-r border-gray-600 p-2">
        <nav aria-label="Main" className="flex h-full flex-col justify-between px-4">
          <div className="flex flex-col gap-6">
            <NavLink
              to="/"
              className="grid h-12 w-full place-content-center rounded-lg bg-gray-800 text-sm font-semibold text-gray-300"
            >
              Logo
            </NavLink>
            <ul className="flex flex-col gap-4 sm:gap-6">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={(state) =>
                      cn("block rounded px-3 py-1.5 text-center text-sm sm:px-4", linkClass(state))
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-gray-600 pb-4 pt-2">
            <NavLink
              to={`/profile/${username}`}
              className={(state) => cn("flex items-center gap-2 rounded p-4", linkClass(state))}
            >
              <Avatar name={username} />
              <span className="truncate text-xs font-medium text-white">{username}</span>
            </NavLink>
            <button
              type="button"
              onClick={() => setIsLogoutOpen(true)}
              className="block w-full rounded px-3 py-1.5 text-center text-sm transition-colors hover:bg-white/10 hover:text-white sm:px-4"
            >
              Logout
            </button>
          </div>
        </nav>
      </aside>
      <LogoutModal isOpen={isLogoutOpen} onClose={() => setIsLogoutOpen(false)} />
    </>
  );
}
