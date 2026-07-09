import { useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import SearchResult from "@/components/sections/SearchResult";
import SearchBar from "@/components/ui/SearchBar";
import { useFetch } from "@/hooks/useFetch";
import { fetchUsers } from "@/api/user";

export default function Explore() {
  const [searchInput, setSearchInput] = useState("");
  const debouncedInput = useDebounce(searchInput);

  const { data, loading, error } = useFetch(
    () => (debouncedInput ? fetchUsers(debouncedInput) : Promise.resolve(null)),
    [debouncedInput],
  );
  // ()=>(...) is basically a guard against fetchUsers(""),
  // which depending on how backend is setup we may get 404,
  // but we handled it on backend as well

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    setSearchInput(event.target.value);
  };

  return (
    <div className="min-w-xl w-fit flex flex-col">
      <SearchBar placeholder="Search..." onChange={handleChange} />

      {loading && <p>Loading Search Results...</p>}

      {debouncedInput && error && <p>Unable to load users: {error.message}</p>}

      {debouncedInput && data && data.length == 0 && (
        <div className="h-screen flex items-center justify-center">
          No user Found...
        </div>
      )}

      {debouncedInput && data && data.length > 0 && (
        <div className="flex flex-col flex-1 h-full min-w-xl overflow-y-scroll no-scrollbar">
          {data.map((user) => {
            return (
              <SearchResult
                key={user.id}
                id={user.id}
                name={user.name}
                username={user.username}
                profile_img_url={user.profile_img_url}
                follower_count={user.follower_count}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
