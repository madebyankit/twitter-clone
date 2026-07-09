import { apiFetch } from "@/api/client";
import type { FollowCheck, FollowUnFollow } from "@/types/User";

export function fetchFollowStatus(query: string): Promise<FollowCheck> {
  return apiFetch<FollowCheck>(
    `/follow/status?uid=${encodeURIComponent(query)}`,
  );
}

export function followUser(query: string): Promise<FollowUnFollow> {
  return apiFetch<FollowUnFollow>(`/follow?uid=${encodeURIComponent(query)}`, {
    method: "POST",
  });
}

export function unfollowUser(query: string): Promise<FollowUnFollow> {
  return apiFetch<FollowUnFollow>(
    `/follow/un?uid=${encodeURIComponent(query)}`,
    {
      method: "DELETE",
    },
  );
}

export function removeFollow(query: string): Promise<FollowUnFollow> {
  return apiFetch<FollowUnFollow>(
    `/follow/rm?uid=${encodeURIComponent(query)}`,
    {
      method: "DELETE",
    },
  );
}
