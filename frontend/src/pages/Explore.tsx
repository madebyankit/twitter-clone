import { useQuery } from "@tanstack/react-query";
import { searchUsersOptions } from "@/api-client/@tanstack/react-query.gen";
import PageHeader from "@/components/ui/PageHeader";
import SearchBar from "@/components/ui/SearchBar";
import StatusMessage from "@/components/ui/StatusMessage";
import { useDebounce } from "@/hooks/useDebounce";
import { useQueryParam } from "@/hooks/useQueryParam";
import { getErrorMessage } from "@/lib/api";
import UserRow from "@/features/users/UserRow";

export default function Explore() {
  const [search, setSearch] = useQueryParam("q");
  const query = useDebounce(search.trim());
  const results = useQuery({
    ...searchUsersOptions({ query: { q: query } }),
    enabled: query.length > 0,
  });

  return (
    <div className="flex h-full w-xl flex-col">
      <PageHeader title="Explore" />
      <SearchBar
        label="Search people"
        placeholder="Search people by name or username..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      {!query ? (
        <StatusMessage tone="empty" message="Search for people to follow." />
      ) : results.isPending ? (
        <StatusMessage tone="loading" message="Searching..." />
      ) : results.isError ? (
        <StatusMessage
          tone="error"
          message={`Unable to search: ${getErrorMessage(results.error)}`}
          onRetry={() => results.refetch()}
        />
      ) : results.data.length === 0 ? (
        <StatusMessage tone="empty" message={`No one found for "${query}".`} />
      ) : (
        <ul className="min-h-0 flex-1 overflow-y-auto no-scrollbar">
          {results.data.map((user) => (
            <UserRow key={user.id} user={user} />
          ))}
        </ul>
      )}
    </div>
  );
}
