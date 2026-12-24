import { useState } from "react";
import { NavLink } from "react-router-dom";
import Avatar from "@/components/ui/Avatar";
import BellIcon from "@/components/ui/Icons/BellIcon";
import CompassIcon from "@/components/ui/Icons/CompassIcon";
import HomeIcon from "@/components/ui/Icons/HomeIcon";
import MailIcon from "@/components/ui/Icons/MailIcon";
import Logo from "@/components/ui/Logo";
import LogoutModal from "@/features/auth/LogoutModal";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { cn } from "@/lib/cn";

const NAV_ITEMS = [
  { to: "/", label: "Home", end: true, Icon: HomeIcon },
  { to: "/explore", label: "Explore", end: false, Icon: CompassIcon },
  { to: "/notification", label: "Notifications", end: false, Icon: BellIcon },
  { to: "/messages", label: "Messages", end: false, Icon: MailIcon },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "transition-colors",
    isActive
      ? "bg-white/[0.08] font-semibold text-white"
      : "text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-100",
  );

export default function SidebarNavigation() {
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  const { username, profile } = useCurrentUser();

  return (
    <>
      <aside className="h-screen w-64 shrink-0 p-2">
        <nav aria-label="Main" className="flex h-full flex-col justify-between px-2">
          <div className="flex flex-col gap-6">
            <NavLink to="/" aria-label="Home" className="flex h-14 items-center px-3">
              <Logo />
            </NavLink>
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={(state) =>
                      cn("flex items-center gap-4 rounded-full px-4 py-3 text-lg", linkClass(state))
                    }
                  >
                    <item.Icon />
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-white/10 pb-4 pt-2">
            <NavLink
              to={`/profile/${username}`}
              className={(state) => cn("flex items-center gap-3 rounded-full p-3", linkClass(state))}
            >
              <Avatar name={profile?.name ?? username} src={profile?.profile_img_url} />
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-white">{profile?.name ?? username}</span>
                <span className="block truncate text-xs text-zinc-400">@{username}</span>
              </span>
            </NavLink>
            <button
              type="button"
              onClick={() => setIsLogoutOpen(true)}
              className="mt-1 block w-full rounded-full px-4 py-2 text-left text-sm text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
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
