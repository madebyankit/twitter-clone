import Profile from "@/pages/Profile";
import { Outlet, ScrollRestoration, useParams } from "react-router-dom";
import { useFetch } from "@/hooks/useFetch";
import { fetchUserProfile } from "@/api/user";

export default function ProfileLayout() {
  const { username } = useParams();
  const { data, loading, error } = useFetch(
    () => fetchUserProfile(username ?? ""),
    [username],
  );

  return (
    <div className="h-screen flex flex-col min-w-xl">
      {loading && <p>Loading User Profile...</p>}
      {error && <p>Unable to load users: {error.message}</p>}
      {data && (
        <>
          <Profile user={data.base_data} />
          <main className="grow">
            <Outlet
              context={{
                postIds: data.posts,
                followerIds: data.followers,
                followingIds: data.following,
              }}
            />
          </main>
          <ScrollRestoration />
        </>
      )}
    </div>
  );
}
