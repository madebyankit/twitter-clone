import SearchResult from "@/components/sections/SearchResult";
import { useOutletContext } from "react-router-dom";
import type { ContextType } from "@/types/Outlet";
import { useFetch } from "@/hooks/useFetch";
import { fetchUsersByIDs } from "@/api/user";

export default function FollowingList() {
  const { followingIds } = useOutletContext<ContextType>();
  const { data, loading, error } = useFetch(
    () => fetchUsersByIDs(followingIds),
    [followingIds],
  );
  return (
    <div className="flex flex-col min-w-xl overflow-y-scroll no-scrollbar h-screen">
      {loading && <p>Loading Users</p>}
      {error && <p>Unable to load Users:{error.message}</p>}
      {(!data || data.length == 0) && (
        <div className="flex items-center justify-center">
          You do not follow anyone yet.
        </div>
      )}
      {data &&
        data.length > 0 &&
        data.map((user) => {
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
  );
}
