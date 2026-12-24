import { Link } from "react-router-dom";
import type { UserPreview } from "@/api-client";
import Avatar from "@/components/ui/Avatar";
import ChevIcon from "@/components/ui/Icons/ChevIcon";

export default function UserRow({ user }: { user: UserPreview }) {
  return (
    <li className="border-b border-gray-600">
      <Link
        to={`/profile/${user.username}`}
        className="flex items-center justify-between gap-3 p-4 hover:bg-white/5"
      >
        <span className="flex min-w-0 items-center gap-3">
          <Avatar name={user.name} src={user.profile_img_url} />
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold">{user.name}</span>
            <span className="block truncate text-xs text-gray-400">
              @{user.username} · {user.follower_count}{" "}
              {user.follower_count === 1 ? "follower" : "followers"}
            </span>
          </span>
        </span>
        <span className="text-gray-400">
          <ChevIcon />
        </span>
      </Link>
    </li>
  );
}
