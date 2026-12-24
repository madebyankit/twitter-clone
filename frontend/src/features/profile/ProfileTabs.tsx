import { NavLink } from "react-router-dom";
import { cn } from "@/lib/cn";

export default function ProfileTabs({ username }: { username: string }) {
  const tabs = [
    // `end` stops "Posts" from also matching /followers and /following.
    { to: `/profile/${username}`, label: "Posts", end: true },
    { to: `/profile/${username}/followers`, label: "Followers", end: false },
    { to: `/profile/${username}/following`, label: "Following", end: false },
  ];
  return (
    <nav aria-label="Profile sections" className="border-b border-white/10">
      <ul className="flex">
        {tabs.map((tab) => (
          <li key={tab.to} className="flex flex-1">
            <NavLink
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                cn(
                  "flex flex-1 justify-center py-3.5 text-[15px] transition-colors hover:bg-white/[0.03]",
                  isActive ? "font-semibold text-zinc-100" : "text-zinc-500",
                )
              }
            >
              {({ isActive }) => (
                <span className="relative">
                  {tab.label}
                  {isActive && (
                    <span aria-hidden="true" className="absolute -bottom-3.5 left-0 right-0 h-1 rounded-full bg-brand-500" />
                  )}
                </span>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
