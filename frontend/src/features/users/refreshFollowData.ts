import { invalidateOperations } from "@/lib/query-client";

/** Refetch every view that shows follow state or follower counts. */
export const refreshFollowData = () =>
  invalidateOperations("getFollowStatus", "getUserProfile", "getUsers", "searchUsers");
