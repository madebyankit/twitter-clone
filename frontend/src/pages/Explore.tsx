import { useQuery } from "@tanstack/react-query";
import { getUsersOptions, searchUsersOptions } from "@/api-client/@tanstack/react-query.gen";
import PageHeader from "@/components/ui/PageHeader";
import SearchBar from "@/components/ui/SearchBar";
import StatusMessage from "@/components/ui/StatusMessage";
import { useDebounce } from "@/hooks/useDebounce";
import { useQueryParam } from "@/hooks/useQueryParam";
import { getErrorMessage } from "@/lib/api";
import { getSessionUser } from "@/lib/auth";
import { APP_NAME } from "@/lib/config";
import UserRow from "@/features/users/UserRow";

export default function Explore() {
  const [search, setSearch] = useQueryParam("q");
  const query = useDebounce(search.trim());
  const isSearching = query.length > 0;
  const myId = getSessionUser()?.id;

  const results = useQuery({ ...searchUsersOptions({ query: { q: query } }), enabled: isSearching });
  const everyone = useQuery({ ...getUsersOptions(), enabled: !isSearching });
  const active = isSearching ? results : everyone;
  const users = (active.data ?? []).filter((user) => isSearching || user.id !== myId);

  return (
    <div className="flex h-full w-xl flex-col">
      <PageHeader title="Explore" />
      <SearchBar
        label="Search people"
        placeholder="Search people by name or username"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      <div className="min-h-0 flex-1 overflow-y-auto no-scrollbar">
        {!isSearching && <h2 className="px-4 pb-1 pt-4 text-lg font-bold">People on {APP_NAME}</h2>}
        {active.isPending ? (
          <StatusMessage tone="loading" message={isSearching ? "Searching..." : "Loading people..."} />
        ) : active.isError ? (
          <StatusMessage
            tone="error"
            message={`Unable to load people: ${getErrorMessage(active.error)}`}
            onRetry={() => active.refetch()}
          />
        ) : users.length === 0 ? (
          <StatusMessage
            tone="empty"
            message={isSearching ? `No one found for "${query}".` : "No one else is here yet."}
          />
        ) : (
          <ul>
            {users.map((user) => (
              <UserRow key={user.id} user={user} />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
