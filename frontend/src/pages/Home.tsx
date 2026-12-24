import { useQuery } from "@tanstack/react-query";
import { getPostsOptions } from "@/api-client/@tanstack/react-query.gen";
import PageHeader from "@/components/ui/PageHeader";
import StatusMessage from "@/components/ui/StatusMessage";
import { getErrorMessage } from "@/lib/api";
import NewPostForm from "@/features/posts/NewPostForm";
import PostList from "@/features/posts/PostList";

export default function Home() {
  const posts = useQuery(getPostsOptions());

  if (posts.isPending) {
    return <StatusMessage tone="loading" message="Loading posts..." className="w-xl" />;
  }
  if (posts.isError) {
    return (
      <StatusMessage
        tone="error"
        message={`Unable to load posts: ${getErrorMessage(posts.error)}`}
        onRetry={() => posts.refetch()}
        className="w-xl"
      />
    );
  }
  return (
    <PostList
      posts={posts.data}
      header={
        <>
          <PageHeader title="Home" />
          <NewPostForm />
        </>
      }
    />
  );
}
