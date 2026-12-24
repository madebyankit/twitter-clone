import { useQuery } from "@tanstack/react-query";
import { getPostsOptions } from "@/api-client/@tanstack/react-query.gen";
import StatusMessage from "@/components/ui/StatusMessage";
import { getErrorMessage } from "@/lib/api";
import PostList from "@/features/posts/PostList";
import { useProfileOutlet } from "@/features/profile/outlet";

export default function ProfilePosts() {
  const { posts: postIds } = useProfileOutlet();
  // Without ids the endpoint returns every post, so skip the request when the user has none.
  const posts = useQuery({
    ...getPostsOptions({ query: { ids: postIds } }),
    enabled: postIds.length > 0,
  });

  if (postIds.length === 0) {
    return <StatusMessage tone="empty" message="No posts yet." />;
  }
  if (posts.isPending) {
    return <StatusMessage tone="loading" message="Loading posts..." />;
  }
  if (posts.isError) {
    return (
      <StatusMessage
        tone="error"
        message={`Unable to load posts: ${getErrorMessage(posts.error)}`}
        onRetry={() => posts.refetch()}
      />
    );
  }
  return <PostList posts={posts.data} />;
}
