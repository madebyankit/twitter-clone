import { Link } from "react-router-dom";
import type { PostHeader as PostHeaderData } from "@/api-client";
import Avatar from "@/components/ui/Avatar";
import { formatRelativeTime } from "@/lib/time";

export default function PostHeader({
  name,
  username,
  profile_img_url,
  created_at,
}: PostHeaderData) {
  return (
    <div className="flex items-center gap-3 p-4">
      <Avatar name={name} src={profile_img_url} />
      <div className="min-w-0">
        <Link
          to={`/profile/${username}`}
          onClick={(event) => event.stopPropagation()}
          className="block truncate text-sm font-semibold text-white hover:underline"
        >
          {name}
        </Link>
        <p className="truncate text-xs text-gray-400">
          @{username} ·{" "}
          <time dateTime={created_at} title={new Date(created_at).toLocaleString()}>
            {formatRelativeTime(created_at)}
          </time>
        </p>
      </div>
    </div>
  );
}
