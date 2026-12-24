import { useQuery } from "@tanstack/react-query";
import { getUsersOptions } from "@/api-client/@tanstack/react-query.gen";
import StatusMessage from "@/components/ui/StatusMessage";
import { getErrorMessage } from "@/lib/api";
import { useProfileOutlet } from "@/features/profile/outlet";
import UserRow from "@/features/users/UserRow";

const EMPTY_MESSAGES = {
  followers: "No followers yet.",
  following: "Not following anyone yet.",
};

/** The profile's Followers or Following tab. */
export default function ProfileUserList({ kind }: { kind: "followers" | "following" }) {
  const userIds = useProfileOutlet()[kind];
  // Without ids the endpoint returns every user, so skip the request when the list is empty.
  const users = useQuery({
    ...getUsersOptions({ query: { ids: userIds } }),
    enabled: userIds.length > 0,
  });

  if (userIds.length === 0) {
    return <StatusMessage tone="empty" message={EMPTY_MESSAGES[kind]} />;
  }
  if (users.isPending) {
    return <StatusMessage tone="loading" message="Loading users..." />;
  }
  if (users.isError) {
    return (
      <StatusMessage
        tone="error"
        message={`Unable to load users: ${getErrorMessage(users.error)}`}
        onRetry={() => users.refetch()}
      />
    );
  }
  return (
    <ul className="h-full overflow-y-auto no-scrollbar">
      {users.data.map((user) => (
        <UserRow key={user.id} user={user} />
      ))}
    </ul>
  );
}
