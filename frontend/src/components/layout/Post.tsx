import PostHeader from "@/components/sections/PostHeader";
import PostContent from "@/components/sections/PostContent";
import PostEngagement from "@/components/sections/PostEngagement";
import type { Post, PostClickHandler } from "@/types/Post";

export default function Post({
  post,
  onClick = () => {},
}: {
  post: Post;
  onClick: PostClickHandler;
}) {
  return (
    <div
      className="flex w-full"
      onClick={() => onClick(post.header.id, post.comment)}
    >
      {/* Post Card Container */}
      <article className="max-w-xl w-full border-b border-gray-600 overflow-hidden tracking-wide">
        <PostHeader {...post.header} />
        <PostContent {...post.content} />
        <PostEngagement {...post.metric} />
      </article>
    </div>
  );
}
