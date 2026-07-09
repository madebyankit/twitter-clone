import { NavLink } from "react-router-dom";
import { cn } from "@/utils/cn";
import { PROFILE_NAV_ITEMS } from "@/data/Navigation";
import { useParams } from "react-router-dom";

export default function ProfileTabs() {
  const { username } = useParams();
  return (
    <ul className="flex flex-row border-b border-gray-600 list-none">
      {PROFILE_NAV_ITEMS.map((item) => (
        <li key={item.to} className="flex flex-1">
          <NavLink
            to={item.to.replace(":username", username ? username : "")}
            end={item.end}
            className={({ isActive }) =>
              cn(
                "flex-1 py-3 text-sm text-center transition-colors",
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
  );
}
