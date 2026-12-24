import Button from "@/components/ui/Button";
import { useMutation, useQuery } from "@tanstack/react-query";
import type { UserPublic } from "@/api-client";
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

const refreshFollowData = () =>
  invalidateOperations("getFollowStatus", "getUserProfile", "getUsers", "searchUsers");

export default function ProfileHeader({ user }: { user: UserPublic }) {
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
                <Button variant="outline" disabled={isBusy} onClick={() => unfollow.mutate(target)}>
                  Unfollow
                </Button>
              ) : (
                <Button variant="outline" disabled={isBusy} onClick={() => follow.mutate(target)}>
                  Follow
                </Button>
              ))}
            {followStatus.data?.following && (
              <Button variant="outline" disabled={isBusy} onClick={() => removeFollower.mutate(target)}>
                Remove Follower
              </Button>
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
