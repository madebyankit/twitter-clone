import { apiFetch } from "@/api/client";
import type { SearchResult, UserProfile } from "@/types/User";

export function fetchUsers(query: string): Promise<SearchResult[]> {
  return apiFetch<SearchResult[]>(
    `/user/search?q=${encodeURIComponent(query)}`,
  );
}

export function fetchUserProfile(query: string): Promise<UserProfile> {
  return apiFetch<UserProfile>(`/user/profile?q=${encodeURIComponent(query)}`);
}

export function fetchUsersByIDs(
  ids: number[] | null = null,
): Promise<SearchResult[]> {
  return apiFetch<SearchResult[]>("/user/ids", {
    method: "POST",
    body: JSON.stringify({ ids }),
  });
}

// Path injection risk — If query is interpolated directly into the URL path.
// i.e `/users/search/${query}` then If a user types something containing / or ?,
// the request will hit an unintended route or leak query params.
// Use a query parameter instead of a path segment, as done above
// also make sure backend has /search and instead of path parameter it is now query parameter
