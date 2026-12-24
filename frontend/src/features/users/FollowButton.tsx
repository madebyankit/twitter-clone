import { useMutation } from "@tanstack/react-query";
import {
  followUserMutation,
  unfollowUserMutation,
} from "@/api-client/@tanstack/react-query.gen";
import { cn } from "@/lib/cn";
import { refreshFollowData } from "@/features/users/refreshFollowData";

interface FollowButtonProps {
  userId: number;
  name: string;
  isFollowing: boolean;
  className?: string;
}

/** Follow / Following toggle. Hovering "Following" offers to unfollow, as on most social apps. */
export default function FollowButton({ userId, name, isFollowing, className }: FollowButtonProps) {
  const follow = useMutation({ ...followUserMutation(), onSuccess: refreshFollowData });
  const unfollow = useMutation({ ...unfollowUserMutation(), onSuccess: refreshFollowData });
  const isBusy = follow.isPending || unfollow.isPending;
  const target = { query: { uid: userId } };

  return (
    <button
      type="button"
      disabled={isBusy}
      aria-label={isFollowing ? `Unfollow ${name}` : `Follow ${name}`}
      onClick={() => (isFollowing ? unfollow.mutate(target) : follow.mutate(target))}
      className={cn(
        "group shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-300 disabled:opacity-60",
        isFollowing
          ? "border border-white/20 text-zinc-100 hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-400"
          : "bg-zinc-100 text-zinc-950 hover:bg-white",
        className,
      )}
    >
      {isFollowing ? (
        <>
          <span className="group-hover:hidden">Following</span>
          <span aria-hidden="true" className="hidden group-hover:inline">
            Unfollow
          </span>
        </>
      ) : (
        "Follow"
      )}
    </button>
  );
}
