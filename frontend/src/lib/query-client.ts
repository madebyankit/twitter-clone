import { QueryClient } from "@tanstack/react-query";
import { ApiError } from "@/lib/api";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      // Retry once, but not client errors (4xx): those will not fix themselves.
      retry: (failureCount, error) =>
        failureCount < 1 && !(error instanceof ApiError && error.status < 500),
    },
  },
});

/**
 * Refetch every cached query of the given generated operations, whatever their parameters.
 * Generated query keys look like [{ _id: "getPosts", query: {...} }].
 */
export function invalidateOperations(...operationIds: string[]): Promise<void> {
  return queryClient.invalidateQueries({
    predicate: (query) => {
      const key = query.queryKey[0] as { _id?: string } | undefined;
      return operationIds.includes(key?._id ?? "");
    },
  });
}
