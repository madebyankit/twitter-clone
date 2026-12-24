import { useState, type ReactNode } from "react";
import type { PostRead } from "@/api-client";
import StatusMessage from "@/components/ui/StatusMessage";
import CommentsPanel from "@/features/posts/CommentsPanel";
import PostCard from "@/features/posts/PostCard";

interface PostListProps {
  posts: PostRead[];
  /** Rendered above the scrolling list, e.g. the new-post form. */
  header?: ReactNode;
  emptyMessage?: string;
}

/** A scrolling column of posts; selecting one opens its comments beside the list. Fills its parent's height. */
export default function PostList({
  posts,
  header,
  emptyMessage = "No posts to display.",
}: PostListProps) {
  const [selectedPostId, setSelectedPostId] = useState<number | null>(null);
  // Read comments from the latest data, so a new comment shows up as soon as the posts refetch.
  const selectedPost = posts.find((post) => post.header.id === selectedPostId);

  return (
    <div className="flex h-full flex-row">
      <section className="flex h-full w-xl flex-col">
        {header}
        <div className="min-h-0 flex-1 overflow-y-auto no-scrollbar">
          {posts.length === 0 ? (
            <StatusMessage tone="empty" message={emptyMessage} />
          ) : (
            posts.map((post) => (
              <PostCard
                key={post.header.id}
                post={post}
                isSelected={post.header.id === selectedPostId}
                onSelect={(postId) =>
                  // Selecting the open post again closes its comments.
                  setSelectedPostId((current) => (current === postId ? null : postId))
                }
              />
            ))
          )}
        </div>
      </section>
      {selectedPost && (
        <CommentsPanel
          postId={selectedPost.header.id}
          comments={selectedPost.comment}
        />
      )}
    </div>
  );
}
