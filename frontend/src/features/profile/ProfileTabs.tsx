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
    <nav aria-label="Profile sections">
      <ul className="flex list-none flex-row border-b border-gray-600">
        {tabs.map((tab) => (
          <li key={tab.to} className="flex flex-1">
            <NavLink
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                cn(
                  "flex-1 py-3 text-center text-sm transition-colors",
                  isActive
                    ? "bg-white/15 text-white"
                    : "text-gray-400 hover:bg-white/10 hover:text-white",
                )
              }
            >
              {tab.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
