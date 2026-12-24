import { Link } from "react-router-dom";
import type { UserPreview } from "@/api-client";
import Avatar from "@/components/ui/Avatar";
import { getSessionUser } from "@/lib/auth";
import { pluralize } from "@/lib/pluralize";
import FollowButton from "@/features/users/FollowButton";

interface UserRowProps {
  user: UserPreview;
  /** Compact rows (e.g. the side rail) hide the bio. */
  compact?: boolean;
}

export default function UserRow({ user, compact = false }: UserRowProps) {
  const isMe = getSessionUser()?.id === user.id;
  return (
    <li className="flex items-start gap-3 px-4 py-3 transition-colors hover:bg-white/[0.03]">
      <Link to={`/profile/${user.username}`} className="flex min-w-0 flex-1 items-start gap-3">
        <Avatar name={user.name} src={user.profile_img_url} className={compact ? "size-10" : "size-11"} />
        <span className="min-w-0 flex-1">
          <span className="block truncate font-semibold text-zinc-100 hover:underline">{user.name}</span>
          <span className="block truncate text-sm text-zinc-500">
            @{user.username}
            {!compact && <> · {pluralize(user.follower_count, "follower")}</>}
          </span>
          {!compact && user.bio && <span className="mt-1 line-clamp-2 block text-sm text-zinc-300">{user.bio}</span>}
        </span>
      </Link>
      {!isMe && <FollowButton userId={user.id} name={user.name} isFollowing={user.is_following} />}
    </li>
  );
}
