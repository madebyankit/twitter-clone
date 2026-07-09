import PostList from "@/components/layout/PostList";
import { useOutletContext } from "react-router-dom";
import { useFetch } from "@/hooks/useFetch";
import { fetchPostsByIDs } from "@/api/post";
import type { ContextType } from "@/types/Outlet";

export default function ProfilePosts() {
  const { postIds } = useOutletContext<ContextType>();
  const { data, loading, error } = useFetch(
    () => fetchPostsByIDs(postIds),
    [postIds],
  );
  return (
    <>
      {loading && <p>Loading Posts</p>}
      {error && <p>Unable to load posts: {error.message}</p>}
      {data && <PostList posts={data} newPost={false} />}
    </>
  );
}
