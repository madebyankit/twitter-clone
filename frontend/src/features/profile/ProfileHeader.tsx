import { useMutation, useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import type { UserProfile } from "@/api-client";
import {
  getFollowStatusOptions,
  removeFollowerMutation,
} from "@/api-client/@tanstack/react-query.gen";
import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";
import { getErrorMessage } from "@/lib/api";
import { getSessionUser } from "@/lib/auth";
import FollowButton from "@/features/users/FollowButton";
import { refreshFollowData } from "@/features/users/refreshFollowData";

/** A stable banner colour per user, so profiles look distinct without uploaded covers. */
function bannerHue(username: string): number {
  let hash = 0;
  for (const char of username) hash = (hash * 31 + char.charCodeAt(0)) % 360;
  return hash;
}

export default function ProfileHeader({ profile }: { profile: UserProfile }) {
  const user = profile.base_data;
  const isOwnProfile = getSessionUser()?.id === user.id;
  const followStatus = useQuery({
    ...getFollowStatusOptions({ query: { uid: user.id } }),
    enabled: !isOwnProfile,
  });
  const removeFollower = useMutation({ ...removeFollowerMutation(), onSuccess: refreshFollowData });
  const hue = bannerHue(user.username);
  const joined = new Date(user.created_at).toLocaleDateString(undefined, { month: "long", year: "numeric" });
  const stats = [
    { label: "Posts", count: profile.posts.length, to: `/profile/${user.username}` },
    { label: "Followers", count: profile.followers.length, to: `/profile/${user.username}/followers` },
    { label: "Following", count: profile.following.length, to: `/profile/${user.username}/following` },
  ];

  return (
    <div>
      <div
        aria-hidden="true"
        className="h-36"
        style={{
          background: `linear-gradient(135deg, hsl(${hue} 70% 35%), hsl(${(hue + 60) % 360} 70% 20%))`,
        }}
      />
      <div className="px-4 pb-4">
        <div className="flex items-end justify-between gap-3">
          <Avatar
            name={user.name}
            src={user.profile_img_url}
            className="-mt-14 size-28 text-2xl ring-4 ring-zinc-950"
          />
          {!isOwnProfile && (
            <div className="flex flex-wrap justify-end gap-2 pt-3">
              {followStatus.data?.following && (
                <Button
                  variant="outline"
                  disabled={removeFollower.isPending}
                  onClick={() => removeFollower.mutate({ query: { uid: user.id } })}
                >
                  Remove follower
                </Button>
              )}
              {followStatus.data && (
                <FollowButton userId={user.id} name={user.name} isFollowing={followStatus.data.follower} />
              )}
            </div>
          )}
        </div>

        <div className="mt-3">
          <h1 className="text-xl font-extrabold leading-tight">{user.name}</h1>
          <p className="text-zinc-500">
            @{user.username}
            {followStatus.data?.following && (
              <span className="ml-2 rounded bg-white/10 px-1.5 py-0.5 text-xs text-zinc-300">Follows you</span>
            )}
          </p>
        </div>
        {user.bio && <p className="mt-3 whitespace-pre-wrap text-[15px] text-zinc-200">{user.bio}</p>}
        <p className="mt-3 text-sm text-zinc-500">Joined {joined}</p>

        <ul className="mt-3 flex gap-5 text-sm">
          {stats.map((stat) => (
            <li key={stat.label}>
              <Link to={stat.to} className="hover:underline">
                <span className="font-bold text-zinc-100">{stat.count}</span>{" "}
                <span className="text-zinc-500">{stat.label}</span>
              </Link>
            </li>
          ))}
        </ul>

        {followStatus.isError && (
          <p role="alert" className="mt-2 text-sm text-red-400">
            Could not load follow status: {getErrorMessage(followStatus.error)}
          </p>
        )}
        {removeFollower.isError && (
          <p role="alert" className="mt-2 text-sm text-red-400">
            {getErrorMessage(removeFollower.error)}
          </p>
        )}
      </div>
    </div>
  );
}
