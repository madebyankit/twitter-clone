import { useMutation, useQuery } from "@tanstack/react-query";
import type { UserRead } from "@/api-client";
import {
  followUserMutation,
  getFollowStatusOptions,
  removeFollowerMutation,
  unfollowUserMutation,
} from "@/api-client/@tanstack/react-query.gen";
import Avatar from "@/components/ui/Avatar";
import { getErrorMessage } from "@/lib/api";
import { getSessionUser } from "@/lib/auth";
import { invalidateOperations } from "@/lib/query-client";

const BUTTON_CLASS =
  "rounded-full border border-gray-400 px-4 py-2 text-sm font-medium hover:bg-gray-800 disabled:opacity-60";

const refreshFollowData = () =>
  invalidateOperations("getFollowStatus", "getUserProfile", "getUsers", "searchUsers");

export default function ProfileHeader({ user }: { user: UserRead }) {
  const isOwnProfile = getSessionUser()?.id === user.id;
  const followStatus = useQuery({
    ...getFollowStatusOptions({ query: { uid: user.id } }),
    enabled: !isOwnProfile,
  });
  const follow = useMutation({ ...followUserMutation(), onSuccess: refreshFollowData });
  const unfollow = useMutation({ ...unfollowUserMutation(), onSuccess: refreshFollowData });
  const removeFollower = useMutation({ ...removeFollowerMutation(), onSuccess: refreshFollowData });

  const target = { query: { uid: user.id } };
  const isBusy = follow.isPending || unfollow.isPending || removeFollower.isPending;
  const mutationError = [follow, unfollow, removeFollower].find((m) => m.isError)?.error;

  return (
    <div className="border-b border-gray-600 px-6 pb-6 pt-12">
      <div className="flex items-center justify-between gap-4">
        <Avatar name={user.name} src={user.profile_img_url} className="mt-2 size-24 border-4 border-white text-2xl" />
        {!isOwnProfile && (
          <div className="flex flex-wrap justify-end gap-2">
            {followStatus.isPending && <p className="p-2 text-sm text-gray-400">Loading...</p>}
            {followStatus.isError && (
              <p role="alert" className="p-2 text-sm text-red-400">
                Could not load follow status: {getErrorMessage(followStatus.error)}
              </p>
            )}
            {followStatus.data &&
              (followStatus.data.follower ? (
                <button type="button" disabled={isBusy} className={BUTTON_CLASS} onClick={() => unfollow.mutate(target)}>
                  Unfollow
                </button>
              ) : (
                <button type="button" disabled={isBusy} className={BUTTON_CLASS} onClick={() => follow.mutate(target)}>
                  Follow
                </button>
              ))}
            {followStatus.data?.following && (
              <button
                type="button"
                disabled={isBusy}
                className={BUTTON_CLASS}
                onClick={() => removeFollower.mutate(target)}
              >
                Remove Follower
              </button>
            )}
          </div>
        )}
      </div>
      {mutationError && (
        <p role="alert" className="mt-2 text-sm text-red-400">
          {getErrorMessage(mutationError)}
        </p>
      )}
      <div className="mt-4">
        <h1 className="text-xl font-bold">{user.name}</h1>
        <p className="text-gray-500">@{user.username}</p>
        {user.bio && <p className="mt-3 text-sm text-gray-400">{user.bio}</p>}
      </div>
    </div>
  );
}
