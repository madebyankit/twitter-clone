import { useState } from "react";
import type { Comment, Post as PostType } from "@/types/Post";

import Post from "@/components/layout/Post";
import Comments from "@/components/layout/Comments";
import NewPost from "@/components/layout/NewPost";

export default function PostList({
  posts,
  newPost,
}: {
  posts?: PostType[];
  newPost: boolean;
}) {
  const [comments, setComments] = useState<{
    postId: number;
    data: Comment[];
  } | null>(null);

  function handleSelect(postId: number, comments: Comment[]) {
    setComments({ postId: postId, data: comments });
  }

  return (
    <div className="flex flex-row w-fit h-screen">
      <section className="h-screen max-w-xl border-r border-gray-600">
        {newPost && <NewPost />}
        {/* Posts List */}
        <div className="flex flex-col flex-1 h-screen min-w-xl overflow-y-scroll no-scrollbar">
          {(!posts || posts.length == 0) && (
            <div className="flex items-center justify-center">
              No Posts to Display
            </div>
          )}
          {posts &&
            posts.length > 0 &&
            posts?.map((post) => {
              return (
                <Post key={post.header.id} post={post} onClick={handleSelect} />
              );
            })}
        </div>
      </section>
      {comments && (
        <Comments postId={comments.postId} comments={comments.data} />
      )}
    </div>
  );
}
