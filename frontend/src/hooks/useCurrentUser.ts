import { useQuery } from "@tanstack/react-query";
import type { UserPublic } from "@/api-client";
import { getUserProfileOptions } from "@/api-client/@tanstack/react-query.gen";
import { getSessionUser } from "@/lib/auth";

/** The logged-in user's username (from the token) and, once loaded, their public profile (e.g. photo). */
export function useCurrentUser(): { username: string; profile?: UserPublic } {
  const username = getSessionUser()?.username ?? "";
  const { data } = useQuery({
    ...getUserProfileOptions({ query: { q: username } }),
    enabled: username !== "",
  });
  return { username, profile: data?.base_data };
}
