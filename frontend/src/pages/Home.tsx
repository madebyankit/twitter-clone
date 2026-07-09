import PostList from "@/components/layout/PostList";
import { useFetch } from "@/hooks/useFetch";
import { fetchPostsByIDs } from "@/api/post";

export default function Home() {
  const { data, loading, error } = useFetch(() => fetchPostsByIDs(null), []);
  return (
    <section>
      {loading && <p className="p-4">Loading posts...</p>}
      {error && <p className="p-4">Unable to load posts: {error.message}</p>}
      {data && <PostList posts={data ?? []} newPost={true} />}
    </section>
  );
}
